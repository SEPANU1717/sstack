# Flow: question

Read-only. The output is an answer, not a change.

1. Trace the relevant code. Read history for "why" questions.
2. For a walkthrough choose `teach`. For a deeper code trace choose `explain-code`.
   Skip both for a simple lookup.
3. If a choice needs an experiment that writes files, propose a separate
   `prototype` task and keep this answer read-only.
4. Answer first, then the evidence with `path:line`. Separate what you confirmed
   from what you infer. Push back when the premise is wrong.

**Done when** the question is answered with evidence. If the answer leads to a
change, stop and propose the bug, feature or refactor flow.
