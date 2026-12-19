# sstack in Claude Code

## Install and update

```text
/plugin marketplace add SEPANU1717/sstack
/plugin install sstack@sstack
```

Start a new session. Update later with:

```bash
claude plugin marketplace update sstack
claude plugin update sstack@sstack
```

Remove it with `claude plugin uninstall sstack@sstack`.

## What is loaded, and when

| Part | Loaded |
| --- | --- |
| Name and description of skills that can start on their own | Every session |
| Full `SKILL.md` | When the skill is used |
| Files in `references/` and `assets/` | When the skill points to them |
| Skills marked `disable-model-invocation`, such as `release` | When you call them, or when a flow reads the file |
| This repository's `AGENTS.md`, `CLAUDE.md` and `docs/` | Never in your projects |

Use `claude plugin details sstack` for an estimate. Measure actual use separately.
The principles index links to Markdown references that the agent opens on demand.

## Differences

How skills map to Claude Code's tools is in the page the agents read:
[tool-claude-code.md](../../skills/start/references/tool-claude-code.md).

- Commands have the plugin's name in front: `/sstack:start`.
- Open a new session for `/sstack:sdd-review`. Run `/sstack:drive-app` in your current session.
- Skills in your project live in `.claude/skills/`. `create-verification-skill` puts the real file in
  `.agents/skills/` for every tool, and a short pointer in `.claude/skills/`.

## If something is off

| Problem | Try |
| --- | --- |
| `/sstack:start` is unknown | Start a new session. Check `claude plugin list` |
| Every skill appears twice | You installed both the plugin and the npx copy. Remove one |
| Agents ignore the rules | Run `/sstack:kit-init`. A plugin cannot add rules to a project |
