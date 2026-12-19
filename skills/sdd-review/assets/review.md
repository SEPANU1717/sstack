---
feature: <YYYYMMDD-slug>
plan: <N>
spec-revision: 1
---

# Review <N>: <title>

- Reviewer: <tool and session, or person>
- Wrote any of this code: no
- Base commit: <sha>

## Round 1 (<date>)

Verdict: <pass | changes-requested | blocked>

### Checks run by the reviewer

| Command | Result |
| --- | --- |
| `<command>` | <real result> |

### Decisions and criteria

| Item | State | Evidence |
| --- | --- | --- |
| D1 | <met, unmet, unverified> | `<path>:<line>` |
| AC1 | <met, unmet, unverified> | <test name or observation> |

### Findings

| # | Severity | Problem and how it fails | Where | Required fix |
| --- | --- | --- | --- | --- |
| F1 | <blocker, major, minor> | <...> | `<path>:<line>` | <...> |

### Outside the plan

- <none, or list>

### Not verified

- <none, or list with reason>

<!-- Later rounds: add "## Round 2" below. -->
