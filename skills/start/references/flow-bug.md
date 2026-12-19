# Flow: bug

1. **Reproduce and find the cause:** `debug`. No fix before the cause is shown
   by evidence.
2. **Check the lane.** If the fix changes intended behavior or touches a
   high-risk area, write a spec first with `sdd-specify` (its bugfix template).
3. **Failing test first:** `test-driven-development`, using the reported input.
4. **Fix** at the place where the system first went wrong. Smallest change that
   the evidence supports.
5. **Prove it** where the user saw it: `drive-app` or the project's own
   `verify-*` skill. The original reproduction must now pass.
6. **Small or distrusted diff in shared code:** `blast-radius`.
7. **Ask to commit**, then `sdd-ship` and, if wanted, `open-pr`.
8. Same kind of mistake seen before? Offer `correct`.

**Done when** the original reproduction passes, the new test was seen to fail
first, and the full checks pass.
