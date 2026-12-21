/**
 * Build-time guard asserting that `migrations/` holds valid numbered D1 SQL
 * migrations, `tools/priority-list-wrangler.toml` points `migrations_dir` at
 * `../migrations`, and the effective `money_off` SQL view matches `FRIEND_OFF`
 * and `MOST_OFF` in `src/data/site.ts`. Fails with exit code 1 on any drift.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteTsPath = path.join(repoRoot, "src", "data", "site.ts");
const wranglerTomlPath = path.join(repoRoot, "tools", "priority-list-wrangler.toml");
const migrationsDirPath = path.join(repoRoot, "migrations");

const MIGRATION_FILE_RE = /^(\d{4})_[a-z0-9][a-z0-9_-]*\.sql$/;
const VIEW_STMT_RE =
  /(?:DROP\s+VIEW\s+(?:IF\s+EXISTS\s+)?money_off\s*;|CREATE\s+VIEW\s+(?:IF\s+NOT\s+EXISTS\s+)?money_off\s+AS([\s\S]+?);)/gi;

function readNumberConstant(source, name) {
  const match = source.match(new RegExp(`export\\s+const\\s+${name}\\s*=\\s*(\\d+)\\s*;`));
  if (!match) {
    throw new Error(`Could not find numeric constant ${name} in ${siteTsPath}`);
  }
  return Number(match[1]);
}

function stripSqlComments(sql) {
  return sql.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/--[^\n]*/g, "");
}

export function listMigrations(migrationsDir = migrationsDirPath) {
  if (!fs.existsSync(migrationsDir)) {
    throw new Error(`Migrations directory not found: ${migrationsDir}`);
  }
  const sqlFiles = fs
    .readdirSync(migrationsDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".sql"))
    .map((entry) => entry.name);

  if (sqlFiles.length === 0) {
    throw new Error(`No .sql migrations found in ${migrationsDir}`);
  }

  const seenNumbers = new Set();
  const parsed = [];
  for (const name of sqlFiles) {
    const match = MIGRATION_FILE_RE.exec(name);
    if (!match) {
      throw new Error(`Invalid migration filename "${name}": expected NNNN_description.sql`);
    }
    const number = Number.parseInt(match[1], 10);
    if (seenNumbers.has(number)) {
      throw new Error(`Duplicate migration number ${match[1]} in ${migrationsDir}`);
    }
    seenNumbers.add(number);
    const filePath = path.join(migrationsDir, name);
    parsed.push({
      number,
      name,
      filePath,
      sql: fs.readFileSync(filePath, "utf8"),
    });
  }

  parsed.sort((a, b) => a.number - b.number);
  if (parsed[0].number !== 1) {
    throw new Error(`First migration must start at 0001, found "${parsed[0].name}"`);
  }
  return parsed;
}

export function verifyWranglerMigrationsConfig(wranglerToml) {
  if (!/^\s*migrations_dir\s*=\s*"\.\.\/migrations"\s*(?:#.*)?$/m.test(wranglerToml)) {
    throw new Error('tools/priority-list-wrangler.toml must set migrations_dir = "../migrations"');
  }
}

export function verifySqlSync(siteSource, migrationsOrSql, wranglerToml) {
  if (wranglerToml !== undefined) {
    verifyWranglerMigrationsConfig(wranglerToml);
  }

  const friendOff = readNumberConstant(siteSource, "FRIEND_OFF");
  const mostOff = readNumberConstant(siteSource, "MOST_OFF");

  const migrations =
    typeof migrationsOrSql === "string"
      ? [{ name: "inline.sql", sql: migrationsOrSql }]
      : migrationsOrSql;

  if (!Array.isArray(migrations) || migrations.length === 0) {
    throw new Error("No migrations provided to verifySqlSync");
  }

  let activeView = null;
  for (const migration of migrations) {
    const cleanSql = stripSqlComments(migration.sql);
    VIEW_STMT_RE.lastIndex = 0;
    let match;
    while ((match = VIEW_STMT_RE.exec(cleanSql)) !== null) {
      if (match[1] !== undefined) {
        activeView = { name: migration.name, body: match[1] };
      } else {
        activeView = null;
      }
    }
  }

  if (!activeView) {
    throw new Error("Could not find active CREATE VIEW money_off in migrations");
  }

  const minMatch = activeView.body.match(/MIN\(\s*(\d+)\s*,\s*earned\s*-\s*used\s*\)/i);
  const multMatch = activeView.body.match(/\*\s*(\d+)\s+AS\s+earned/i);

  if (!minMatch || !multMatch) {
    throw new Error(`Could not parse MIN(...) or * ... AS earned from money_off view in ${activeView.name}`);
  }

  const sqlMostOff = Number(minMatch[1]);
  const sqlFriendOff = Number(multMatch[1]);

  if (sqlFriendOff !== friendOff) {
    throw new Error(
      `D1 money_off view drift (${activeView.name}): SQL has FRIEND_OFF=${sqlFriendOff}, site.ts has FRIEND_OFF=${friendOff}`
    );
  }
  if (sqlMostOff !== mostOff) {
    throw new Error(
      `D1 money_off view drift (${activeView.name}): SQL has MOST_OFF=${sqlMostOff}, site.ts has MOST_OFF=${mostOff}`
    );
  }
  return {
    friendOff,
    mostOff,
    migrationCount: migrations.length,
    viewSource: activeView.name,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const siteSource = fs.readFileSync(siteTsPath, "utf8");
  const wranglerToml = fs.readFileSync(wranglerTomlPath, "utf8");
  const migrations = listMigrations(migrationsDirPath);
  const { friendOff, mostOff, migrationCount, viewSource } = verifySqlSync(siteSource, migrations, wranglerToml);
  console.log(
    `SQL sync OK: ${migrationCount} migration(s), money_off in ${viewSource} matches site.ts (FRIEND_OFF=${friendOff}, MOST_OFF=${mostOff})`
  );
}
