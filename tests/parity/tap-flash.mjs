/**
 * Page change into a Scent page (Collection tap, Home tap, Scent chevron): how long the screen leaves the scene.
 *
 * The tap's mist reveal ends on the scent's scene, then the browser loads /scents/<slug>/. If that page has to wait
 * for files (a server re-check of each image, or a file the Collection never loaded), the visitor sees a cream
 * screen and the flat placeholder before the scene comes back: the "reload" TJ saw (19 Dec 2026).
 *
 * Records every painted frame (Chrome screencast) with a simulated round trip, and measures the time after the page
 * change during which the screen is far from the settled scene.
 *
 * Standalone: node tests/parity/tap-flash.mjs <base> [slug] [latencyMs] [collection|home|chevron]   (exit 1 when over the limit)
 */
import { chromium } from "playwright";
import { PNG } from "pngjs";
import { fileURLToPath } from "node:url";

export const TAP_FLASH_LIMIT_MS = 350;   // 300 ms round trip. Broken: taps 494-734 ms (cache re-checks), chevron 642-667 ms (no neighbour preload). Fixed: 74-324 ms

/* The three page changes a visitor makes most: a Collection or Home tile tap, and the Scent chevron. */
export const FLASH_ROUTES = {
  collection: { from: "/collection/", act: (page, slug) => page.click(`a.tile[href*="${slug}"]`) },
  home: { from: "/", act: async (page, slug) => { const t = page.locator(`a.tile[href*="${slug}"]`); await t.scrollIntoViewIfNeeded(); await page.waitForTimeout(1500); await t.click(); } },
  // chevron: from the scent before <slug> in the wheel; reduced motion makes the slide instant, so only waiting shows
  chevron: { from: null, reducedMotion: "reduce", act: (page) => page.keyboard.press("ArrowRight") },
};
const WHEEL = ["tamu-orchard", "velvet-zawadi", "ruby-oba", "oud-panga", "omeya-dew", "timbila-truffle-royale", "sabo-silk"];

export async function measureTapFlash(browser, base, { slug = "velvet-zawadi", route = "collection", latency = 300, viewport = { width: 1280, height: 800 } } = {}) {
  const R = FLASH_ROUTES[route];
  const from = R.from ?? `/scents/${WHEEL[(WHEEL.indexOf(slug) + WHEEL.length - 1) % WHEEL.length]}/`;
  const ctx = await browser.newContext({ viewport, reducedMotion: R.reducedMotion || "no-preference" });
  try {
    const page = await ctx.newPage();
    await page.goto(base + from);
    await page.waitForTimeout(2500);                  // the page's idle warm-up (mist sheets, neighbour scenes) is done, as for a visitor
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
    // mist smoothness: the longest gap between painted frames on the page being left, read just before the mist ends
    await page.evaluate(() => { const w = window; w.__gap = 0; let last = performance.now(); (function f(n) { w.__gap = Math.max(w.__gap, n - last); last = n; requestAnimationFrame(f); })(last); });
    t0 = Date.now();
    await R.act(page, slug);
    const gapMs = route === "chevron" ? null : await page.waitForTimeout(1600).then(() => page.evaluate(() => Math.round(window.__gap))).catch(() => null);
    await page.waitForURL(`**/scents/${slug}/**`, { timeout: 15000 });
    await page.waitForTimeout(4000);
    await cdp.send("Page.stopScreencast").catch(() => {});
    const last = frames.at(-1).png;
    const diff = (a) => { let s = 0; const n = Math.min(a.data.length, last.data.length);
      for (let i = 0; i < n; i += 4) s += Math.abs(a.data[i] - last.data[i]) + Math.abs(a.data[i + 1] - last.data[i + 1]) + Math.abs(a.data[i + 2] - last.data[i + 2]);
      return s / (n / 4) / 3; };
    // the tap veil (19 Dec 2026) is cream dissolving into the scene: a frame that is cream + a (final - cream) is the veil, not a flash
    const CREAM = [0xF2, 0xEA, 0xCF];
    const veil = (a) => { let num = 0, den = 0; const n = Math.min(a.data.length, last.data.length);
      for (let i = 0; i < n; i += 4) for (let c = 0; c < 3; c++) { const F = last.data[i + c] - CREAM[c]; num += (a.data[i + c] - CREAM[c]) * F; den += F * F; }
      const k = den ? Math.max(0, Math.min(1, num / den)) : 1; let r = 0;
      for (let i = 0; i < n; i += 4) for (let c = 0; c < 3; c++) r += Math.abs(a.data[i + c] - (CREAM[c] + k * (last.data[i + c] - CREAM[c])));
      return { k, res: r / (n / 4) / 3 }; };
    const after = frames.filter((f) => f.t >= nav).map((f) => { const v = veil(f.png); return { t: f.t, d: diff(f.png), veil: v.res < 6 && v.k < 0.97, k: v.k }; });
    const veiled = after.filter((f) => f.veil); const veilMs = veiled.length ? veiled.at(-1).t - veiled[0].t : 0;
    const off = after.filter((f) => f.d > 15 && !f.veil);   // a frame clearly not the scene and not the veil (bare page, flat placeholder)
    const offMs = off.length ? (after.find((f) => f.t > off.at(-1).t)?.t ?? off.at(-1).t) - off[0].t : 0;
    return { offMs, offFrames: off.length, frames: frames.length, gapMs, veilMs };
  } finally { await ctx.close(); }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [base, slug = "velvet-zawadi", latency = "300", route = "collection"] = process.argv.slice(2);
  const browser = await chromium.launch();
  try {
    const r = await measureTapFlash(browser, base, { slug, latency: +latency, route });
    const ok = r.offMs <= TAP_FLASH_LIMIT_MS;
    console.log(`${route} -> ${slug}: off the scene for ${r.offMs} ms (${r.offFrames} frames) after the page change, limit ${TAP_FLASH_LIMIT_MS} ms: ${ok ? "PASS" : "FAIL"}; veil ${r.veilMs} ms; longest mist frame gap ${r.gapMs} ms`);
    process.exitCode = ok ? 0 : 1;
  } finally { await browser.close(); }
}
