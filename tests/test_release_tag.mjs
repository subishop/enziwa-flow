import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import {
  findReleaseTagOnCommit,
  formatUtcDate,
  nextReleaseTag,
} from "../tools/next_release_tag.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cliPath = path.join(repoRoot, "tools", "next_release_tag.mjs");

test("formatUtcDate pads month and day in UTC", () => {
  assert.equal(formatUtcDate(new Date("2026-01-05T23:30:00Z")), "2026.01.05");
  assert.equal(formatUtcDate(new Date("2026-12-21T00:05:00Z")), "2026.12.21");
});

test("nextReleaseTag handles empty, unrelated, and colliding same-day tags numerically", () => {
  const day = new Date("2026-12-21T12:00:00Z");
  assert.equal(nextReleaseTag([], day), "v2026.12.21");
  assert.equal(nextReleaseTag(["v2026.12.20", "release-test", "v1.0.0"], day), "v2026.12.21");
  assert.equal(nextReleaseTag(["v2026.12.21"], day), "v2026.12.21.2");
  assert.equal(nextReleaseTag(["v2026.12.21", "v2026.12.21.2"], day), "v2026.12.21.3");
  assert.equal(
    nextReleaseTag(["v2026.12.21", "v2026.12.21.2", "v2026.12.21.9", "v2026.12.21.10"], day),
    "v2026.12.21.11"
  );
});

test("findReleaseTagOnCommit returns dated release tags and ignores other tags", () => {
  assert.equal(findReleaseTagOnCommit([]), null);
  assert.equal(findReleaseTagOnCommit(["draft-1", "backup-2026"]), null);
  assert.equal(findReleaseTagOnCommit(["notes", "v2026.12.21"]), "v2026.12.21");
  assert.equal(findReleaseTagOnCommit(["v2026.12.21.3"]), "v2026.12.21.3");
});

test("CLI --github-output emits valid tag and already_tagged outputs", () => {
  const out = execFileSync(process.execPath, [cliPath, "--github-output"], {
    cwd: repoRoot,
    encoding: "utf8",
  }).trim();
  assert.match(out, /^tag=v\d{4}\.\d{2}\.\d{2}(?:\.\d+)?\r?\nalready_tagged=(?:true|false)$/);
});
