# Your first feature

```text
/sstack:start customers can save a design and open it again later
```

| Step | What you see | What you do |
| --- | --- | --- |
| 1. Decide | Facts from the code, then numbered questions, each with a recommendation | Answer, or say "all recommended" |
| 2. Approve the spec | `spec.md` with decisions, what is out of scope, and numbered criteria | Read it. Cheapest place to change your mind |
| 3. Approve the plan | Small plans with files, tests first, and risks | Check the size and the order |
| 4. Build | A failing test, the code, a passing test, for each behavior | Nothing, unless it asks |
| 5. Prove | The real app does it, with captures | Look at them |
| 6. Review | A fresh reviewer's verdict with findings | Open a new session and paste the review prompt |
| 7. Ship | Small commits, then a pull request | Ask for each one |
| 8. Learn | One or two proposed lessons | Accept or drop them |

Low-risk work with one plan can have its spec and plan approved together.

## Reading a spec in two minutes

- Is anything in "Decisions" not what you meant?
- Is something missing from "Out of scope" that an agent may add on its own?
- Could each criterion fail? "Works well" cannot. "WHEN the owner hides a fabric, THE SYSTEM SHALL stop
  showing it" can.

## When the review finds problems

The builder fixes only those findings, each behavior fix starting with a test, and you open a new session for another review. After three failed rounds the agent stops and asks, because the spec or the plan is probably wrong.

Next: [Daily work](03-daily-flow.md).
