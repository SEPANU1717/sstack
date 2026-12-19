# Workflow: files, statuses, owners

## Project files

| Path | Holds |
| --- | --- |
| `AGENTS.md` | Short rules every agent reads |
| `.agents/project.md` | Stack, verified commands, structure, boundaries |
| `.agents/features/<YYYYMMDD-slug>/` | Everything about one feature |
| `.agents/decisions/NNNN-slug.md` | Choices that outlive a feature |
| `.agents/skills/verify-<app>/` | How to launch and drive this app |

A feature folder holds `spec.md`, optional `design.md`, and for each plan N:
`plan-N-slug.md`, `impl-N-slug.md`, `review-N-slug.md`.

There is no shared task list. Status lives in each file's header, so two people
never edit the same line. `sdd-status` builds the overview by reading them.

## Statuses

| File | Status values |
| --- | --- |
| `spec.md` | `draft`, `approved`, `cancelled` |
| `plan-N` | `draft`, `approved`, `building`, `in-review`, `changes-requested`, `passed`, `shipped`, `blocked`, `stale` |

## Owners

| File | Written by | Everyone else |
| --- | --- | --- |
| `spec.md` | `sdd-specify`, approved by the user | reads |
| `design.md`, `plan-N` | `sdd-plan`, approved by the user | updates only the plan's `status` line |
| `impl-N` | `sdd-implement` | reads |
| `review-N` | `sdd-review` | reads |

## Rules

- No feature code without an approved spec and plan. The quick lane is exempt.
- The spec wins. To change a decision: update the spec, raise its `revision`,
  get approval, and mark older plans `stale` until they are checked again.
- Each acceptance criterion belongs to exactly one plan and has a test or
  written evidence.
- The author never reviews their own work.
- A security or data-safety criterion cannot pass on reading alone. It needs a
  run.
- Two active features should not change the same file. Finish one first.
