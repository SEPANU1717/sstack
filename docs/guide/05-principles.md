# Steer with principles

One skill indexes 25 references. For a retry bug, ask
`/sstack:start prevent duplicate receipts on retry. Make operations idempotent.`
The agent opens [the retry principle](../../skills/principles/references/make-operations-idempotent.md)
and checks what happens when the same request arrives twice. A typo or a factual
question skips the index unless you name a principle.

If you used an individual principle command before 0.2.0, use
`/sstack:principles <principle name>` or mention the name with `$principles` in Codex.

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
