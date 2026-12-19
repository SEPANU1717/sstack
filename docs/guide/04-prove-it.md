# Prove it

"Done" is a claim. Evidence is something you can look at or run again.

| Claim | Weak | Strong |
| --- | --- | --- |
| The bug is fixed | "I updated the handler" | The same steps that failed now work, shown before and after |
| The feature works | "All tests pass" | The app doing it, plus the stored result |
| It is faster | "It should be faster" | Two numbers from the same command, with the range of several runs |
| It looks right | "Matches the design" | Both captures at the same size, compared row by row |
| It is secure | "Only admins see the button" | A request without permission is refused |

## Which skill

- `drive-app` uses the real app. It prefers your project's `verify-<app>` skill.
- `test-driven-development` makes sure that a test can fail. A test that has never failed proves little.
- `verify-this` takes one claim and tries to disprove it.
- `visual-check` compares a screen with its design.
- `blast-radius` looks for what a small diff breaks elsewhere.
- `performance` measures first, then changes one thing at a time.

## Three verdicts

`VERIFIED`, `NOT VERIFIED` and `INCONCLUSIVE`. The last one is honest and useful, and it is not a pass.

## Tests fail. Now what?

The code is wrong until the spec says otherwise. Agents must not loosen a test to get a pass. Every changed
assertion names the decision that allows it, and the reviewer checks that.

Next: [Steer with principles](05-principles.md).
