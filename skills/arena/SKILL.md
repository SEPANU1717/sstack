---
name: arena
description: Have separate agents attempt the same design or artifact, pick the best as a base and merge the strongest parts of the others. Costly. Use only when the user asks for it or agrees to it for a choice that is expensive to undo.
disable-model-invocation: true
metadata:
  stage: design
---

# Arena

This costs several times the tokens of one attempt. Tell the user how many agents
you will start and why, and get a yes. Default: two candidates.

## 1. Frame

Every candidate gets the same prompt, so the prompt is the contract.

- State the artifact each candidate produces.
- Write a rubric of 3 to 6 concrete, gradeable criteria. Candidates see only the
  task, not the rubric.
- Use different models where possible. Give each its own worktree or folder.

## 2. Fan out

Start all candidates with the same brief (see `../start/references/delegation.md`).
Each returns the artifact and a short rationale naming the alternatives it rejected.
If one produces nothing, go on without it and say so.

## 3. Pick a base

Read every candidate end to end. Score each criterion by criterion, not on overall
feel. Pick the base that a future maintainer can extend most easily without breaking
invariants. When two feel tied, prefer the cleaner boundary or the smaller API.

## 4. Graft

Walk each losing candidate once more for what is worth porting, usually one or two
things. Fold each in by hand so the result stays coherent under one mental model.

If the candidates agree, that is strong evidence. Ship the shared shape. If they
differ wildly, the task was under-specified. Reframe it instead of averaging.

## 5. Verify

Verify the result like any other output. If it fails, the framing was wrong or a
graft was missed.

## Output

One artifact, plus a short note: the base and why, each graft and its source, what
was rejected, and the verification result.
