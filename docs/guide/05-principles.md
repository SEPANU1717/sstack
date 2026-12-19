# Steer with principles

sstack has twenty-five principles, one skill each. `start` reads their index once per task, and opens the
full text when a decision calls for it. You can use the names to redirect an agent in a few words, because
each name points at a complete rule.

| You notice | Say |
| --- | --- |
| It adds a layer on top of three others | "subtract before you add" |
| The diff is far too big | "laziness protocol" |
| It says done because the build passed | "prove it works, in the real app" |
| A second fix failed too | "attack the premise" |
| It added a guard and moved on | "fix root causes" |
| A test checks which function was called | "test behavior, not implementation" |
| Flags and special cases multiply | "model the domain" |
| The same check sits in five places | "boundary discipline" |
| A job could run twice | "make operations idempotent" |
| Old and new API both stay | "migrate callers, then delete the legacy API" |
| Two agents share a branch | "separate before serializing shared state" |
| It reports a big speedup | "explain the number" |
| You are not sure the task is needed | "run the algorithm on this first" |

Ask which decision changed. If nothing changed, the principle was named but not used.

[All principles](../../skills/principles/SKILL.md).

Next: [Teams and learning](06-team-and-learning.md).
