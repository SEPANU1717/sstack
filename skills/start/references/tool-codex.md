# Codex

| Skills say | In Codex |
| --- | --- |
| Open a skill | Read `../<name>/SKILL.md` |
| The user calls a skill | Mention it by name, for example `$start`, or pick it from the skills list |
| Ask the user | Plain numbered questions |
| Keep a step list | The plan tool if available, otherwise a short list in the reply |
| Independent review | Give the user a prompt for `sdd-review` in a new session they open |
| Verification | Use `drive-app` in this session |
| Another model | The user opens the other tool in the same project |
| Wait for CI | `gh pr checks --watch` |
| Repeat on a timer | No built-in assumed. Run the check again when the user asks. |
| Project skills folder | `.agents/skills/` |
| Project instructions | `AGENTS.md` |

Skills that run only when called carry `agents/openai.yaml` with
`allow_implicit_invocation: false`. Codex reads that file; Claude Code ignores it.
