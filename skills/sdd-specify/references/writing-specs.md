# Writing specs

A spec holds what and why. It is for the user and for every later agent.

- **Problem:** what is wrong or missing, with facts from the code.
- **Decisions:** D1, D2 and so on. Question, answer, one-line reason.
- **Out of scope:** what was rejected or postponed, so that nobody adds it later.
- **Acceptance criteria:** AC1, AC2 and so on. Numbers never change meaning.

## Criteria

One behavior per line, in one of these shapes:

- `WHEN <event>, THE SYSTEM SHALL <result>.`
- `WHILE <state>, THE SYSTEM SHALL <result>.`
- `IF <unwanted condition>, THEN THE SYSTEM SHALL <result>.`
- `THE SYSTEM SHALL <rule that is always true>.`

Good: `WHEN the owner turns Hexagon off for Hoodie, THE SYSTEM SHALL stop showing
Hexagon on the Hoodie page.`

Bad: `Fabric switching works well.`

High-risk work needs the denied case too: `WHEN a customer requests another
customer's order, THE SYSTEM SHALL refuse and return no order data.` Hiding a
button does not satisfy it.

## Decisions that outlive the feature

When a rule should hold for the whole project, propose a file in
`.agents/decisions/` and link it from the spec. Record the context, the decision
and its consequences.
