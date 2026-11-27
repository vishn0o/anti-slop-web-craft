# anti-slop-web-craft

A skill for coding agents. It keeps website work honest: find out what the
thing actually is before you design it, write words you can stand behind, then
ship something that loads fast and works on a phone.

It does two jobs:

- **Build** a site from scratch — ask questions first, write the copy before
  the layout, then design around what you actually have.
- **Audit** a site before launch — give the owner a prioritized list, fix what
  you can, and say plainly what is still missing.

The skill itself is one `SKILL.md`. No dependencies, no build step, no telemetry.

## Install

With Node 22.20 or newer, the quick route:

```sh
npx skills add vishn0o/anti-slop-web-craft -g -y
```

That covers OpenCode, Claude Code, Codex, Antigravity, Hermes, and most other
agents that read `SKILL.md`. Leave off `-g` to install into the current repo
instead of your whole machine. Add `-a claude-code` if you only want one agent.
`npx skills check` tells you when it changed; `npx skills update
anti-slop-web-craft` pulls the update.

If you'd rather not use that CLI, clone this repo and run the installer with
Node 18 or newer:

```sh
node scripts/install.mjs --agent opencode
node scripts/install.mjs --list
```

On Windows: `.\scripts\install.ps1 --agent opencode`. On macOS/Linux:
`./scripts/install.sh --agent opencode`. The shell and PowerShell wrappers in
`scripts/agents/` are just shortcuts for one agent each.

| Agent | `--agent` value | Global file | Call it with |
| --- | --- | --- | --- |
| OpenCode | `opencode` | `~/.config/opencode/skills/anti-slop-web-craft/SKILL.md` | `@anti-slop-web-craft` |
| Claude Code | `claude-code` | `~/.claude/skills/anti-slop-web-craft/SKILL.md` | `/anti-slop-web-craft` |
| Codex | `codex` | `~/.agents/skills/anti-slop-web-craft/SKILL.md` | `$anti-slop-web-craft` |
| Antigravity | `antigravity` | `~/.gemini/config/skills/anti-slop-web-craft/SKILL.md` | `/anti-slop-web-craft` |
| Hermes | `hermes` | `~/.hermes/skills/anti-slop-web-craft/SKILL.md` | `/anti-slop-web-craft` |

`--scope project` puts the file in the repo instead: `.opencode/skills/`,
`.claude/skills/`, `.agents/skills/`, or `.hermes/skills/`. Several agents read
`.agents/skills/`, so one copy can serve all of them.

Other ways in, if you use these tools:

- **Claude desktop app:** Customize → Skills → + → Create skill → Upload a
  skill. Upload a ZIP with one folder named `anti-slop-web-craft` containing
  only `SKILL.md` — not the whole repo.
- **Codex:** `$skill-installer install github.com/vishn0o/anti-slop-web-craft`
- **Antigravity CLI:** `agy plugin install github.com/vishn0o/anti-slop-web-craft`
- **Hermes:** `hermes skills install https://raw.githubusercontent.com/vishn0o/anti-slop-web-craft/main/SKILL.md`

## Use it

It should pick up on its own when a request fits. If you want to be sure, call
it by name using the syntax in the table, then just say what you need. For
example: "Build a landing page for this project. Ask me about it before you
design anything." Or: "Audit ./site before launch — checklist first, then
fixes, then tell me what I still need to supply."

For audits, the checklist comes before the changes. That order is part of the
skill.

## Copy rules

These are the rules the skill follows when it writes or rewrites copy:

- Say what the visitor can do, not who you are.
- If you can't point to the thing that makes a claim true, cut the claim.
- Use real numbers when you have them. Never invent them to sound specific.
- Cut the throat-clearing: "In today's fast-paced world", "Discover how".
  Start at the first useful word.
- Ask the owner how they describe their own work, then use those words.
- Don't leave `Lorem ipsum` or "Elevate your workflow" sitting in a build. A
  short real section beats a long fake one.

Read the `<h1>` and the first paragraph out loud. If you wouldn't say those
words to the person standing in front of you, rewrite them.

## Update and remove

```sh
npx skills update anti-slop-web-craft
npx skills remove anti-slop-web-craft

node scripts/install.mjs --agent opencode --force
node scripts/install.mjs --agent opencode --uninstall
```

Start a new agent session after changing an installed skill.

MIT — see [LICENSE](LICENSE).
