/** Where every scent's picture and name land, over many screens: the promises public/assets/framing.js makes (TJ's rules, in its comments). */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

import { SCENE_FRAMES } from "../src/data/scene-frames.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const context = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(repoRoot, "public", "assets", "framing.js"), "utf8"), context);
const framing = context.window.ENZ.framing;

const SCREENS = [[360, 640], [390, 844], [412, 915], [768, 1024], [820, 1180], [1024, 768], [1280, 800], [1366, 768], [1440, 900], [1920, 1080], [2560, 1440]];
const EDGE = 0.01; // px, for rounding

function eachPlacement(fn) {
  for (const [slug, scent] of Object.entries(SCENE_FRAMES)) for (const [W, H] of SCREENS) {
    const shape = framing.shape(W, H);
    const [w, h] = (shape === "tall" && scent.nameBoxTall) || scent.nameBox;
    const frame = scent[shape];
    fn({ at: `${slug} ${W}x${H}`, W, H, shape, frame, word: { w, h }, p: framing.place(frame, { w, h }, W, H) });
  }
}

test("the picture covers the whole screen, however far its layers drift", () => {
  eachPlacement(({ at, W, H, frame, p }) => {
    for (const depth of [framing.DEPTH.sky, frame.fgd ?? framing.DEPTH.fg]) for (const u of [0, 0.49, 1]) for (const t of [-0.5, 0, 0.5]) {
      const [dx, dy] = framing.drift(p, W, H, u, depth, framing.PARALLAX, t, t);
      const x = framing.left(p, W) + dx, y = framing.top(p, H) + dy;
      assert.ok(x <= EDGE && y <= EDGE && x + p.w >= W - EDGE && y + p.h >= H - EDGE, `gap at the edge: ${at}`);
    }
  });
});

test("the name is on screen, below the logo and above the resting bottle's cap", () => {
  eachPlacement(({ at, W, H, shape, word, p }) => {
    const top = framing.nameTop(p, W, H), width = framing.nameWidth(p), b = framing.bottle(W, H);
    assert.ok(width <= W, `name wider than the screen: ${at}`);
    assert.ok(top >= framing.nameClear(shape) - EDGE, `name under the logo: ${at}`);
    assert.ok(top + (width * word.h) / word.w <= b.y + framing.BOTTLE.capRest * b.s + EDGE, `name behind the bottle: ${at}`);
  });
});

test("on upright screens the people's heads land 14px under the bottle", () => {
  eachPlacement(({ at, W, H, shape, frame, p }) => {
    if (shape !== "tall" || !frame.head) return;
    const b = framing.bottle(W, H), foot = b.y + framing.BOTTLE.base * b.s;
    assert.ok(Math.abs(framing.top(p, H) + frame.head * p.h - foot - 14) < EDGE, at);
  });
});

test("people near the right edge stay in frame", () => {
  eachPlacement(({ at, W, frame, p }) => {
    if (!frame.keepR) return;
    // the picture slides only as far as its own right edge allows
    assert.ok(framing.left(p, W) + frame.keepR * p.w <= W - 16 + EDGE || Math.abs(framing.left(p, W) + p.w - W - 1) < EDGE, at);
  });
});

test("reduced motion: nothing drifts", () => {
  eachPlacement(({ W, H, p }) => {
    const [x, y] = framing.drift(p, W, H, 0, 1, 0, 0.5, 0.5);
    assert.ok(Math.abs(x) + Math.abs(y) < EDGE);
  });
});
