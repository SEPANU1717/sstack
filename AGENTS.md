# AGENTS.md

Instructions for agents that change this repository. People who install the plugin never load this file.

sstack is a set of skills for Claude Code and Codex. There is no build and there are no dependencies. Read
`.agents/project.md` for the commands and the layout, and `.agents/decisions/` for why it looks this way.

## Rules

1. Before finishing, run `node scripts/check.mjs --write` and `node --test`. Report the real output.
2. One skill is one folder in `skills/`, and the folder name equals `name`. No nested groups: tools look one
   level deep. Grouping is the `stage` field.
3. A skill may link only to files inside `skills/`. Installs can copy that folder alone.
4. Every skill must change what an agent does. Delete sentences that do not. Keep `SKILL.md` under 200 lines and
   move details into `references/`.
5. No tool names, model names or prices in skills. Differences go into `skills/start/references/tool-*.md`.
6. A skill that commits, publishes or spends a lot runs only when called: `disable-model-invocation: true`
   together with `agents/openai.yaml`. Keep principles as indexed Markdown files in
   `skills/principles/references/`.
7. Other skills are opened by path, `../<name>/SKILL.md`, because tools refuse to auto-start those.
8. One owner per rule. Link to it instead of repeating it.
9. Text taken from elsewhere needs a compatible license and a line in `THIRD_PARTY_NOTICES.md`.
10. Ask before committing, pushing or publishing. One logical change per commit, Conventional Commits. No AI
    attribution lines.
11. Never spawn agents unless the user explicitly requests it for this task. Never delegate recursively.
    Keep independent reviews in user-started sessions.

## When you change

| Change | Also update |
| --- | --- |
| Add, rename or remove a skill | README table and count, the flow that should use it, `docs/skills.md` with `--write` |
| A flow | `docs/guide/` if people see a difference |
| A file format or status | `skills/start/references/workflow.md` and the templates in `assets/` |
| Anything users notice | `CHANGELOG.md`, and the version in `.claude-plugin/plugin.json` |

Write in short, plain sentences. Many readers do not have English as a first language.
