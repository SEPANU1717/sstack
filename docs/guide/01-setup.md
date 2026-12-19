# Set up

## 1. Install the plugin

Follow the page for your tool: [Claude Code](../harness/claude-code.md) or
[Codex](../harness/codex.md). Start a new session afterwards.

In Codex, replace `/sstack:` with `# Set up

## 1. Install the plugin

Follow the page for your tool: [Claude Code](../harness/claude-code.md) or
[Codex](../harness/codex.md). Start a new session afterwards.

 throughout this guide. For example, use
`$kit-init` once and `$start` for a task.

## 2. Prepare the project

```text
/sstack:kit-init
```

It reads the project, runs your commands, asks a few questions, and writes:

| File | Why it exists |
| --- | --- |
| `AGENTS.md` | An installed plugin cannot put rules into your project. This file does. |
| `CLAUDE.md` | Claude Code reads this one. It imports `AGENTS.md`, so there is one source. |
| `.agents/project.md` | Agents stop guessing your test and build commands. |

Files you already have are never overwritten. Read the result and correct it. Wrong facts here affect
every task.

### Upgrading from 0.2.0 or earlier

After updating the plugin, start a new session. Run `kit-init` and ask it to compare
rules 7 and 8 with the [current starter](../../skills/kit-init/assets/project/AGENTS.md).
Review the proposed edit. Updating a plugin does not rewrite project files.
Keep any stricter local restrictions. Replace old reviewer and verifier commands
with `sdd-review` in a new session and `drive-app` in the current session.

## 3. Give agents a way to check the app

```text
/sstack:create-verification-skill
```

It writes `.agents/skills/verify-<app>/`: how to launch your app, use it like a person, and capture
proof. Of everything in this guide, this pays off the most. An agent that can check its own work keeps
going until the check passes. One that cannot hands every result back to you.

## 4. Try it on something small

```text
/sstack:start add a --json flag to the list command. the text output stays the same. prove both.
```

## Does the agent really read the skills?

Ask it: "which sstack skill files did you open, and what did each change?" The session also shows every
`SKILL.md` it reads. If it never opens one, check that the plugin is enabled and that you started a new
session.

Next: [Your first feature](02-first-feature.md).
