# Flow: refactor

Structure changes, behavior does not.

1. **Pin the behavior:** tests that pass today and cover what must not change.
2. **Choose the shape:** `architect` if a module boundary or data shape moves.
3. **Restructure:** `refactor`, in small steps that each keep the pin green.
4. **Prove nothing changed:** compare old and new output; use `drive-app` or
   `visual-check` where users see it.
5. **Judge the result:** `quality-review`. If the code is not easier to read,
   revert it.
6. **Ask to commit**, then `sdd-ship`.

Found a bug on the way? Report it and fix it in its own change.

Standard or high-risk refactors also get a spec and plan. The acceptance
criteria are the behaviors that must stay the same.

**Done when** the pin is green, the output matches, and the code has fewer
concepts than before.
