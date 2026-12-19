# Claude Code

| Skills say | In Claude Code |
| --- | --- |
| Open a skill | Read `../<name>/SKILL.md`. The Skill tool also works, except for skills marked `disable-model-invocation`. |
| The user calls a skill | `/sstack:<name>` from the plugin; `/<name>` when installed with npx |
| Ask the user | `AskUserQuestion` if available, otherwise plain numbered questions |
| Keep a step list | The todo or task tool if available, otherwise a short list in the reply |
| Fresh reviewer or verifier | The `sstack:reviewer` or `sstack:verifier` agent. With npx there are no agents, so start a general agent and tell it to follow `sdd-review` or `drive-app`. |
| Another model | A new Codex session on the same folder, or another `model` for the agent |
| Own working copy for a helper | `isolation: "worktree"` on the agent, or `git worktree add` |
| Wait for CI | `gh pr checks --watch` as a background command |
| Repeat on a timer | `/loop 5m <request>`, started by the user |
| Project skills folder | `.claude/skills/` |
| Project instructions | `CLAUDE.md`, which imports `AGENTS.md` with `@AGENTS.md` |

A plugin's own `CLAUDE.md` and `AGENTS.md` are not loaded into the user's
projects. `kit-init` writes the project's copies.
