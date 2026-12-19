# Claude Code

| Skills say | In Claude Code |
| --- | --- |
| Open a skill | Read `../<name>/SKILL.md`. The Skill tool also works, except for skills marked `disable-model-invocation`. |
| The user calls a skill | `/sstack:<name>` from the plugin; `/<name>` when installed with npx |
| Ask the user | `AskUserQuestion` if available, otherwise plain numbered questions |
| Keep a step list | The todo or task tool if available, otherwise a short list in the reply |
| Independent review | Give the user a prompt for `sdd-review` in a new session they open |
| Verification | Use `drive-app` in this session |
| Another model | The user opens the other tool in the same project |
| Wait for CI | `gh pr checks --watch` as a background command |
| Repeat on a timer | `/loop 5m <request>`, started by the user |
| Project skills folder | `.claude/skills/` |
| Project instructions | `CLAUDE.md`, which imports `AGENTS.md` with `@AGENTS.md` |

A plugin's own `CLAUDE.md` and `AGENTS.md` are not loaded into the user's
projects. `kit-init` writes the project's copies.
