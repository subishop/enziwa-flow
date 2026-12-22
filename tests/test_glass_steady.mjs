// The Live Glass bottle on a scent page must never drop out for a frame once it has shown.
// (23 Dec 2026) It did on computers: the scene moves a little with the mouse, and each move made the glass wait for a fresh copy of
// the scene, drawing no bottle at all meanwhile, so the bottle blinked while the mouse moved.
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const distDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".png": "image/png",
  ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".webm": "video/webm", ".mp4": "video/mp4", ".mp3": "audio/mpeg", ".json": "application/json" };

function serve(root) {
  const server = http.createServer((req, res) => {
    const p = new URL(req.url || "/", "http://127.0.0.1").pathname;
    const f = path.join(root, p.endsWith("/") ? path.join(p, "index.html") : p);
    if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404).end(); return; }
    res.writeHead(200, { "content-type": MIME[path.extname(f).toLowerCase()] || "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((r) => server.listen(0, "127.0.0.1", () => r({ base: `http://127.0.0.1:${server.address().port}`, close: () => new Promise((c) => server.close(c)) })));
}

for (const [w, h] of [[1871, 850], [1366, 768]]) {
  test(`scent page glass bottle stays drawn while the mouse moves (${w}x${h})`, async (t) => {
    assert.ok(fs.existsSync(path.join(distDir, "scents", "oud-panga", "index.html")), "run npm run build first");
    const server = await serve(distDir);
    const browser = await chromium.launch({ args: ["--use-gl=angle"] });
    try {
      const page = await browser.newPage({ viewport: { width: w, height: h } });
      await page.goto(`${server.base}/scents/oud-panga/`, { waitUntil: "load" });
      await page.waitForFunction(() => window.__glass && (window.__glass().drawn > 5 || window.__glass().off), null, { timeout: 15000 });
      if ((await page.evaluate(() => window.__glass())).off) { t.skip("no WebGL2 here: the flat bottle picture is used"); return; }
      const before = await page.evaluate(() => window.__glass());
      for (let n = 0; n < 25; n++) {   // fixed path across the screen, so the scene's parallax changes on most frames
        await page.mouse.move(w * (0.1 + 0.8 * ((n * 7) % 10) / 10), h * (0.15 + 0.7 * ((n * 3) % 10) / 10), { steps: 6 });
        await page.waitForTimeout(60);
      }
      const after = await page.evaluate(() => window.__glass());
      assert.ok(after.drawn - before.drawn > 20, `the glass should have been redrawn while the mouse moved (drawn ${after.drawn - before.drawn})`);
      assert.equal(after.missed - before.missed, 0, `frames with no bottle after it had shown: ${after.missed - before.missed} (drawn ${after.drawn - before.drawn})`);
    } finally {
      await browser.close();
      await server.close();
    }
  });
}
