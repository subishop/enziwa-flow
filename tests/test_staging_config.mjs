/** Staging must run what production runs, and must never be able to reach production's address, database or customers. */
import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { unstable_readConfig as readConfig } from "wrangler";

const tools = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "tools");
const live = readConfig({ config: path.join(tools, "priority-list-wrangler.toml") });
const staging = readConfig({ config: path.join(tools, "staging-wrangler.toml") });

test("staging runs the same code, files and rules as live", () => {
  for (const key of ["main", "compatibility_date", "compatibility_flags", "assets"]) assert.deepEqual(staging[key], live[key], key);
  const bindings = (c) => [...c.d1_databases.map((d) => [d.binding, d.migrations_dir]), ...c.ratelimits.map((r) => [r.name, r.simple])];
  assert.deepEqual(bindings(staging), bindings(live));
});

test("staging cannot reach live's address, database or rate limit, and runs no timer", () => {
  assert.equal(live.name, "enziwa");
  assert.equal(staging.name, "enziwa-staging");
  assert.ok(staging.account_id, "account_id must be set, so staging cannot land in another account");
  assert.ok(!staging.routes?.length && !staging.route, "staging must have no routes");
  assert.ok(!staging.triggers.crons?.length, "staging must have no timer");
  for (const db of staging.d1_databases) for (const real of live.d1_databases) {
    assert.notEqual(db.database_id, real.database_id);
    assert.notEqual(db.database_name, real.database_name);
  }
  assert.notEqual(staging.ratelimits[0].namespace_id, live.ratelimits[0].namespace_id);
});

test("no message key is written into staging", () => {
  for (const key of ["RESEND_KEY", "RESEND_URL", "YCLOUD_KEY", "YCLOUD_WEBHOOK_SECRET"]) assert.ok(!(key in staging.vars), key);
});
