# Flow: unattended

For work the user will check later. Do not start until all of this is settled:

- **Done** is a check that can pass or fail.
- **Place:** a separate branch or worktree.
- **Permission:** what is allowed without asking, for example local commits.
  Pushes, deploys, deletions and messages stay forbidden unless named.
- **Escape:** when to stop and write up the problem.
- The same kind of task has worked at least once while someone watched.

Then:

1. Open `decision-log` and write the first row.
2. Repeat: smallest change, check, keep it or undo it, one log row.
3. Put a decision that only the user can make in the log, then continue with
   work that does not depend on it.
4. Stop when done passes, or under the stop rules in [loops.md](loops.md).

Never lower the goal to finish. Hand back: what is done and its proof, what was
undone, what is open, and which rows deserve the user's attention.
