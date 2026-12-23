import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { SCENE_FRAMES } from "../src/data/scene-frames.mjs";
import { WORDS } from "../src/scripts/scenes/name-outlines.js";
import { verifyScentSync } from "../tools/check_scent_sync.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const real = {
  scents: JSON.parse(fs.readFileSync(path.join(repoRoot, "src", "data", "scents.json"), "utf8")),
  scenesSource: fs.readFileSync(path.join(repoRoot, "src", "scripts", "scenes.js"), "utf8"),
  sceneFrames: SCENE_FRAMES,
  nameOutlines: WORDS,
  quizSource: fs.readFileSync(path.join(repoRoot, "src", "pages", "find-your-scent", "index.astro"), "utf8"),
  tapFlashSource: fs.readFileSync(path.join(repoRoot, "tests", "parity", "tap-flash.mjs"), "utf8"),
};

test("verifyScentSync passes on the real repo files", () => {
  const result = verifyScentSync(real);
  assert.equal(result.count, 7);
  assert.equal(result.slugs.length, 7);
});

test("verifyScentSync fails naming the slug when SCENE drops a scent", () => {
  const drifted = {
    ...real,
    scenesSource: real.scenesSource.replace('  "ruby-oba":{', '  "removed-oba":{'),
  };
  assert.throws(() => verifyScentSync(drifted), /scenes\.js SCENE.*ruby-oba/);
});

test("verifyScentSync fails naming the slug when SCENE_FRAMES drops a scent", () => {
  const { "sabo-silk": _dropped, ...sceneFrames } = SCENE_FRAMES;
  assert.throws(() => verifyScentSync({ ...real, sceneFrames }), /SCENE_FRAMES.*sabo-silk/);
});

test("verifyScentSync fails when a frame's name size differs from the outline scenes.js draws", () => {
  const change = (slug, part) => ({ ...real, sceneFrames: { ...SCENE_FRAMES, [slug]: { ...SCENE_FRAMES[slug], ...part } } });
  assert.throws(() => verifyScentSync(change("oud-panga", { nameBox: [5000, 717] })), /oud-panga nameBox/);
  assert.throws(() => verifyScentSync(change("timbila-truffle-royale", { nameBoxTall: undefined })), /timbila-truffle-royale nameBoxTall/);
});

test("verifyScentSync fails naming the code when quiz STATEMENTS drops a scent", () => {
  const drifted = {
    ...real,
    quizSource: real.quizSource.replace(/^\s*OP:\[.*\r?\n/m, ""),
  };
  assert.throws(() => verifyScentSync(drifted), /STATEMENTS.*OP/);
});

test("verifyScentSync fails when tap-flash WHEEL drops or reorders a slug", () => {
  const dropped = {
    ...real,
    tapFlashSource: real.tapFlashSource.replace(', "sabo-silk"', ""),
  };
  assert.throws(() => verifyScentSync(dropped), /WHEEL/);

  const reordered = {
    ...real,
    tapFlashSource: real.tapFlashSource.replace(
      '"tamu-orchard", "velvet-zawadi"',
      '"velvet-zawadi", "tamu-orchard"'
    ),
  };
  assert.throws(() => verifyScentSync(reordered), /WHEEL/);
});
