---
name: principle-guard-the-context-window
description: "Apply when context is filling up: large outputs, long files, repeated reads. Search before reading, keep summaries in the main thread, not raw output."
disable-model-invocation: true
metadata:
  stage: principle
---

# Guard the Context Window

**Why:** Context overflow degrades reasoning quality, creates compression artifacts, and halts progress.

**Pattern:**
- **Size phases and cap scope.** Limit files per phase, set turn budgets, account for mechanism costs.
