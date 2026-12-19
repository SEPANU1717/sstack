# 0003: Each principle is its own manual skill

- Status: superseded by [0005](0005-principle-references.md), originally accepted, 2026-12-20

## Context

Principles could be files in one skill or a skill each. One skill is tidier. Separate skills can be called and
linked by name from anywhere.

## Decision

One `principle-*` skill each, as in pstack, never started automatically. The `principles` skill is the index, and
`start` reads it once per task.

## Consequences

The skill count looks high. Claude Code documents that descriptions of manual
skills are not loaded at the start of a session. If one
changes no decisions in practice, remove it.
