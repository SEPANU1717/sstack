# 0004: One agent by default

- Status: superseded by [0006](0006-explicit-delegation.md), originally accepted, 2026-12-20

## Context

pstack gets much of its strength from panels of agents on several models. That costs many tokens, and solo
developers feel it.

## Decision

One agent works. A fresh reviewer joins for features. More agents need a stated reason, and `arena` needs the user's
agreement.

## Consequences

Some tasks take longer, and some bugs that a panel would find are missed. `cross-review` is there for high-risk
changes.
