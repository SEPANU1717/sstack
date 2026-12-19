# The sstack guide

You describe what you want and how you will know it is done. `start` picks the flow, opens the
skills, and shows you evidence. This guide teaches that habit.

1. [Set up](01-setup.md). Install, prepare a project, give agents a way to check the app.
2. [Your first feature](02-first-feature.md). From idea to pull request, with what you see at each
   step.
3. [Daily work](03-daily-flow.md). Bugs, questions, refactors, and stopping for the day.
4. [Prove it](04-prove-it.md). What counts as evidence.
5. [Steer with principles](05-principles.md). Short names that redirect an agent.
6. [Teams and learning](06-team-and-learning.md). Share it, and stop repeated mistakes.
7. [Recipes and pitfalls](07-recipes.md). Requests to copy.

Read them in order once. After that, each page stands alone. Commands are written for the Claude Code
plugin. In Codex write `$start`, and with npx in Claude Code write `/start`.

## If you remember one thing

Give a goal and a check that can fail:

```text
/sstack:start the export writes duplicate rows when a retry lands mid-run.
reproduce it first, then fix and prove it.
```

Next: [Set up](01-setup.md).
