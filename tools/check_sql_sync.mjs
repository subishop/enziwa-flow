/**
 * Build-time guard asserting that the D1 `money_off` SQL view in
 * `tools/priority-list-table.sql` matches `FRIEND_OFF` and `MOST_OFF` in
 * `src/data/site.ts`. Fails with exit code 1 if either constant drifts.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteTsPath = path.join(repoRoot, "src", "data", "site.ts");
const sqlPath = path.join(repoRoot, "tools", "priority-list-table.sql");

function readNumberConstant(source, name) {
  const match = source.match(new RegExp(`export\\s+const\\s+${name}\\s*=\\s*(\\d+)\\s*;`));
  if (!match) {
    throw new Error(`Could not find numeric constant ${name} in ${siteTsPath}`);
  }
  return Number(match[1]);
}

export function verifySqlSync(siteSource, sqlSource) {
  const friendOff = readNumberConstant(siteSource, "FRIEND_OFF");
  const mostOff = readNumberConstant(siteSource, "MOST_OFF");

  const viewMatch = sqlSource.match(/CREATE\s+VIEW\s+IF\s+NOT\s+EXISTS\s+money_off\s+AS([\s\S]+?);/i);
  if (!viewMatch) {
    throw new Error("Could not find CREATE VIEW money_off in priority-list-table.sql");
  }
  const viewBody = viewMatch[1];
  const minMatch = viewBody.match(/MIN\(\s*(\d+)\s*,\s*earned\s*-\s*used\s*\)/i);
  const multMatch = viewBody.match(/\*\s*(\d+)\s+AS\s+earned/i);

  if (!minMatch || !multMatch) {
    throw new Error("Could not parse MIN(...) or * ... AS earned from money_off view");
  }

  const sqlMostOff = Number(minMatch[1]);
  const sqlFriendOff = Number(multMatch[1]);

  if (sqlFriendOff !== friendOff) {
    throw new Error(
      `D1 money_off view drift: SQL has FRIEND_OFF=${sqlFriendOff}, site.ts has FRIEND_OFF=${friendOff}`
    );
  }
  if (sqlMostOff !== mostOff) {
    throw new Error(
      `D1 money_off view drift: SQL has MOST_OFF=${sqlMostOff}, site.ts has MOST_OFF=${mostOff}`
    );
  }
  return { friendOff, mostOff };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const siteSource = fs.readFileSync(siteTsPath, "utf8");
  const sqlSource = fs.readFileSync(sqlPath, "utf8");
  const { friendOff, mostOff } = verifySqlSync(siteSource, sqlSource);
  console.log(`SQL sync OK: money_off matches site.ts (FRIEND_OFF=${friendOff}, MOST_OFF=${mostOff})`);
}
