---
name: principles
description: "Twenty-five engineering principles with names you can steer by, such as subtract before you add, prove it works, and test behavior not implementation. Use when making a design, debugging, testing or scope decision, when a diff feels too big, or when the user names one of the principles."
metadata:
  stage: build
---

# Principles

Find the row that matches the moment, read that skill in full, and apply it. When a
principle changes a decision, name it and say what it changed. A citation without a
changed decision means the principle was not applied.

## Scope and design

| Principle | Reach for it when |
| --- | --- |
| [The Algorithm](../principle-the-algorithm/SKILL.md) | Any change bigger than an obvious edit. Question the requirement first |
| [Laziness Protocol](../principle-laziness-protocol/SKILL.md) | Sizing a diff, or tempted to add a layer |
| [Subtract Before You Add](../principle-subtract-before-you-add/SKILL.md) | Adding to, refactoring or rewriting old code |
| [Foundational Thinking](../principle-foundational-thinking/SKILL.md) | Before writing logic: types and data structures |
| [Redesign From First Principles](../principle-redesign-from-first-principles/SKILL.md) | A new requirement meets an existing design |
| [Minimize Reader Load](../principle-minimize-reader-load/SKILL.md) | Code is hard to trace |
| [Outcome-Oriented Execution](../principle-outcome-oriented-execution/SKILL.md) | Planned rewrites and migrations |
| [Experience First](../principle-experience-first/SKILL.md) | Product, UX or scope trade-offs |
| [Exhaust the Design Space](../principle-exhaust-the-design-space/SKILL.md) | A new interaction or design with no precedent |
| [Build the Lever](../principle-build-the-lever/SKILL.md) | Work that a script could do or prove |

## Architecture

| Principle | Reach for it when |
| --- | --- |
| [Model the Domain](../principle-model-the-domain/SKILL.md) | Stateful logic, or branches that multiply |
| [Boundary Discipline](../principle-boundary-discipline/SKILL.md) | Validation, error handling, framework adapters |
| [Type System Discipline](../principle-type-system-discipline/SKILL.md) | Designing types or signatures |
| [Make Operations Idempotent](../principle-make-operations-idempotent/SKILL.md) | Commands and jobs that can crash or retry |
| [Migrate Callers Then Delete Legacy APIs](../principle-migrate-callers-then-delete-legacy-apis/SKILL.md) | Replacing an internal API |
| [Separate Before Serializing Shared State](../principle-separate-before-serializing-shared-state/SKILL.md) | Two writers could touch the same thing |

## Proof

| Principle | Reach for it when |
| --- | --- |
| [Prove It Works](../principle-prove-it-works/SKILL.md) | Before saying done |
| [Fix Root Causes](../principle-fix-root-causes/SKILL.md) | Debugging |
| [Attack the Premise](../principle-attack-the-premise/SKILL.md) | Two fixes failed the same check |
| [Sequence Verifiable Units](../principle-sequence-verifiable-units/SKILL.md) | Work with many steps, and the order of commits |
| [Test Behavior, Not Implementation](../principle-test-behavior-not-implementation/SKILL.md) | Writing, changing or keeping a test |
| [Explain the Number](../principle-explain-the-number/SKILL.md) | Before trusting or reporting a measurement |

## Working with agents

| Principle | Reach for it when |
| --- | --- |
| [Guard the Context Window](../principle-guard-the-context-window/SKILL.md) | Large outputs, long files, repeated reads |
| [Never Block on the Human](../principle-never-block-on-the-human/SKILL.md) | Tempted to ask about reversible work |
| [Encode Lessons in Structure](../principle-encode-lessons-in-structure/SKILL.md) | Writing the same instruction twice |
