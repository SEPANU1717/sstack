import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { check, loadSkills, renderSkillList } from "./check.mjs";

let root;

const put = (path, text) => {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
};

const skill = ({ name = "demo", description = "Does one clear thing. Use when a test needs a small skill.", extra = "", body = "# Demo\n" } = {}) =>
  `---\nname: ${name}\ndescription: ${description}\n${extra}metadata:\n  stage: build\n---\n\n${body}`;

const refreshList = () => put("docs/skills.md", renderSkillList(loadSkills(root)));

const errorsFor = () => {
  refreshList();
  return check(root).errors;
};

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "sstack-"));
  put(".claude-plugin/plugin.json", '{"name":"sstack","version":"1.0.0"}');
  put("CHANGELOG.md", "# Changelog\n\n## 1.0.0\n");
  put("skills/demo/SKILL.md", skill());
});

afterEach(() => rmSync(root, { recursive: true, force: true }));

test("accepts a valid kit", () => {
  assert.deepEqual(errorsFor(), []);
});

test("accepts a principle linked from the index", () => {
  put("skills/principles/SKILL.md", skill({ name: "principles", body: "[Retry](references/retry.md)" }));
  put("skills/principles/references/retry.md", "# Retry");
  assert.deepEqual(errorsFor(), []);
});

test("allows helper scripts and explicit prohibitions", () => {
  put("skills/demo/references/flow.md", "Use the helper script. Do not spawn agents.");
  assert.deepEqual(errorsFor(), []);
});

const cases = [
  ["a registered agent", /agent definition/, () => put("agents/reviewer.md", "# Reviewer")],
  ["a custom agent directory", /agent registration/, () =>
    put(".claude-plugin/plugin.json", '{"version":"1.0.0","agents":"./roles/"}')],
  ["automatic delegation in a flow", /automatic delegation/, () =>
    put("skills/demo/references/flow.md", "Start a fresh helper for a new round.")],
  ["the old project rule", /automatic delegation/, () =>
    put("skills/kit-init/assets/project/AGENTS.md", "Use one agent unless you state a reason for more.")],
  ["a missing router rule", /explicit request/, () =>
    put("skills/start/SKILL.md", skill({ name: "start" }))],
  ["implicit cross-review", /manual invocation/, () =>
    put("skills/cross-review/SKILL.md", skill({ name: "cross-review" }))],
  ["a standalone principle", /use skills\/principles/, () => put("skills/principle-retry/SKILL.md", skill({ name: "principle-retry" }))],
  ["an unlisted principle", /missing from the principles index/, () => {
    put("skills/principles/SKILL.md", skill({ name: "principles" }));
    put("skills/principles/references/retry.md", "# Retry");
  }],
  ["a name that differs from the folder", /does not match the folder/, () => put("skills/demo/SKILL.md", skill({ name: "other" }))],
  ["an unquoted colon in a description", /needs double quotes/, () => put("skills/demo/SKILL.md", skill({ description: "Does a thing: badly. Use when a test needs a broken skill." }))],
  ["a description that is too short", /40 to 1024/, () => put("skills/demo/SKILL.md", skill({ description: "Short." }))],
  ["a manual skill that Codex could start", /must agree/, () => put("skills/demo/SKILL.md", skill({ extra: "disable-model-invocation: true\n" }))],
  ["a Codex-only manual skill", /must agree/, () => put("skills/demo/agents/openai.yaml", "policy:\n  allow_implicit_invocation: false\n")],
  ["a broken link", /broken link/, () => put("skills/demo/SKILL.md", skill({ body: "[x](references/missing.md)\n" }))],
  ["a skill link that leaves skills/", /leaves skills/, () => put("skills/demo/SKILL.md", skill({ body: "[x](../../CHANGELOG.md)\n" }))],
  ["an unknown command", /unknown command/, () => put("README.md", "Run `/sstack:nope`.\n")],
  ["a wrong skill count in the README", /says 9 skills/, () => put("README.md", "It has 9 skills.\n")],
  ["a folder without SKILL.md", /no SKILL.md/, () => put("skills/empty/notes.txt", "x")],
  ["a version that differs from the changelog", /CHANGELOG.md starts at/, () => put("CHANGELOG.md", "# Changelog\n\n## 2.0.0\n")],
  ["invalid JSON", /invalid JSON/, () => put("bad.json", "{")],
];

for (const [title, expected, breakIt] of cases) {
  test(`rejects ${title}`, () => {
    breakIt();
    assert.match(errorsFor().join("\n"), expected);
  });
}

test("rejects an outdated skill list", () => {
  refreshList();
  put("skills/demo/SKILL.md", skill({ description: "Does another clear thing. Use when the list must change." }));
  assert.match(check(root).errors.join("\n"), /docs\/skills.md is out of date/);
});
