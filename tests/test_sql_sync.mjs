import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { verifySqlSync } from "../tools/check_sql_sync.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const realSiteTs = fs.readFileSync(path.join(repoRoot, "src", "data", "site.ts"), "utf8");
const realSql = fs.readFileSync(path.join(repoRoot, "tools", "priority-list-table.sql"), "utf8");

test("verifySqlSync passes when money_off view matches site.ts", () => {
  const result = verifySqlSync(realSiteTs, realSql);
  assert.deepEqual(result, { friendOff: 5000, mostOff: 20000 });
});

test("verifySqlSync fails when FRIEND_OFF drifts", () => {
  const drifted = realSiteTs.replace("export const FRIEND_OFF = 5000;", "export const FRIEND_OFF = 6000;");
  assert.throws(() => verifySqlSync(drifted, realSql), /FRIEND_OFF/);
});

test("verifySqlSync fails when MOST_OFF drifts", () => {
  const drifted = realSiteTs.replace("export const MOST_OFF = 20000;", "export const MOST_OFF = 25000;");
  assert.throws(() => verifySqlSync(drifted, realSql), /MOST_OFF/);
});
