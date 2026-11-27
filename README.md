# anti-slop-web-craft

A coding-agent skill for building bespoke websites and for getting an existing
site ready to launch. It replaces generic AI habits — stock hero, three-column
icon grid, "Elevate your workflow" copy, unoptimized PNG, missing meta tags —
with a content-first process and a verifiable pre-launch audit.

It is a single `SKILL.md` file. No build step, no dependencies, no telemetry.

## What it actually does

**Mode 1 — build from scratch.** Discover the one true angle, draft real copy
before touching layout, design around that content instead of a SaaS template,
then build with semantic HTML, accessible states, and clean code.

**Mode 2 — pre-launch audit.** Output a prioritized checklist first, apply
complete fixes second, report verification and remaining manual assets third.
The audit covers code hygiene, Core Web Vitals, SEO/AEO metadata, and
responsive edge cases.

For a worked pre-launch report, see
[examples/02-audit-report-sample.md](examples/02-audit-report-sample.md).

## Rules behind the rewrites

1. **Lead with the visitor's job.** The first line answers "what can I do here?", not "who are we?".
2. **Swap claims for facts.** If you cannot point to the thing that makes the claim true, delete the claim.
3. **Name numbers and units.** "Under a minute", "since 2011", "44 px" — specificity is the signal.
4. **Cut the setup phrase.** "In today's fast-paced world", "In an era of", "Discover how" — start at the first useful word.
5. **Use the owner's own words.** The unpolished phrase a creator uses to describe their work usually beats a rewritten one. Ask before you write.
6. **No placeholder text.** Never leave `Lorem ipsum` or "Elevate your workflow" holding space. Ship a shorter real section instead.

## Before you publish

Read the `<h1>` and the first paragraph out loud. If you would not say those
words to a customer standing in front of you, rewrite them.

## Install

### Option 1 — the `skills` CLI (all agents)

Requires Node.js 22.20 or newer. This is the same CLI behind
[skills.sh](https://skills.sh); there is no separate publish or registry step,
the skill becomes discoverable from install telemetry.

```sh
# Global: available in every project
npx skills add vishn0o/anti-slop-web-craft -g -y

# Project: run from the repo root, shared with anyone who clones it
npx skills add vishn0o/anti-slop-web-craft -y

# One agent only
npx skills add vishn0o/anti-slop-web-craft -g -a opencode -y
```

Use `--list` to preview the skill before installing, and `npx skills check`
plus `npx skills update anti-slop-web-craft` to keep it current.

### Option 2 — this repo's installer

Node.js 18 or newer, no packages to install. Run from a clone of this repo:

```sh
node scripts/install.mjs --agent opencode
node scripts/install.mjs --list
node scripts/install.mjs --help
```

On Windows with PowerShell:

```powershell
.\scripts\install.ps1 --agent opencode
```

On macOS/Linux you can use `./scripts/install.sh --agent opencode` instead.

| Flag | Meaning |
| --- | --- |
| `--agent`, `-a` | `opencode`, `claude-code`, `codex`, `antigravity`, `hermes`, or `all` |
| `--scope`, `-s` | `global` (default) or `project` |
| `--project-root` | Where to put a project-scoped skill (defaults to the current directory) |
| `--force` | Overwrite an installed copy that differs from this repo |
| `--dry-run` | Show the paths that would be written, change nothing |
| `--uninstall` | Remove the installed skill file and prune an empty skill folder |

Thin per-agent wrappers live in `scripts/agents/` if you prefer one command per
environment, for example `./scripts/agents/install-claude-code.sh`.

### Where each agent looks

| Environment | Install command | Global file | Call it with |
| --- | --- | --- | --- |
| OpenCode | `--agent opencode` | `~/.config/opencode/skills/anti-slop-web-craft/SKILL.md` | `@anti-slop-web-craft` |
| Claude Code (CLI) | `--agent claude-code` | `~/.claude/skills/anti-slop-web-craft/SKILL.md` | `/anti-slop-web-craft` |
| OpenAI Codex | `--agent codex` | `~/.agents/skills/anti-slop-web-craft/SKILL.md` | `$anti-slop-web-craft` |
| Google Antigravity | `--agent antigravity` | `~/.gemini/config/skills/anti-slop-web-craft/SKILL.md` | `/anti-slop-web-craft` |
| Hermes Agent | `--agent hermes` | `~/.hermes/skills/anti-slop-web-craft/SKILL.md` | `/anti-slop-web-craft` |

With `--scope project`, files land in the project-scoped folder instead:
`.opencode/skills/`, `.claude/skills/`, `.agents/skills/`, or `.hermes/skills/`.
Several agents share `.agents/skills/`, so one project copy can serve all of
them. Codex and Hermes still read the older `~/.codex/skills/` location, but
new installs should use the paths above.

**Claude desktop app / Claude.ai:** open **Customize → Skills → + → Create
skill → Upload a skill** and upload a ZIP containing a single folder named
`anti-slop-web-craft` with `SKILL.md` inside it. Do not zip the whole repo —
the README and scripts are not part of the skill.

**Hermes CLI alternative:** install straight from GitHub with
`hermes skills install https://raw.githubusercontent.com/vishn0o/anti-slop-web-craft/main/SKILL.md`.
The `name` in the frontmatter supplies the skill name, so no `--name` is needed.
Hermes security-scans third-party skills before install.

**Antigravity CLI alternative:** `agy plugin install github.com/vishn0o/anti-slop-web-craft`.

**Codex CLI alternative:** `$skill-installer install github.com/vishn0o/anti-slop-web-craft`.

## Use it

The skill triggers on its own when a request matches its description. To force
it, invoke it by name using the syntax for your agent (see the table above),
then describe the job:

```text
@anti-slop-web-craft Build a landing page for a neighborhood bike-repair shop.
Ask me about the shop first; don't start with a hero section.
```

```text
@anti-slop-web-craft Audit ./site before launch. Give me the prioritized
checklist first, then fix what you can, then tell me what I still need to supply.
```

For the audit mode, always ask for the checklist before the fixes. That order
is part of the skill, not a suggestion.

## Update and remove

```sh
npx skills check
npx skills update anti-slop-web-craft
npx skills remove anti-slop-web-craft

node scripts/install.mjs --agent opencode --force
node scripts/install.mjs --agent opencode --uninstall
```

Start a new agent session after changing an installed skill.

## Repo layout

```text
SKILL.md                  the skill — the only file agents load
README.md                 this file
CHANGELOG.md              version history
LICENSE                   MIT
examples/                 worked sample audit report
scripts/install.mjs       cross-platform installer, no dependencies
scripts/install.sh        POSIX wrapper
scripts/install.ps1       PowerShell wrapper
scripts/agents/           thin per-agent wrappers
```

## Contributing

Found an instruction that is vague, dated, or produces slop? Open an issue or
a pull request against `SKILL.md` with a concrete before/after. Keep changes
small and testable; the skill should stay short enough to read in one sitting.

## License

MIT — see [LICENSE](LICENSE).
