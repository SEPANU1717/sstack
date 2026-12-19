# Changelog

## 0.3.0

- Require explicit permission for helpers on each task. No recursive delegation.
- Replace registered reviewer and verifier agents with skill checklists.
- Keep reviews in user-started sessions. Compare arena options sequentially.
- Check delegation rules in CI. Existing projects should review [setup](docs/guide/01-setup.md).

## 0.2.0

- Consolidated 25 principles under one index. Use `/sstack:principles <name>` in place of individual commands.
- Skip unrelated guidance for simple tasks and reuse review and UI evidence within a step.

## 0.1.0

First version.

- `start` router with flows for questions, bugs, features, refactors, pull requests and unattended work.
- 48 working skills from requirements to release, and 25 principle skills.
- `reviewer` and `verifier` agents for Claude Code.
- `kit-init` to set up a project, guide, tool pages, and one checker with tests.
