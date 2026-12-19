# sstack in Codex

## Install and update

```bash
codex plugin marketplace add SEPANU1717/sstack
codex plugin add sstack@sstack
```

Start a new session and check with `codex plugin list`. Codex reads the same
`.claude-plugin/marketplace.json` as Claude Code, so there is one manifest.

Skills only, without the plugin:

```bash
npx skills add SEPANU1717/sstack -g -a codex
```

## What is loaded, and when

Codex sees the names and descriptions of the skills and opens a `SKILL.md` when it uses one. Skills with
`allow_implicit_invocation: false` in `agents/openai.yaml` wait until you call them or a flow reads the
file.

Codex reads your project's `AGENTS.md`. `kit-init` writes it.

## Differences

How skills map to Codex's tools is in the page the agents read:
[tool-codex.md](../../skills/start/references/tool-codex.md).

- Mention a skill by name, for example `$start`.
- For a review, open a new session and write: `use sdd-review for <plan path>`.
- Project skills live in `.agents/skills/`.

## Not verified yet

- Whether Codex loads the files in this plugin's `agents/` folder. No flow needs them.
- A run of any flow in Codex. Only installing the plugin was tested. Please open an issue if a skill
  behaves differently.
