# One agent per session

Never spawn agents unless the user explicitly requests it for this task.
This includes workers, swarms, other models and background agent processes.
A request to review, verify, work unattended or use a skill grants no such
permission. Use as many skills as needed. Independent tool calls may run in
parallel inside the same session.

## Reviews

Verify the work yourself. For independent review, give the user the plan path,
diff range, evidence and a prompt for a new session they open. Keep the review
pending until the verdict exists. Repeat this handoff after fixes.

## Explicit requests only

Stay within the requested count and scope. Never delegate recursively. Give
each helper a bounded task, evidence to return and instructions to work alone.
Use separate worktrees for writers. No commits, pushes, deployments or messages
by helpers. Verify returned claims yourself. Stop when the requested work ends.
Never infer permission for another round or a different task.
