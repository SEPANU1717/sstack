# sstack

**Spec it, build it, prove it, learn from it.** 48 skills for Claude Code and Codex that take a
change from idea to merged pull request. One agent does the work, you approve the moments that
matter, and nothing counts as done until it was seen working.

Agents write code quickly. They also guess, skip checks and say "done" too early. sstack gives
them a process a careful engineer would follow, and one command to start it.

## Install

**Claude Code**

```text
/plugin marketplace add SEPANU1717/sstack
/plugin install sstack@sstack
```

**Codex**

```bash
codex plugin marketplace add SEPANU1717/sstack
codex plugin add sstack@sstack
```

**Skills only, with npx**

```bash
npx skills add SEPANU1717/sstack -g -a claude-code -a codex
```

Choose one way per tool. Installing twice gives you every skill twice.

## Check a fresh clone

Use Node.js 22 or newer. The checks have no package dependencies.

```bash
git clone https://github.com/SEPANU1717/sstack.git
cd sstack
node scripts/check.mjs
node --test
```

To try the checkout locally, run `claude --plugin-dir .` from the clone.
To work in another project, install the plugin above and open that project.

## Get started

1. In your project, run `/sstack:kit-init` in Claude Code or `$kit-init` in Codex once. It writes a short `AGENTS.md`, a `CLAUDE.md` that
   imports it, and `.agents/project.md` with commands it has tried.
2. Begin every real task with `/sstack:start` and say what you want.

```text
/sstack:start the orders csv export drops its last row since yesterday.
reproduce it first, then fix it. done means all 60 fixture rows export.
```

That is all you need to remember. `start` opens the other skills when a step needs them. In Codex,
write `$start` in place of `/sstack:start`. With npx in Claude Code, write `/start`.

New here? The [guide](docs/guide/README.md) walks through a first feature.

## How it works

```mermaid
flowchart TD
    A["You: goal, done, proof"] --> B["start"]
    B --> C{"What kind of work?"}
    C -->|Question| Q["Read-only lookup, explain-code or teach"]
    C -->|Small fix| T["Edit and check"]
    C -->|Bug| D["debug: find the cause"]
    C -->|Feature| S["sdd-specify: decide"]
    C -->|Refactor| R["refactor: pin behavior first"]
    S --> OK1{{"You approve the spec"}}
    OK1 --> P["sdd-plan"]
    P --> OK2{{"You approve the plan"}}
    OK2 --> I["Build, test first"]
    D --> I
    R --> V
    I --> V["drive-app: prove it in the real app"]
    V --> W["Fresh review"]
    W -->|Problems| I
    W -->|Pass| OK3{{"You ask for the commit or PR"}}
    OK3 --> H["sdd-ship, open-pr"]
    H --> L["reflect: keep the lesson"]
```

Four layers, each loaded only when needed:

| Layer | Where | When an agent reads it |
| --- | --- | --- |
| Rules | Your project's `AGENTS.md` | Every session, so it stays short |
| Router | `start` and its flows | At the beginning of a task |
| Skills | `skills/<name>/SKILL.md` | When a workflow step needs it |
| Principles | `skills/principles/references/` | When a decision calls for one |

At the start of a session, an agent sees only the name and description of each skill that may start
on its own. It reads a full `SKILL.md` when it uses that skill. Skills marked "when called" wait for
you or for a flow.

### What it writes in your project

```text
AGENTS.md                          rules every agent reads
CLAUDE.md                          imports AGENTS.md
.agents/
  project.md                       stack, commands, boundaries
  decisions/                       choices that outlive a feature
  skills/verify-<app>/             how to drive your app, made for this project
  features/20260925-csv-export/
    spec.md                        what and why, approved by you
    plan-1-server.md               how, approved by you
    impl-1-server.md               what was done, with real results
    review-1-server.md             the verdict of a fresh reviewer
```

The files are the memory. Close the chat, open another tool, say "continue", and the next agent
picks up from there. The skills themselves stay in the plugin and are not copied into your project.

## What to type

| You want | Type |
| --- | --- |
| A new feature | `/sstack:start customers can save a design and open it later` |
| A bug fixed | `/sstack:start two emails arrive after a retry. reproduce it first` |
| To understand something | `/sstack:explain-code how do we cancel an order?` |
| A cleaner file | `/sstack:refactor split orders.ts, zero behavior change` |
| A design choice settled | `/sstack:prototype two layouts for the filter bar` |
| A better UI | `/sstack:ui-quality review the checkout page` |
| Proof of a claim | `/sstack:verify-this the new query is faster` |
| A risky diff checked | `/sstack:blast-radius what could this break?` |
| A pull request | `/sstack:open-pr` |
| Green CI | `/sstack:fix-ci` |
| To continue tomorrow | `/sstack:sdd-status continue` |
| The same mistake to stop | `/sstack:correct` |
| A lesson kept | `/sstack:reflect that took too long, keep what we learned` |

More in the [recipes](docs/guide/07-recipes.md).

## Skills

| Stage | Skills |
| --- | --- |
| Start | `start`, `kit-init`, `repo-ready` |
| Requirements | `sdd-specify` |
| Understand | `explain-code`, `teach` |
| Design and plan | `sdd-plan`, `architect`, `prototype`, `arena` |
| Build | `sdd-implement`, `test-driven-development`, `debug`, `refactor`, `deslop`, `principles` |
| Stack | `typescript-best-practices`, `react-best-practices`, `rust-best-practices`, `tauri-best-practices`, `tailwind-tokens` |
| User interface | `ui-quality`, `visual-check` |
| Test and prove | `create-verification-skill`, `drive-app`, `verify-this`, `performance` |
| Review and security | `sdd-review`, `quality-review`, `security`, `blast-radius`, `cross-review` |
| Commits and pull requests | `sdd-ship`, `open-pr`, `pr-feedback`, `fix-ci`, `fix-merge-conflicts` |
| Release and operate | `ci-setup`, `release`, `db-migrations`, `observability` |
| Track and learn | `sdd-status`, `reflect`, `correct`, `decision-log`, `work-summary`, `clear-writing`, `write-skill` |

[What each one does](docs/skills.md).

## Principles

One [index](skills/principles/SKILL.md) links to 25 documents. Name one directly with
`/sstack:principles make operations idempotent` or include it in your goal.

```text
subtract before you add. delete the old adapters first, then design what is left.
```

```text
prove it works. run the real import and show me the stored rows.
```

The agent must say which decision a principle changed.
[All principles](skills/principles/SKILL.md).

## Agents

One agent works in your session. It can use multiple skills and run independent
tool calls in parallel. Only your explicit request for this task authorizes extra
agents. Helpers cannot delegate. Asking for a review, unattended work or `arena`
does not grant permission.

For independent review, open a new session yourself and paste the builder's
handoff. Use `/sstack:sdd-review <plan path>` in Claude Code or `$sdd-review <plan path>`
in Codex. The plan stays in review until that session records a verdict.

Version 0.3.0 replaces the two plugin agents with [review](skills/sdd-review/references/reviewer.md)
and [verification](skills/drive-app/references/verifier.md) checklists. These are workflow
instructions. They do not disable tools in your host. See [upgrading an existing project](docs/guide/01-setup.md).

## What it will not do

- Commit, push, deploy, merge or change a shared database without your request.
- Start even one helper on its own.
- Change its own skills. `reflect` and `correct` propose, you decide.
- Replace your CI, your tests or a human reviewer.

## Documentation

| Read | For |
| --- | --- |
| [Guide](docs/guide/README.md) | Learning the workflow, in order |
| [Claude Code](docs/harness/claude-code.md), [Codex](docs/harness/codex.md) | Install, update, limits and differences |
| [Skill list](docs/skills.md) | Every skill |
| [AGENTS.md](AGENTS.md), [CONTRIBUTING.md](CONTRIBUTING.md) | Changing this kit |

## Credits

The architecture, the principles and several skills are adapted from
[pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan (poteto), and from other
plugins in [cursor/plugins](https://github.com/cursor/plugins). sstack is independent and not
endorsed by them. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

[MIT license](LICENSE)
