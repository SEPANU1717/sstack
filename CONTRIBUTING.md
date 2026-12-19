# Contributing

Issues and pull requests are welcome, above all reports of a real task where a skill helped or got in the way.

1. Read [AGENTS.md](AGENTS.md). Its rules apply to people too.
2. Try your copy: `claude --plugin-dir .`
3. Make one logical change. For a new skill, start from `skills/write-skill/`.
4. Run the checks:

   ```bash
   node scripts/check.mjs --write
   node --test
   claude plugin validate .
   ```

5. In the pull request, describe a real task you ran with the change and what was different.

A new skill needs two real cases where it was missing. Extending an existing skill is usually better.

## Releasing

Raise the version in `.claude-plugin/plugin.json`, add it to `CHANGELOG.md`, and tag the commit. Installed plugins
compare that version, so a change without a new version does not reach people who already installed it.
