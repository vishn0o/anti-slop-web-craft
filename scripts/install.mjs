#!/usr/bin/env node

import { access, mkdir, readFile, rm, rmdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const SKILL_ID = 'anti-slop-web-craft';
const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sourceFile = join(repoRoot, 'SKILL.md');

const AGENTS = {
  opencode: {
    label: 'OpenCode',
    global: '~/.config/opencode/skills',
    project: '.opencode/skills',
    invoke: '@anti-slop-web-craft',
  },
  'claude-code': {
    label: 'Claude Code (CLI)',
    aliases: ['claude', 'claude-cli'],
    global: '~/.claude/skills',
    project: '.claude/skills',
    invoke: '/anti-slop-web-craft',
  },
  codex: {
    label: 'OpenAI Codex',
    aliases: ['codex-cli'],
    global: '~/.agents/skills',
    project: '.agents/skills',
    invoke: '$anti-slop-web-craft',
  },
  antigravity: {
    label: 'Google Antigravity',
    aliases: ['antigravity-cli'],
    global: '~/.gemini/config/skills',
    project: '.agents/skills',
    invoke: '/anti-slop-web-craft',
  },
  hermes: {
    label: 'Hermes Agent',
    aliases: ['hermes-agent'],
    global: '~/.hermes/skills',
    project: '.hermes/skills',
    invoke: '/anti-slop-web-craft',
  },
};

function parseArgs(argv) {
  const opts = {
    agents: [],
    scope: 'global',
    projectRoot: process.cwd(),
    force: false,
    dryRun: false,
    uninstall: false,
    list: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const raw = argv[i];
    const eq = raw.indexOf('=');
    const flag = eq === -1 ? raw : raw.slice(0, eq);
    const inline = eq === -1 ? undefined : raw.slice(eq + 1);

    const value = () => {
      if (inline !== undefined) return inline;
      const next = argv[++i];
      if (next === undefined || next.startsWith('-')) {
        throw new Error(`Missing value for ${flag}`);
      }
      return next;
    };

    switch (flag) {
      case '--agent':
      case '-a':
        opts.agents.push(value());
        break;
      case '--scope':
      case '-s':
        opts.scope = value();
        break;
      case '--project-root':
        opts.projectRoot = value();
        break;
      case '--force':
        opts.force = true;
        break;
      case '--dry-run':
        opts.dryRun = true;
        break;
      case '--uninstall':
        opts.uninstall = true;
        break;
      case '--all':
        opts.agents.push('all');
        break;
      case '--list':
        opts.list = true;
        break;
      case '--help':
      case '-h':
        opts.help = true;
        break;
      default:
        throw new Error(`Unknown option: ${raw}`);
    }
  }

  return opts;
}

function resolveAgents(requested) {
  const chosen = new Set();

  for (const token of requested) {
    const key = token.toLowerCase();
    if (key === 'all') {
      for (const id of Object.keys(AGENTS)) chosen.add(id);
      continue;
    }
    const match = Object.entries(AGENTS).find(
      ([id, agent]) => id === key || (agent.aliases ?? []).includes(key),
    );
    if (!match) {
      throw new Error(`Unknown agent "${token}". Run with --list to see supported agents.`);
    }
    chosen.add(match[0]);
  }

  return [...chosen];
}

function expandHome(input) {
  if (input === '~') return homedir();
  if (input.startsWith('~/') || input.startsWith('~\\')) {
    return join(homedir(), input.slice(2));
  }
  return input;
}

function baseDirFor(id, opts) {
  const template = opts.scope === 'project' ? AGENTS[id].project : AGENTS[id].global;
  return opts.scope === 'project' ? resolve(opts.projectRoot, template) : expandHome(template);
}

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

function printList() {
  console.log('Supported agents (--agent value):\n');
  for (const [id, agent] of Object.entries(AGENTS)) {
    console.log(`  ${id.padEnd(14)} ${agent.label}`);
    console.log(`  ${''.padEnd(14)} global:  ${agent.global}`);
    console.log(`  ${''.padEnd(14)} project: ${agent.project}`);
    console.log(`  ${''.padEnd(14)} invoke:  ${agent.invoke}\n`);
  }
  console.log('Aliases: claude / claude-cli -> claude-code, codex-cli -> codex,');
  console.log('antigravity-cli -> antigravity, hermes-agent -> hermes, all -> every agent.');
}

function printHelp() {
  console.log(`Usage: node install.mjs [options]

Install ${SKILL_ID} into one or more coding agents. No dependencies, Node 18+.

Options:
  --agent, -a <id>   opencode | claude-code | codex | antigravity | hermes | all
  --scope, -s <s>    global (default) | project
  --project-root <p> Target directory for project scope (default: cwd)
  --force            Overwrite an installed copy that differs from this repo
  --dry-run          Print planned paths without writing anything
  --uninstall        Remove the installed skill file and prune an empty folder
  --list             Show supported agents, paths, and invocation syntax
  --help, -h         Show this help

Examples:
  node install.mjs --agent opencode
  node install.mjs --agent all --scope project --project-root ~/my-site
  node install.mjs --agent claude-code --dry-run
  node install.mjs --agent hermes --uninstall
`);
}

async function uninstall(target, force, dryRun) {
  if (!(await exists(target))) {
    console.log(`  - not installed: ${target}`);
    return;
  }

  const installed = await readFile(target, 'utf8');
  const source = await readFile(sourceFile, 'utf8');
  if (installed !== source && !force) {
    throw new Error(`Local copy has edits: ${target}\n  Review it first, or pass --force to remove it anyway.`);
  }

  if (dryRun) {
    console.log(`  - would remove: ${target}`);
    return;
  }

  await rm(target);
  try {
    await rmdir(dirname(target));
  } catch {
    // Folder still holds other files; leave it alone.
  }
  console.log(`  - removed: ${target}`);
}

async function install(target, source, force, dryRun) {
  if (await exists(target)) {
    const installed = await readFile(target, 'utf8');
    if (installed === source && !force) {
      console.log(`  = up to date: ${target}`);
      return;
    }
    if (!force) {
      throw new Error(`Different copy already installed: ${target}\n  Re-run with --force to replace it.`);
    }
  }

  if (dryRun) {
    console.log(`  + would write: ${target}`);
    return;
  }

  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, source, 'utf8');
  console.log(`  + installed: ${target}`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));

  if (opts.help) {
    printHelp();
    return;
  }
  if (opts.list) {
    printList();
    return;
  }
  if (!['global', 'project'].includes(opts.scope)) {
    throw new Error(`Invalid --scope "${opts.scope}". Use global or project.`);
  }
  if (opts.agents.length === 0) {
    printHelp();
    throw new Error('Choose an agent with --agent (or use --all). Run with --list to see options.');
  }

  const agents = resolveAgents(opts.agents);
  const source = await readFile(sourceFile, 'utf8');
  if (!/^---\r?\n/.test(source)) {
    throw new Error(`Missing YAML frontmatter in ${sourceFile}`);
  }

  const mode = opts.uninstall ? 'Uninstall' : 'Install';
  console.log(`${mode} ${SKILL_ID} (${opts.scope} scope${opts.dryRun ? ', dry run' : ''})`);

  for (const id of agents) {
    const target = join(baseDirFor(id, opts), SKILL_ID, 'SKILL.md');
    console.log(`\n[${AGENTS[id].label}]`);
    if (opts.uninstall) {
      await uninstall(target, opts.force, opts.dryRun);
    } else {
      await install(target, source, opts.force, opts.dryRun);
    }
    if (!opts.uninstall) console.log(`    invoke: ${AGENTS[id].invoke}`);
  }

  console.log(`\nDone. ${agents.length} agent${agents.length === 1 ? '' : 's'} processed. Start a new session to pick up changes.`);
}

main().catch((error) => {
  console.error(`error: ${error.message}`);
  process.exit(1);
});
