# 0002: No rules folder in the plugin

- Status: accepted, 2026-12-20

## Context

Claude Code and Codex do not load rules from an installed plugin into a project.

## Decision

Rules that always hold go into the project's `AGENTS.md`, written by `kit-init`. Rules for one kind of work live in
the skill that does it.

## Consequences

Without `kit-init`, a project has the skills but not the always-on rules.
