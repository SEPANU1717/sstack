# Codex

| Skills say | In Codex |
| --- | --- |
| Open a skill | Read `../<name>/SKILL.md` |
| The user calls a skill | Mention it by name, for example `$start`, or pick it from the skills list |
| Ask the user | Plain numbered questions |
| Keep a step list | The plan tool if available, otherwise a short list in the reply |
| Fresh reviewer or verifier | A new Codex session on the same folder, told to follow `sdd-review` or `drive-app` |
| Another model | A new Claude Code session on the same folder |
| Own working copy for a helper | `git worktree add` |
| Wait for CI | `gh pr checks --watch` |
| Repeat on a timer | No built-in assumed. Run the check again when the user asks. |
| Project skills folder | `.agents/skills/` |
| Project instructions | `AGENTS.md` |

Skills that run only when called carry `agents/openai.yaml` with
`allow_implicit_invocation: false`. Codex reads that file; Claude Code ignores it.

Unverified: whether Codex loads this plugin's `agents/` folder. Nothing depends on
it, because the same instructions are in the skills.
