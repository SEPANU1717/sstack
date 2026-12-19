# Flow: feature

| Step | Skills | Leaves | Gate |
| --- | --- | --- | --- |
| Decide | `sdd-specify` | `spec.md` | User approves |
| Plan | `sdd-plan`; `architect` when a boundary or data shape changes | `plan-N-*.md` | User approves |
| Build | `sdd-implement`, `test-driven-development`, stack skills | code, `impl-N-*.md` | Checks pass |
| Prove | `drive-app` or the project's `verify-*` skill; `ui-quality`, `visual-check` for UI | evidence in `impl-N-*.md` | The real app does it |
| Review | `sdd-review`, `quality-review`; `security`, `blast-radius`, `cross-review` when high-risk | `review-N-*.md` | Fresh reviewer passes it |
| Ship | `sdd-ship`, then `open-pr` | commits, PR | User asks for each |
| Learn | `reflect` | proposals | User approves |

- Low risk and one plan: the user may approve spec and plan together.
- The next step reads the files, never the chat. Any agent in any session can
  continue. See [workflow.md](workflow.md) for files, statuses and owners.
- Start the review in a fresh session or a fresh agent.
- New scope found while building goes back to the plan, and to the spec if a
  decision changes.

**Done when** every acceptance criterion has evidence and the review passes.
