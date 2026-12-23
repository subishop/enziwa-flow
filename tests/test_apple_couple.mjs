/**
 * The breathing couple on iPhone and Safari (src/scripts/hero/apple-couple.js), run on dist/ in the installed Chrome under an iPhone
 * name, because Playwright's own Chromium cannot play H.264. APPLE_ENGINE=webkit runs it in Playwright's Safari engine instead.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".svg": "image/svg+xml", ".webm": "video/webm", ".mp4": "video/mp4", ".woff2": "font/woff2" };
const IPHONE = { viewport: { width: 414, height: 750 }, hasTouch: true, userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1" };
let server, base, browser;

before(async () => {
  assert.ok(fs.existsSync(path.join(dist, "index.html")), "run npm run build first");
  server = http.createServer((req, res) => {
    let f = path.join(dist, decodeURIComponent(new URL(req.url, "http://x").pathname)); if (f.endsWith(path.sep)) f = path.join(f, "index.html");
    if (!f.startsWith(dist) || !fs.existsSync(f)) return res.writeHead(404).end();
    const range = /^bytes=(\d+)-(\d*)/.exec(req.headers.range || ""), size = fs.statSync(f).size;   // for the Safari engine here, which falls back to the address
    if (range) {
      const from = +range[1], to = range[2] ? +range[2] : size - 1;
      res.writeHead(206, { "content-type": TYPES[path.extname(f)], "content-range": `bytes ${from}-${to}/${size}`, "content-length": to - from + 1 });
      return fs.createReadStream(f, { start: from, end: to }).pipe(res);
    }
    res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r)); base = `http://127.0.0.1:${server.address().port}/`;
  browser = process.env.APPLE_ENGINE === "webkit" ? await webkit.launch() : await chromium.launch({ channel: "chrome" });
});
after(async () => { await browser?.close(); server?.close(); });

/** Opens Home as an iPhone; returns the page, its errors and the couple files it asked for. */
async function home(options = {}, init) {
  const page = await (await browser.newContext({ ...IPHONE, ...options })).newPage(), errors = [], clips = [];
  page.on("pageerror", (e) => errors.push(e.message)); page.on("request", (r) => /couple-breath/.test(r.url()) && clips.push(path.basename(new URL(r.url()).pathname)));
  if (init) await page.addInitScript(init);
  await page.goto(base, { waitUntil: "load" });
  return { page, errors, clips };
}
const moving = (page, timeout = 15000) => page.waitForSelector("#heroCouple.vok canvas", { timeout, state: "attached" });
/** The screen as pixels. The first test paints the page green behind the couple, so see-through can be told from black. */
async function shot(page) {
  return PNG.sync.read(await page.screenshot({ scale: "css" }));
}
const pixel = (png, x, y) => [...png.data.subarray((y * png.width + x) * 4, (y * png.width + x) * 4 + 3)];
const isWall = ([r, g, b]) => r < 5 && g > 250 && b < 5;   // engines round the green a little differently

test("iPhone: the couple breathe, with the wall showing around them", async () => {
  const { page, errors, clips } = await home();
  await moving(page);
  assert.deepEqual([...new Set(clips)], ["couple-breath-apple.mp4"]);
  await page.addStyleTag({ content: "#hero,#stage,html,body{background:#0f0!important}#hero>*:not(#heroCouple),#stage>*:not(#hero){visibility:hidden!important}#hero,#heroCouple{visibility:visible!important}" });
  const box = await page.evaluate(() => { const r = document.querySelector("#heroCouple canvas").getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
  const at = (fx, fy) => [Math.round(box.x + fx * box.w), Math.round(box.y + fy * box.h)];
  const one = await shot(page); await page.waitForTimeout(1500); const two = await shot(page);
  if (process.env.APPLE_SHOT) fs.writeFileSync(process.env.APPLE_SHOT, PNG.sync.write(two));
  assert.ok(isWall(pixel(two, ...at(0.5, 0.04))), `the space above their heads must be see-through (${pixel(two, ...at(0.5, 0.04))})`);
  assert.ok(!isWall(pixel(two, ...at(0.36, 0.36))), "the man's shirt must be solid");
  let changed = 0; for (let i = 0; i < one.data.length; i += 4) if (Math.abs(one.data[i] - two.data[i]) > 12) changed++;
  assert.ok(changed > 200, `the couple should move (${changed} pixels changed in 1.5 s)`);
  assert.deepEqual(errors, []);
  await page.context().close();
});

test("iPhone in Low Power Mode: the still stays until the first touch", async () => {
  const { page, errors } = await home({}, () => {
    const real = HTMLMediaElement.prototype.play; let touched = false;
    addEventListener("touchend", () => { touched = true; }, true);
    HTMLMediaElement.prototype.play = function () { return touched ? real.call(this) : Promise.reject(new DOMException("no", "NotAllowedError")); };
  });
  await page.waitForTimeout(2500);
  assert.equal(await page.locator("#heroCouple.vok").count(), 0, "the still must not be taken away");
  await page.touchscreen.tap(200, 420);
  await moving(page);
  assert.deepEqual(errors, []);
  await page.context().close();
});

test("iPhone with Reduce Motion: the still, and no clip downloaded", async () => {
  const { page, clips } = await home({ reducedMotion: "reduce" });
  await page.waitForTimeout(1500);
  assert.deepEqual(clips, []);
  assert.equal(await page.locator("#heroCouple.vok").count(), 0);
  await page.context().close();
});
