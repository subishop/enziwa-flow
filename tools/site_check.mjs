/**
 * Read-only site check (cutover ticket 01): is the site at <base> healthy? Reads only: GETs, and real Chromium page
 * loads in which any request other than GET/HEAD is blocked before it leaves the browser and reported as a failure.
 * No form submits, joins or sign-ins, so it is safe to run against houseofenziwa.com at any time.
 *
 *   npm run check:site -- https://houseofenziwa.com
 *   npm run check:site -- http://localhost:8787        (the local demo: npm run demo)
 *
 * Checks: every page (from src/data/pages.json) and every scent page (from src/data/scents.json) answers 200; sitemap.xml and robots.txt are
 * served; the pictures, scripts and fonts that Home, the Collection and one scent page refer to carry the expected cache
 * headers (public/_headers: 1 year immutable for versioned assets, 1 hour for untagged SEO/icon files); no console errors on those three pages; /desk answers with its sign-in form.
 * Prints one line per check and a final PASS or FAIL; exits 1 on any failure, 2 on bad usage.
 * First run on a new machine: npx playwright install chromium
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isSeoUntagged } from "./asset_versions.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ONE_YEAR = /(^|[\s,])max-age=31536000(\s*(,|$))/;   // versioned /img/* and /assets/* in public/_headers
const IMMUTABLE = /(^|[\s,])immutable(\s*(,|$))/;
const ONE_HOUR = /(^|[\s,])max-age=3600(\s*(,|$))/;   // untagged SEO/icon/email files in public/_headers
const PICTURE = /\.(webp|png|jpe?g|avif|gif|svg|ico)$/i;
const SCRIPT = /\.(js|css|woff2)$/i;   // scripts, style sheets and fonts, all under /assets/
const TIMEOUT_MS = 20000;   // per request; a slow production page is still well under this
const IDLE_MS = 3000;   // default idle after `load`: lets the scene scripts start, where a broken script would throw

/** Every page path the site must serve: the fixed pages (from src/data/pages.json, Home first) plus one per scent in src/data/scents.json. */
export function sitePages() {
  const fixed = JSON.parse(fs.readFileSync(path.join(ROOT, "src", "data", "pages.json"), "utf8"))
    .sort((a, b) => a.order - b.order)
    .map((p) => `/${p.path}`);
  const scents = JSON.parse(fs.readFileSync(path.join(ROOT, "src", "data", "scents.json"), "utf8"));
  return [...fixed, ...Object.values(scents).map((s) => `/scents/${s.slug}/`)];
}

/** One GET, tried again once if no answer came (a dropped connection on a slow line is not a broken site). */
async function get(url, timeoutMs) {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(timeoutMs) });
      return { status: r.status, headers: r.headers, text: await r.text() };
    } catch (e) { if (i) throw e; }
  }
}

function assetsIn(html, pageUrl) {
  const out = new Set();
  for (const m of html.matchAll(/\s(?:src|href|poster|srcset)="([^"]+)"/g)) {
    for (const ref of m[1].split(",").map((s) => s.trim().split(/\s+/)[0]).filter(Boolean)) {
      const u = new URL(ref, pageUrl);
      if (u.origin === new URL(pageUrl).origin && /^\/(img|assets)\//.test(u.pathname) && (PICTURE.test(u.pathname) || SCRIPT.test(u.pathname))) out.add(u.href);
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
  let unreachable = "";   // set when Home gets no HTTP answer, even on the second try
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
  await check("assets carry the expected cache headers", async () => {
    const urls = new Set();
    for (const p of browsed) if (html.has(p)) for (const u of assetsIn(html.get(p), base + p)) urls.add(u);
    const list = [...urls];
    need(list.some((u) => /\.js$/i.test(new URL(u).pathname)), "no script found on Home, Collection or the scent page");
    need(list.some((u) => PICTURE.test(new URL(u).pathname)), "no picture found on Home, Collection or the scent page");
    const bad = [];
    for (const u of list) {
      const parsed = new URL(u);
      const file = parsed.pathname;
      const rel = file.slice(1);
      let r;
      try { r = await get(u, timeoutMs); } catch (e) { bad.push(`${file} no answer (${reason(e)})`); continue; }
      const cacheControl = r.headers.get("cache-control") || "";
      const okCache = isSeoUntagged(rel)
        ? ONE_HOUR.test(cacheControl)
        : ONE_YEAR.test(cacheControl) && IMMUTABLE.test(cacheControl);
      if (r.status !== 200 || !okCache) bad.push(`${file} ${r.status} "${cacheControl}"`);
    }
    need(!bad.length, `${bad.length} with wrong cache header: ${bad.slice(0, 3).join("; ")}`);
    return `${list.length} files`;
  });

  let browser;
  try {
    if (!unreachable) try { browser = await chromium.launch(); }
    catch (e) { await check("browser", () => { throw new Error(`Chromium did not start (npx playwright install chromium): ${reason(e)}`); }); }
    for (const p of browsed) await check(`no console errors on ${p}`, async () => {
      if (!browser) throw new Error("no browser");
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
        await page.goto(base + p, { waitUntil: "domcontentloaded", timeout: timeoutMs });
        await page.waitForLoadState("load", { timeout: timeoutMs }).catch((e) => {
          if (e.name !== "TimeoutError") throw e;
          note = `still loading after ${timeoutMs / 1000} s`;
        });
        await page.waitForTimeout(idleMs);
      } finally { await ctx.close(); }
      need(!writes.length, `page tried to send ${writes[0]} (blocked)`);
      need(!errors.length, `${errors.length} error(s): ${errors[0]}`);
      return note;
    });
  } finally { await browser?.close(); }

  return { ok: checks.every((c) => c.ok), checks };
}

/** The site address: http(s), with no path (the site is served from the root of its domain), or null. */
function siteAddress(arg) {
  let u;
  try { u = new URL(arg); } catch { return null; }
  return /^https?:$/.test(u.protocol) && u.pathname === "/" && !u.search ? u.origin : null;
}

async function cli() {
  const base = siteAddress(process.argv[2]);
  if (!base) {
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
