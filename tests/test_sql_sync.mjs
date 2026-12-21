import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { listMigrations, verifySqlSync, verifyWranglerMigrationsConfig } from "../tools/check_sql_sync.mjs";
import { d1, d1Migrate } from "./parity/servers.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const realSiteTs = fs.readFileSync(path.join(repoRoot, "src", "data", "site.ts"), "utf8");
const realWranglerToml = fs.readFileSync(path.join(repoRoot, "tools", "priority-list-wrangler.toml"), "utf8");
const realMigrationsDir = path.join(repoRoot, "migrations");

function withTempDir(prefix, fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  try {
    return fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test("listMigrations loads migrations/ cleanly and rejects invalid names, duplicates, or missing 0001", () => {
  const real = listMigrations(realMigrationsDir);
  assert.equal(real.length, 1);
  assert.equal(real[0].name, "0001_initial.sql");
  assert.equal(real[0].number, 1);

  withTempDir("enz-mig-badname-", (dir) => {
    fs.writeFileSync(path.join(dir, "0001_initial.sql"), "-- init\n");
    fs.writeFileSync(path.join(dir, "extra.sql"), "-- stray\n");
    assert.throws(() => listMigrations(dir), /Invalid migration filename.*extra\.sql/);
  });

  withTempDir("enz-mig-dup-", (dir) => {
    fs.writeFileSync(path.join(dir, "0001_initial.sql"), "-- init\n");
    fs.writeFileSync(path.join(dir, "0001_again.sql"), "-- dup\n");
    assert.throws(() => listMigrations(dir), /Duplicate migration number 0001/);
  });

  withTempDir("enz-mig-no1-", (dir) => {
    fs.writeFileSync(path.join(dir, "0002_later.sql"), "-- later\n");
    assert.throws(() => listMigrations(dir), /must start at 0001/);
  });
});

test("verifySqlSync passes on the real repo files", () => {
  const migrations = listMigrations(realMigrationsDir);
  const result = verifySqlSync(realSiteTs, migrations, realWranglerToml);
  assert.deepEqual(result, {
    friendOff: 5000,
    mostOff: 20000,
    migrationCount: 1,
    viewSource: "0001_initial.sql",
  });
});

test("verifySqlSync fails when FRIEND_OFF or MOST_OFF drifts", () => {
  const migrations = listMigrations(realMigrationsDir);
  const friendDrifted = realSiteTs.replace("export const FRIEND_OFF = 5000;", "export const FRIEND_OFF = 6000;");
  assert.throws(() => verifySqlSync(friendDrifted, migrations, realWranglerToml), /FRIEND_OFF/);

  const mostDrifted = realSiteTs.replace("export const MOST_OFF = 20000;", "export const MOST_OFF = 25000;");
  assert.throws(() => verifySqlSync(mostDrifted, migrations, realWranglerToml), /MOST_OFF/);
});

test("verifySqlSync tracks the latest money_off view across multiple migrations", () => {
  const base = listMigrations(realMigrationsDir);
  const update = {
    number: 2,
    name: "0002_update_money_off.sql",
    sql: `
      DROP VIEW IF EXISTS money_off;
      CREATE VIEW money_off AS
      SELECT *, earned - used AS left_over, MAX(0, MIN(30000, earned - used)) AS off_next_bottle FROM (
        SELECT p.id,
          (SELECT COUNT(*) FROM people f WHERE f.invited_by = p.code AND f.not_counted = 0) * 10000 AS earned,
          (SELECT COALESCE(SUM(amount), 0) FROM uses u WHERE u.person_id = p.id) AS used
        FROM people p
      );
    `,
  };
  const updatedSite = realSiteTs
    .replace("export const FRIEND_OFF = 5000;", "export const FRIEND_OFF = 10000;")
    .replace("export const MOST_OFF = 20000;", "export const MOST_OFF = 30000;");

  const ok = verifySqlSync(updatedSite, [...base, update], realWranglerToml);
  assert.deepEqual(ok, {
    friendOff: 10000,
    mostOff: 30000,
    migrationCount: 2,
    viewSource: "0002_update_money_off.sql",
  });

  assert.throws(() => verifySqlSync(realSiteTs, [...base, update], realWranglerToml), /0002_update_money_off\.sql/);

  const droppedOnly = {
    number: 2,
    name: "0002_drop_money_off.sql",
    sql: "DROP VIEW IF EXISTS money_off;\n",
  };
  assert.throws(() => verifySqlSync(realSiteTs, [...base, droppedOnly], realWranglerToml), /active CREATE VIEW money_off/);
});

test("verifyWranglerMigrationsConfig requires migrations_dir = \"../migrations\"", () => {
  assert.doesNotThrow(() => verifyWranglerMigrationsConfig(realWranglerToml));
  assert.throws(
    () => verifyWranglerMigrationsConfig(realWranglerToml.replace('migrations_dir = "../migrations"', "")),
    /migrations_dir/
  );
  assert.throws(
    () =>
      verifyWranglerMigrationsConfig(
        realWranglerToml.replace('migrations_dir = "../migrations"', 'migrations_dir = "./migrations"')
      ),
    /migrations_dir/
  );
});

test("local Wrangler applies migrations cleanly, stays idempotent, and creates all schema objects", () => {
  withTempDir("enz-d1-fresh-", (persistDir) => {
    d1Migrate(repoRoot, repoRoot, persistDir);
    const secondRun = d1Migrate(repoRoot, repoRoot, persistDir);
    assert.match(secondRun, /No migrations to apply/i);

    const objs = d1(
      repoRoot,
      repoRoot,
      persistDir,
      "SELECT type, name FROM sqlite_master WHERE type IN ('table','index','view') AND name NOT LIKE 'sqlite_%' ORDER BY type, name"
    );
    const tables = objs.filter((r) => r.type === "table").map((r) => r.name);
    const indexes = objs.filter((r) => r.type === "index").map((r) => r.name);
    const views = objs.filter((r) => r.type === "view").map((r) => r.name);

    for (const t of ["people", "uses", "desk_people", "desk_keys", "settings", "d1_migrations"]) {
      assert.ok(tables.includes(t), `missing table ${t} (got: ${tables.join(", ")})`);
    }
    assert.deepEqual(indexes, ["people_invited_by", "uses_person"]);
    assert.deepEqual(views, ["friends", "money_off"]);

    const applied = d1(repoRoot, repoRoot, persistDir, "SELECT name FROM d1_migrations ORDER BY id");
    assert.deepEqual(applied.map((r) => r.name), ["0001_initial.sql"]);
  });
});

test("applying baseline migration to a pre-existing DB records d1_migrations and preserves rows", () => {
  withTempDir("enz-d1-existing-", (persistDir) => {
    d1(repoRoot, repoRoot, persistDir, path.join("migrations", "0001_initial.sql"), { file: true });
    d1(
      repoRoot,
      repoRoot,
      persistDir,
      "INSERT INTO people (name, phone, email, email_key, code, token, created_at) VALUES ('Existing', '+256772111222', 'existing@example.com', 'existing@example.com', 'EX01', 'tok01', '2026-12-20T00:00:00Z')"
    );

    d1Migrate(repoRoot, repoRoot, persistDir);

    const applied = d1(repoRoot, repoRoot, persistDir, "SELECT name FROM d1_migrations ORDER BY id");
    assert.deepEqual(applied.map((r) => r.name), ["0001_initial.sql"]);

    const rows = d1(repoRoot, repoRoot, persistDir, "SELECT name, phone, code FROM people WHERE code='EX01'");
    assert.deepEqual(rows, [{ name: "Existing", phone: "+256772111222", code: "EX01" }]);
  });
});
