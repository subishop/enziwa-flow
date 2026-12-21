/**
 * Computes the next dated GitHub Release tag (vYYYY.MM.DD, or vYYYY.MM.DD.2,
 * vYYYY.MM.DD.3, ... for multiple releases on the same UTC date) and detects
 * whether HEAD already carries a dated release tag.
 */

import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RELEASE_TAG_RE = /^v\d{4}\.\d{2}\.\d{2}(?:\.\d+)?$/;

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function formatUtcDate(date = new Date()) {
  const year = String(date.getUTCFullYear()).padStart(4, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}.${month}.${day}`;
}

export function findReleaseTagOnCommit(commitTags) {
  for (const raw of commitTags) {
    const tag = raw.trim();
    if (RELEASE_TAG_RE.test(tag)) return tag;
  }
  return null;
}

export function nextReleaseTag(existingTags, date = new Date()) {
  const base = `v${formatUtcDate(date)}`;
  const suffixRe = new RegExp(`^${escapeRegExp(base)}\\.(\\d+)$`);
  let maxSeq = 0;

  for (const raw of existingTags) {
    const tag = raw.trim();
    if (tag === base) {
      if (maxSeq < 1) maxSeq = 1;
      continue;
    }
    const match = suffixRe.exec(tag);
    if (match) {
      const seq = Number.parseInt(match[1], 10);
      if (Number.isInteger(seq) && seq >= 2 && seq > maxSeq) {
        maxSeq = seq;
      }
    }
  }

  return maxSeq === 0 ? base : `${base}.${maxSeq + 1}`;
}

function readGitLines(args) {
  const out = execFileSync("git", args, { encoding: "utf8" });
  return out
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const headTags = readGitLines(["tag", "--points-at", "HEAD"]);
  const existing = findReleaseTagOnCommit(headTags);
  const tag = existing ?? nextReleaseTag(readGitLines(["tag", "-l"]));
  const alreadyTagged = existing !== null;

  if (process.argv.includes("--github-output")) {
    console.log(`tag=${tag}`);
    console.log(`already_tagged=${alreadyTagged}`);
  } else {
    console.log(tag);
  }
}
