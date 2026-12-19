# Flow: feature

| Step | Skills | Leaves | Gate |
| --- | --- | --- | --- |
| Decide | `sdd-specify` | `spec.md` | User approves |
| Plan | `sdd-plan`; `architect` when a boundary or data shape changes | `plan-N-*.md` | User approves |
| Build | `sdd-implement`, `test-driven-development`, stack skills | code, `impl-N-*.md` | Checks pass |
| Prove | Use the evidence from `sdd-implement`. Run missing checks with the project verifier or `drive-app`. For UI follow `ui-quality` once | evidence in `impl-N-*.md` | The real app does it |
| Review | `sdd-review` owns quality and security checks. Add `blast-radius` for high risk. Offer `cross-review` in a separate user-started session | `review-N-*.md` | Fresh reviewer passes it |
| Ship | `sdd-ship`, then `open-pr` | commits, PR | User asks for each |
| Learn | `reflect` | proposals | User approves |

- Low risk and one plan: the user may approve spec and plan together.
- The next step reads the files, never the chat. Any agent in any session can
  continue. See [workflow.md](workflow.md) for files, statuses and owners.
- Hand the user a `sdd-review` prompt for a new session they open. Stop at
  `in-review` until the independent verdict arrives.
- New scope found while building goes back to the plan, and to the spec if a
  decision changes.

**Done when** every acceptance criterion has evidence and the review passes.
