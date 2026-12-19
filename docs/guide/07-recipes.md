# Recipes and pitfalls

## Requests to copy

```text
/sstack:start read this report. restate the problem in plain words first. do not change code yet.
```

```text
/sstack:sdd-specify only the owner can refund an order. grill me on the edge cases.
```

```text
/sstack:sdd-implement .agents/features/20260925-fabric/plan-1-catalog.md
```

```text
/sstack:sdd-review .agents/features/20260925-fabric/plan-1-catalog.md
```

```text
/sstack:cross-review in this fresh session, try to break this branch. only findings you can prove by running them.
```

```text
/sstack:performance the product list takes two seconds with 5,000 items. get it under 300 ms.
```

```text
/sstack:db-migrations rename customer.phone to customer.mobile without downtime
```

```text
/sstack:pr-feedback show me every open comment and what you would do. change nothing yet.
```

```text
/sstack:work-summary this week
```

Watch a pull request in Claude Code. `/loop` is built in and asks again on a timer:

```text
/loop 10m /sstack:fix-ci check my open pull request. ask me before any push.
```

## Pitfalls

| Pitfall | Better |
| --- | --- |
| "Make it better" | Name a check that can fail |
| Listing the skills to use | Say the goal. `start` picks them |
| One endless session | One session per step. The files carry the state |
| Same session builds and reviews | A fresh session or another tool reviews |
| More agents to go faster | One agent with a good check |
| Approving a spec unread | Two minutes there save a rewrite |
| A long `AGENTS.md` | Short rules. Details go into skills and checks |
| Skipping the verify skill | Make it once per app. It is used every day |

## Keeping cost down

- Small edits need no flow.
- Start a new session for each task.
- `arena` compares two options in sequence. It implies no permission to spawn helpers.
- Use a strong model to specify, plan and review. A cheaper one can often build a clear plan.
