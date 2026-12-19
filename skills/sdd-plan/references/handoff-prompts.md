# Handoff prompts

A prompt for another session names the skill, the file and the limits. The files
hold the detail, so do not repeat them.

Build:

```
Use sdd-implement for <plan path>. Build only this plan. Stop at in-review.
Do not commit.
```

Review, in a fresh session or another tool:

```
Use sdd-review for <plan path>. Judge the real diff and run the checks yourself.
Do not change code.
```

Ship, only after a pass and when the user wants the commit:

```
Use sdd-ship for <plan path>. I approve these commits. Do not push.
```

- Each prompt works without the chat.
- A prompt cannot approve a plan or grant a permission that the user did not give.
- No placeholders are left in what you hand over.
