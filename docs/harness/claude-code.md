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
| Skills marked `disable-model-invocation`, such as the principles | When you call them, or when a flow reads the file |
| This repository's `AGENTS.md`, `CLAUDE.md` and `docs/` | Never in your projects |

See the cost with `claude plugin details sstack`. At 0.1.0 it estimates about 4,700 tokens for every session. That
figure adds up all 73 skills, including those marked `disable-model-invocation`. Claude Code documents that the
descriptions of those stay out of the context, so the real cost should be lower. We have not measured it.

## Differences

How skills map to Claude Code's tools is in the page the agents read:
[tool-claude-code.md](../../skills/start/references/tool-claude-code.md).

- Commands have the plugin's name in front: `/sstack:start`.
- `sstack:reviewer` and `sstack:verifier` are available as agents.
- Skills in your project live in `.claude/skills/`. `create-verification-skill` puts the real file in
  `.agents/skills/` for every tool, and a short pointer in `.claude/skills/`.

## If something is off

| Problem | Try |
| --- | --- |
| `/sstack:start` is unknown | Start a new session. Check `claude plugin list` |
| Every skill appears twice | You installed both the plugin and the npx copy. Remove one |
| Agents ignore the rules | Run `/sstack:kit-init`. A plugin cannot add rules to a project |
