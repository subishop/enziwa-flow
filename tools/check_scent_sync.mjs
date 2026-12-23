/**
 * Build-time guard asserting that every scent in `src/data/scents.json` stays
 * in sync across the hand-maintained tables in `src/scripts/scenes.js`
 * (`SCENE`), `src/data/scene-frames.mjs` (`SCENE_FRAMES`), `src/pages/find-your-scent/index.astro`
 * (`STATEMENTS`), and `tests/parity/tap-flash.mjs` (`WHEEL`), and that each frame's
 * name size matches the name outline in `src/scripts/scenes/name-outlines.js`.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { SCENE_FRAMES } from "../src/data/scene-frames.mjs";
import { WORDS } from "../src/scripts/scenes/name-outlines.js";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function extractBlock(source, startRe, endRe, label) {
  const startMatch = startRe.exec(source);
  if (!startMatch) throw new Error(`Could not find start of ${label}`);
  const rest = source.slice(startMatch.index + startMatch[0].length);
  const endMatch = endRe.exec(rest);
  if (!endMatch) throw new Error(`Could not find end of ${label}`);
  return rest.slice(0, endMatch.index);
}

function assertSameSet(actual, expected, label) {
  const actualSet = new Set(actual);
  const expectedSet = new Set(expected);
  const missing = expected.filter((x) => !actualSet.has(x));
  const extra = actual.filter((x) => !expectedSet.has(x));
  if (missing.length || extra.length) {
    const parts = [];
    if (missing.length) parts.push(`missing [${missing.join(", ")}]`);
    if (extra.length) parts.push(`extra [${extra.join(", ")}]`);
    throw new Error(`Scent sync drift in ${label}: ${parts.join("; ")}`);
  }
}

export function verifyScentSync({ scents, scenesSource, sceneFrames, nameOutlines, quizSource, tapFlashSource }) {
  const entries = Object.entries(scents).sort((a, b) => a[1].n - b[1].n);
  const expectedCodes = entries.map(([code]) => code);
  const expectedSlugs = entries.map(([, s]) => s.slug);

  const sceneBlock = extractBlock(scenesSource, /var\s+SCENE\s*=\s*\{/, /\r?\n\};/, "scenes.js SCENE");
  const sceneSlugs = [...sceneBlock.matchAll(/^\s{2}"([a-z0-9-]+)"\s*:/gm)].map((m) => m[1]);
  assertSameSet(sceneSlugs, expectedSlugs, "src/scripts/scenes.js SCENE");

  assertSameSet(Object.keys(sceneFrames), expectedSlugs, "src/data/scene-frames.mjs SCENE_FRAMES");
  const words = new Map(Object.entries(nameOutlines).map(([name, o]) => [name, `${o.w},${o.h}`]));
  for (const [, s] of entries) {
    const name = s.name.toUpperCase();
    const { nameBox, nameBoxTall } = sceneFrames[s.slug];
    // scenes.js wordOf(): "NAME 1" is the one line outline for computers, "NAME 2" the two line one for phones
    const pairs = [["nameBox", nameBox, words.get(`${name} 1`) ?? words.get(name)]];
    if (nameBoxTall || words.has(`${name} 2`)) pairs.push(["nameBoxTall", nameBoxTall, words.get(`${name} 2`)]);
    for (const [field, box, outline] of pairs) {
      if (String(box) !== outline) {
        throw new Error(`Scent sync drift: ${s.slug} ${field} is [${box}] in scene-frames.mjs but its outline in name-outlines.js is [${outline}]`);
      }
    }
  }

  const statementsBlock = extractBlock(quizSource, /const\s+STATEMENTS\s*=\s*\{/, /\r?\n\};/, "quiz STATEMENTS");
  const statementCodes = [...statementsBlock.matchAll(/^\s*([A-Z]{2})\s*:/gm)].map((m) => m[1]);
  assertSameSet(statementCodes, expectedCodes, "src/pages/find-your-scent/index.astro STATEMENTS");

  const wheelMatch = /const\s+WHEEL\s*=\s*\[([\s\S]*?)\]\s*;/.exec(tapFlashSource);
  if (!wheelMatch) throw new Error("Could not find const WHEEL in tests/parity/tap-flash.mjs");
  const wheelSlugs = [...wheelMatch[1].matchAll(/["']([a-z0-9-]+)["']/g)].map((m) => m[1]);
  if (wheelSlugs.length !== expectedSlugs.length || wheelSlugs.some((slug, i) => slug !== expectedSlugs[i])) {
    throw new Error(
      `Scent sync drift in tests/parity/tap-flash.mjs WHEEL: expected [${expectedSlugs.join(", ")}], got [${wheelSlugs.join(", ")}]`
    );
  }

  return { count: expectedSlugs.length, slugs: expectedSlugs };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const scents = JSON.parse(fs.readFileSync(path.join(repoRoot, "src", "data", "scents.json"), "utf8"));
  const scenesSource = fs.readFileSync(path.join(repoRoot, "src", "scripts", "scenes.js"), "utf8");
  const quizSource = fs.readFileSync(path.join(repoRoot, "src", "pages", "find-your-scent", "index.astro"), "utf8");
  const tapFlashSource = fs.readFileSync(path.join(repoRoot, "tests", "parity", "tap-flash.mjs"), "utf8");
  const { count } = verifyScentSync({ scents, scenesSource, sceneFrames: SCENE_FRAMES, nameOutlines: WORDS, quizSource, tapFlashSource });
  console.log(`Scent sync OK: ${count} scents match across scenes.js, scene-frames.mjs, quiz STATEMENTS and tap-flash.mjs`);
}
