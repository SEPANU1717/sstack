# Flow: question

Read-only. The output is an answer, not a change.

1. Open `explain-code`. Trace the real code; for "why", read the history.
2. If the user wants to learn the topic, open `teach` instead.
3. If the question is a choice between options that a run could settle, open
   `prototype`.
4. Answer first, then the evidence with `path:line`. Separate what you confirmed
   from what you infer. Push back when the premise is wrong.

**Done when** the question is answered with evidence. If the answer leads to a
change, stop and propose the bug, feature or refactor flow.
