/**
 * Read-only site check (cutover ticket 01): is the site at <base> healthy? Reads only: GETs, and real Chromium page
 * loads in which any request other than GET/HEAD is blocked before it leaves the browser and reported as a failure.
 * No form submits, joins or sign-ins, so it is safe to run against houseofenziwa.com at any time.
 *
 *   npm run check:site -- https://houseofenziwa.com
 *   npm run check:site -- http://localhost:8787        (the local demo: npm run demo)
 *
 * Checks: every page and every scent page (from src/data/scents.json) answers 200; sitemap.xml and robots.txt are
 * served; the pictures and scripts that Home, the Collection and one scent page refer to carry the one-hour cache
 * header (public/_headers); no console errors on those three pages; /desk answers with its sign-in form.
 * Prints one line per check and a final PASS or FAIL; exits 1 on any failure, 2 on bad usage.
 * First run on a new machine: npx playwright install chromium
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FIXED_PAGES = ["/", "/collection/", "/about/", "/privacy/", "/terms/", "/find-your-scent/"];
const CACHE = /(^|[\s,])max-age=3600(\s*(,|$))/;
const ASSET = /^\/(img|assets)\/.+\.(webp|png|jpe?g|avif|gif|svg|ico|js|css)$/i;
const TIMEOUT_MS = 20000;   // per request; a slow production page is still well under this
const IDLE_MS = 3000;   // default idle after `load`: lets the scene scripts start, where a broken script would throw

/** Every page path the site must serve: the fixed pages plus one per scent in the site's own scent data. */
export function sitePages() {
  const scents = JSON.parse(fs.readFileSync(path.join(ROOT, "src", "data", "scents.json"), "utf8"));
  return [...FIXED_PAGES, ...Object.values(scents).map((s) => `/scents/${s.slug}/`)];
}

async function get(url, timeoutMs) {
  const r = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(timeoutMs) });
  return { status: r.status, headers: r.headers, text: await r.text() };
}

function assetsIn(html, pageUrl) {
  const out = new Set();
  for (const m of html.matchAll(/\s(?:src|href|poster|srcset)="([^"]+)"/g)) {
    for (const ref of m[1].split(",").map((s) => s.trim().split(/\s+/)[0]).filter(Boolean)) {
      const u = new URL(ref, pageUrl);
      if (u.origin === new URL(pageUrl).origin && ASSET.test(u.pathname)) out.add(u.href);
    }
  }
  return out;
}

const reason = (e) => String(e?.cause?.code || e?.message || e).split("\n")[0];

/**
 * Runs every check against `base` (e.g. "https://houseofenziwa.com"). Never throws for a site problem: each one is a
 * failed check. Returns { ok, checks: [{ name, ok, note }] }; `log` gets one line per check as it finishes.
 * If Home gets no answer at all (stopped, hung or wrong address), every later check fails at once as unreachable
 * rather than waiting out its own timeout, so the verdict still comes in seconds.
 */
export async function checkSite(base, { log = console.log, idleMs = IDLE_MS, timeoutMs = TIMEOUT_MS } = {}) {
  base = new URL(base).origin;
  const checks = [];
  let unreachable = "";   // set when Home gets no HTTP answer
  const check = async (name, fn) => {
    let c;
    if (unreachable) c = { name, ok: false, note: `site unreachable: ${unreachable}` };
    else try { c = { name, ok: true, note: (await fn()) || "" }; } catch (e) { c = { name, ok: false, note: reason(e) }; }
    checks.push(c);
    log(`${c.ok ? "pass" : "FAIL"}  ${name}${c.note ? `  (${c.note})` : ""}`);
  };
  const need = (cond, msg) => { if (!cond) throw new Error(msg); };

  const pages = sitePages();
  const html = new Map();   // page path -> body, for the cache check
  for (const p of pages) await check(`page ${p}`, async () => {
    let r;
    try { r = await get(base + p, timeoutMs); }
    catch (e) { if (p === "/") unreachable = reason(e); throw e; }
    need(r.status === 200, `status ${r.status}`);
    html.set(p, r.text);
    return "200";
  });
  await check("sitemap.xml", async () => {
    const r = await get(base + "/sitemap.xml", timeoutMs);
    need(r.status === 200, `status ${r.status}`);
    const n = (r.text.match(/<loc>/g) || []).length;
    need(n > 0, "no <loc> entries");
    return `${n} URLs`;
  });
  await check("robots.txt", async () => {
    const r = await get(base + "/robots.txt", timeoutMs);
    need(r.status === 200, `status ${r.status}`);
    need(/user-agent/i.test(r.text), "no User-agent line");
  });
  await check("/desk sign-in page", async () => {
    const r = await get(base + "/desk", timeoutMs);
    need(r.status === 200, `status ${r.status}`);
    need(/name="email"/.test(r.text), "no email field");
  });

  const browsed = ["/", "/collection/", pages.find((p) => p.startsWith("/scents/"))];
  await check("pictures and scripts carry the one-hour cache header", async () => {
    const urls = new Set();
    for (const p of browsed) if (html.has(p)) for (const u of assetsIn(html.get(p), base + p)) urls.add(u);
    const list = [...urls];
    need(list.some((u) => /\.js$/i.test(new URL(u).pathname)), "no script found on Home, Collection or the scent page");
    need(list.some((u) => /\.(webp|png|jpe?g|avif|gif|svg)$/i.test(new URL(u).pathname)), "no picture found on Home, Collection or the scent page");
    const bad = [];
    for (const u of list) {
      const r = await get(u, timeoutMs);
      const cc = r.headers.get("cache-control") || "";
      if (r.status !== 200 || !CACHE.test(cc)) bad.push(`${new URL(u).pathname} ${r.status} "${cc}"`);
    }
    need(!bad.length, `${bad.length} without it: ${bad.slice(0, 3).join("; ")}`);
    return `${list.length} files`;
  });

  let browser;
  try {
    try { browser = await chromium.launch(); }
    catch (e) { await check("browser", () => { throw new Error(`Chromium did not start (npx playwright install chromium): ${reason(e)}`); }); }
    if (browser) for (const p of browsed) await check(`no console errors on ${p}`, async () => {
      const ctx = await browser.newContext();
      const errors = [], writes = [];
      let note = "";
      try {
        const page = await ctx.newPage();
        await page.route("**/*", (route) => {
          const req = route.request();
          if (req.method() === "GET" || req.method() === "HEAD") return route.continue();
          // Cloudflare adds its Web Analytics beacon to every production page: answered here, never sent, not a fault
          if (new URL(req.url()).pathname.startsWith("/cdn-cgi/rum")) return route.fulfill({ status: 204 });
          writes.push(`${req.method()} ${req.url()}`);
          return route.abort("blockedbyclient");
        });
        page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
        page.on("pageerror", (e) => errors.push(e.message));
        // the page must arrive and run its scripts; a slow `load` (big pictures on a slow line) is not a console error
        await page.goto(base + p, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.waitForLoadState("load", { timeout: timeoutMs }).catch(() => { note = `still loading after ${timeoutMs / 1000} s`; });
        await page.waitForTimeout(idleMs);
      } finally { await ctx.close(); }
      need(!writes.length, `page tried to send ${writes[0]} (blocked)`);
      need(!errors.length, `${errors.length} error(s): ${errors[0]}`);
      return note;
    });
  } finally { await browser?.close(); }

  return { ok: checks.every((c) => c.ok), checks };
}

async function cli() {
  const arg = process.argv[2];
  let base;
  try { base = new URL(arg).origin; if (!/^https?:$/.test(new URL(arg).protocol)) throw 0; }
  catch {
    console.error("usage: npm run check:site -- <site address>\n  e.g. npm run check:site -- https://houseofenziwa.com\n       npm run check:site -- http://localhost:8787");
    process.exit(2);
  }
  console.log(`[site-check] ${base} (reads only)`);
  const { ok, checks } = await checkSite(base);
  const failed = checks.filter((c) => !c.ok);
  console.log(ok ? `PASS  ${checks.length}/${checks.length} checks` : `FAIL  ${failed.length} of ${checks.length} checks: ${failed.map((c) => c.name).join(", ")}`);
  process.exitCode = ok ? 0 : 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) cli();
