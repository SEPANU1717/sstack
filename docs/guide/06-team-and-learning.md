# Teams and learning

## Sharing with a team

1. Commit `AGENTS.md`, `CLAUDE.md` and `.agents/`. Specs and reviews are part of the project's history.
2. For Claude Code, let `kit-init` add `.claude/settings.json`. Teammates who trust the folder are offered
   the plugin.
3. Ask for a human approval on every pull request. An agent's review does not replace it.
4. Run `/sstack:repo-ready` before someone new joins.

Two people never edit one task list, because there is none. Status lives in each plan's header, and
`sdd-status` builds the overview. Two active features should not change the same files.

## How it learns

There is no hidden memory and nothing edits itself. A lesson becomes a file that you approved.

| Situation | Use | Becomes |
| --- | --- | --- |
| A long task taught you something | `/sstack:reflect` | A proposed edit to a skill, or a line in `AGENTS.md` |
| You corrected the same thing twice | `/sstack:correct` | A type, lint rule or test, so that it cannot come back |
| You explained the same steps twice | `/sstack:write-skill` | A project skill in `.agents/skills/` |
| You chose something for good | `sdd-specify` | A file in `.agents/decisions/` |
| You want to understand, not only ship | `/sstack:teach` | Your own knowledge |

Prefer a check to a sentence. An agent can overlook a sentence, and a failing check stops it.

Keep `AGENTS.md` short. When a check enforces a rule, delete the sentence.

Next: [Recipes and pitfalls](07-recipes.md).
