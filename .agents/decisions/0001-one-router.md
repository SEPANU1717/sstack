# 0001: One router opens the other skills

- Status: accepted, 2026-12-20

## Context

With many skills, people do not know which to call, and agents pick by description alone.

## Decision

`start` is the only entry that people must know. It picks a flow, and the flow opens skills by path when a step
arrives.

## Consequences

A skill that no flow mentions is easy to miss, so each new skill also needs a place in a flow or the README table.
