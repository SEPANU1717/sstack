# Loops

A loop needs a goal that can pass or fail. Without one, do not loop.

```
goal -> smallest change -> check -> keep or undo -> note it -> repeat
```

| Loop | One turn | Ends when |
| --- | --- | --- |
| Build | failing test, code, pass, clean up | every planned behavior passes |
| Fix | review finding, fix, handoff for user-started review | review passes |
| Watch | read CI, fix the cause, check again | checks are green |
| Learn | mistake, lesson, automated check | the mistake cannot recur unnoticed |

## Rules

- One change per turn. Never stack changes that were not checked.
- Undo a change that did not help. "Might help" does not stay.
- Never weaken the goal, the test or the check to finish.
- A check that passes too easily may be measuring the wrong thing.

## Stop and ask the user

- Three failed tries at the same problem. Before any fourth, write down the one
  assumption all three shared and test that assumption.
- Three failed review rounds on one plan.
- The next step needs an approval you do not have.

## Waiting

Wait for the event itself, such as `gh pr checks --watch`, instead of asking
again and again. Your tool's page ([Claude Code](tool-claude-code.md),
[Codex](tool-codex.md)) says how it waits or repeats.
