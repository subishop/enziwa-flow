/**
 * Collection tap → Scent page: how long the screen leaves the scene during the page change.
 *
 * The tap's mist reveal ends on the scent's scene, then the browser loads /scents/<slug>/. If that page has to wait
 * for files (a server re-check of each image, or a file the Collection never loaded), the visitor sees a cream
 * screen and the flat placeholder before the scene comes back: the "reload" TJ saw (19 Dec 2026).
 *
 * Records every painted frame (Chrome screencast) with a simulated round trip, and measures the time after the page
 * change during which the screen is far from the settled scene.
 *
 * Standalone: node tests/parity/tap-flash.mjs <base> [slug] [latencyMs]   (exit 1 when over the limit)
 */
import { chromium } from "playwright";
import { PNG } from "pngjs";
import { fileURLToPath } from "node:url";

export const TAP_FLASH_LIMIT_MS = 350;   // with a 300 ms round trip: 494-600 ms before the 19 Dec fix, 125-224 ms after

export async function measureTapFlash(browser, base, { slug = "velvet-zawadi", latency = 300, viewport = { width: 1280, height: 800 } } = {}) {
  const ctx = await browser.newContext({ viewport });
  try {
    const page = await ctx.newPage();
    await page.goto(base + "/collection/");
    await page.waitForTimeout(2500);                  // the grid's idle warm-up (mist sheets) is done, as for a visitor
    const cdp = await ctx.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.emulateNetworkConditions", { offline: false, latency, downloadThroughput: -1, uploadThroughput: -1 });
    const frames = []; let t0 = 0, nav = -1;
    cdp.on("Page.screencastFrame", (f) => {
      frames.push({ t: Date.now() - t0, png: PNG.sync.read(Buffer.from(f.data, "base64")) });
      cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
    });
    page.on("framenavigated", (fr) => { if (fr === page.mainFrame() && nav < 0) nav = Date.now() - t0; });
    await cdp.send("Page.startScreencast", { format: "png", maxWidth: 160, maxHeight: 160, everyNthFrame: 1 });
    t0 = Date.now();
    await page.click(`a.tile[href*="${slug}"]`);
    await page.waitForURL(`**/scents/${slug}/**`, { timeout: 15000 });
    await page.waitForTimeout(4000);
    await cdp.send("Page.stopScreencast").catch(() => {});
    const last = frames.at(-1).png;
    const diff = (a) => { let s = 0; const n = Math.min(a.data.length, last.data.length);
      for (let i = 0; i < n; i += 4) s += Math.abs(a.data[i] - last.data[i]) + Math.abs(a.data[i + 1] - last.data[i + 1]) + Math.abs(a.data[i + 2] - last.data[i + 2]);
      return s / (n / 4) / 3; };
    const after = frames.filter((f) => f.t >= nav).map((f) => ({ t: f.t, d: diff(f.png) }));
    const off = after.filter((f) => f.d > 15);       // a frame clearly not the scene (cream page, flat placeholder)
    const offMs = off.length ? (after.find((f) => f.t > off.at(-1).t)?.t ?? off.at(-1).t) - off[0].t : 0;
    return { offMs, offFrames: off.length, frames: frames.length };
  } finally { await ctx.close(); }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [base, slug = "velvet-zawadi", latency = "300"] = process.argv.slice(2);
  const browser = await chromium.launch();
  try {
    const r = await measureTapFlash(browser, base, { slug, latency: +latency });
    const ok = r.offMs <= TAP_FLASH_LIMIT_MS;
    console.log(`${slug}: off the scene for ${r.offMs} ms (${r.offFrames} frames) after the page change, limit ${TAP_FLASH_LIMIT_MS} ms: ${ok ? "PASS" : "FAIL"}`);
    process.exitCode = ok ? 0 : 1;
  } finally { await browser.close(); }
}
