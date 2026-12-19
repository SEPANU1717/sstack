# Daily work

## Bugs

```text
/sstack:start saving fails on the second try. here is the log line: ...
```

The agent reproduces the bug, finds the cause with evidence, writes a test that fails for that reason, and
fixes it. If you have a guess about the cause, hold it until the agent has restated the problem. A guess
narrows the search.

## Questions

```text
/sstack:explain-code why do we write the order twice?
```

For a quick lookup, use `/sstack:start` and ask the question. The agent reads the relevant files
and skips the principles index. Use `explain-code` for a deeper trace or `teach` for a walkthrough.

## Refactors

```text
/sstack:refactor make the price rules easier to follow. zero behavior change.
```

Behavior is pinned by a test or a comparison before anything moves. If the result is not easier to read, it
is reverted.

## Small things

Typos, text and obvious one-line fixes need no flow. Ask for them directly.

## Stopping and continuing

```text
/sstack:sdd-status pause here
```

```text
/sstack:sdd-status continue
```

State lives in the feature folder. You can pause in Claude Code and continue in Codex.

## Switching tasks

Start a new session for a new task. Old context makes answers worse and costs tokens.

## Leaving it alone

Let an agent work unattended only on a kind of task it has finished well while you watched. Give it a goal
that can fail, a separate branch and a list of what it may do:

```text
/sstack:start i am away for two hours. move every caller to the new store.
done: the old store is deleted and all tests pass.
work in a worktree. local commits are fine, no pushes. keep a decision log.
```

Next: [Prove it](04-prove-it.md).
