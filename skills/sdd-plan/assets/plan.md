---
feature: <YYYYMMDD-slug>
plan: <N>
status: draft
spec-revision: 1
risk: standard
---

# Plan <N>: <title>

- Implements: <D1, D3>
- Covers: <AC1, AC2>
- Depends on: <plan N-1, or none>
- Size: about <N> changed lines; split at <phase> if it grows past 400

## Goal

<What exists when this plan is done.>

## Evidence

- `<path>:<line>`: <what it is and why it matters>

## Tasks

Test tasks come before the code they cover.

| Task | Change | Files | AC | Test or evidence | Failure expected first |
| --- | --- | --- | --- | --- | --- |
| T1 | <test for ...> | `<path>` | AC1 | <test name> | <"returns 200, expected 403"> |
| T2 | <code for ...> | `<path>` | AC1 | T1 passes | |

## Prove it in the app

- <what to launch, do and observe>

## Out of scope

- <from the spec, plus what later plans cover>

## Skills to apply

- <name>: <why>

## Risks

- <risk>: <stop and ask, or how it is handled>
- Rollback: <how>
