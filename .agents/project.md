# Project

## Product

- Name: sstack
- For whom, and what it does: solo developers and small teams who build with Claude Code and Codex. It gives agents
  one workflow from idea to merged change.
- Stage: beta

## Stack

Markdown skills, two JSON manifests, and one Node script (22 or newer) without dependencies.

## Commands

| Check | Command |
| --- | --- |
| Everything about the kit | `node scripts/check.mjs` |
| Same, after regenerating `docs/skills.md` | `node scripts/check.mjs --write` |
| Tests of the checker | `node --test` |
| Manifest | `claude plugin validate .` |
| Try your working copy | `claude --plugin-dir .` |

## Structure

- `skills/<name>/`: `SKILL.md`, and if needed `references/`, `assets/`, `scripts/`, `agents/openai.yaml`
- `skills/start/`: the router, its flows and the tool pages
- `skills/principles/references/`: one file per principle, indexed by `skills/principles/SKILL.md`
- `skills/kit-init/assets/project/`: the files a new project receives
- Review and verification checklists live in the corresponding skills under `references/`.
- `docs/guide/` for people, `docs/harness/` per tool, `docs/skills.md` generated
- `scripts/`: the checker and its tests

## Boundaries

- Never: publish to npm, add a runtime dependency, or copy text without a license.
- Ask first: renaming a skill, changing a file format that projects already use, releasing.
