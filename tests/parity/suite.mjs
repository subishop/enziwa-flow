/**
 * Parity and byte-weight suite: `main` (the live site) against `astro` (this checkout), both served by the real
 * Worker under `wrangler dev --local`. Run with `npm run test:parity` (builds first).
 *
 * Checks (all through HTTP and real browsers, never internals):
 *   - screenshots of the 13 pages at 1440x900 and 390x844 under reduced motion, side by side with a pixel diff
 *   - zero console errors, page errors and failed/4xx/5xx requests on `astro`
 *   - URL, redirect, sitemap, robots and SEO tag parity; `/#13` lands on Ruby Oba
 *   - `?join=1` skips the quiz pictures; Apple WebKit skips the couple clip
 *   - Worker + local D1 + email sink: quiz join, direct join, friend, cron money off, /desk, /stop
 *   - interactive smoke on `astro` with motion on: frame dive, menu, Collection tap, chevron, notes, Listen, offer pop-up
 * Output (gitignored): parity-out/report.md, parity-out/shots/*.png (main | astro | diff).
 *
 * PARITY_ONLY=visual,preload,seo,worker,interactive runs only those groups (comma list; default all). `main` is
 * started only when visual, preload or seo is asked for. Example: PARITY_ONLY=interactive node tests/parity/suite.mjs
 */
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { d1, d1Migrate, mainWorktree, startEmailSink, startWorker } from "./servers.mjs";
import { measureTapFlash, TAP_FLASH_LIMIT_MS } from "./tap-flash.mjs";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = path.join(ROOT, "parity-out");
const SHOTS = path.join(OUT, "shots");
const SLUGS = Object.values(JSON.parse(fs.readFileSync(path.join(ROOT, "src", "data", "scents.json"), "utf8")))
  .sort((a, b) => a.n - b.n).map((s) => s.slug);   // the site's own scent list, in number order
const FIXED_PAGES = JSON.parse(fs.readFileSync(path.join(ROOT, "src", "data", "pages.json"), "utf8"))
  .sort((a, b) => a.order - b.order);
const PAGES = [
  ...FIXED_PAGES.filter((p) => p.sitemapGroup === "beforeScents").map((p) => `/${p.path}`),
  ...SLUGS.map((s) => `/scents/${s}/`),
  ...FIXED_PAGES.filter((p) => p.sitemapGroup === "afterScents").map((p) => `/${p.path}`),
];
const VIEWS = { desktop: { width: 1440, height: 900 }, phone: { width: 390, height: 844 } };
const IDLE_MS = 6000;        // after `load`: covers the 1 s offer picture preload and the 2.5 s label warm-up
const DIFF_FAIL = 2;         // percent of pixels changed (any channel off by more than 40) that fails a screenshot pair
const DESK_EMAIL = "demo@example.com";
const GROUPS = ["visual", "preload", "seo", "worker", "interactive"];
const ONLY = (process.env.PARITY_ONLY || GROUPS.join(",")).split(",").map((g) => g.trim().toLowerCase()).filter(Boolean);
const bad = ONLY.filter((g) => !GROUPS.includes(g));
if (bad.length) { console.error(`[parity] unknown PARITY_ONLY group: ${bad.join(", ")} (groups: ${GROUPS.join(", ")})`); process.exit(2); }
const run = (g) => ONLY.includes(g);

/* ---------- HTTP: always read the body, retry once on a dropped keep-alive socket ---------- */
async function request(url, opts = {}) {
  for (let i = 0; ; i++) {
    try { const r = await fetch(url, opts); return { status: r.status, headers: r.headers, ok: r.ok, text: await r.text() }; }
    catch (e) { if (i) throw new Error(`${url}: ${e.cause?.code || e.message}`); await sleep(300); }
  }
}

/* ---------- results ---------- */
const results = [];
async function check(group, name, fn) {
  try { const note = await fn(); results.push({ group, name, ok: true, note: note || "" }); }
  catch (e) { results.push({ group, name, ok: false, note: String(e.message || e).split("\n")[0] }); }
  const r = results.at(-1); console.log(`[parity] ${r.ok ? "pass" : "FAIL"}  ${group}: ${name}${r.note ? "  (" + r.note + ")" : ""}`);
}
function assert(cond, msg) { if (!cond) throw new Error(msg); }
const mb = (n) => (n / 1e6).toFixed(2) + " MB";
const slugOf = (p) => (p === "/" ? "home" : p.replace(/^\/|\/$/g, "").replace(/\//g, "_"));

/* ---------- page visit: requests, bytes, errors, screenshot ---------- */
async function visit(browser, base, pagePath, view, { reducedMotion = "reduce", shot } = {}) {
  const ctx = await browser.newContext({ viewport: VIEWS[view], reducedMotion });
  const page = await ctx.newPage();
  const requested = new Set(); const sizes = []; let bytes = 0; const errors = [];
  const local = (u) => u.startsWith(base);
  page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("response", (r) => { if (local(r.url()) && r.status() >= 400) errors.push(`${r.status()} ${r.url().slice(base.length)}`); });
  page.on("requestfailed", (r) => { const f = r.failure()?.errorText || ""; if (local(r.url()) && !/ERR_ABORTED|cancelled/i.test(f)) errors.push(`failed ${f} ${r.url().slice(base.length)}`); });
  page.on("request", (r) => { if (local(r.url())) requested.add(r.url().slice(base.length)); });   // every fetch, even one later aborted
  page.on("requestfinished", (r) => {   // every response is counted, so range requests and repeats add up
    if (local(r.url())) sizes.push(r.sizes().then((s) => { bytes += Math.max(0, s.responseBodySize) + Math.max(0, s.responseHeadersSize); }, () => {}));
  });
  await page.goto(base + pagePath, { waitUntil: "load" });
  await page.waitForTimeout(IDLE_MS);
  if (shot) await page.screenshot({ path: shot, fullPage: true });
  await Promise.all(sizes);
  await ctx.close();
  return { urls: [...requested], bytes, errors };
}

/* ---------- screenshot diff: main | astro | diff ---------- */
function diffShots(a, b, out) {
  const A = PNG.sync.read(fs.readFileSync(a)), B = PNG.sync.read(fs.readFileSync(b));
  const w = Math.min(A.width, B.width), h = Math.min(A.height, B.height);
  const S = new PNG({ width: w * 3, height: h });
  let changed = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const ia = (y * A.width + x) * 4, ib = (y * B.width + x) * 4, d = Math.max(...[0, 1, 2].map((c) => Math.abs(A.data[ia + c] - B.data[ib + c])));
    const put = (ox, r, g, bl) => { const o = (y * w * 3 + ox + x) * 4; S.data[o] = r; S.data[o + 1] = g; S.data[o + 2] = bl; S.data[o + 3] = 255; };
    put(0, A.data[ia], A.data[ia + 1], A.data[ia + 2]);
    put(w, B.data[ib], B.data[ib + 1], B.data[ib + 2]);
    const grey = Math.round((A.data[ia] + A.data[ia + 1] + A.data[ia + 2]) / 3 * 0.25 + 180);
    if (d > 40) { changed++; put(w * 2, 230, 30, 30); } else put(w * 2, grey, grey, grey);
  }
  fs.writeFileSync(out, PNG.sync.write(S));
  const all = Math.max(A.width * A.height, B.width * B.height);   // a taller or wider page counts its extra area as changed
  return (100 * (changed + all - w * h)) / all;
}

/* ---------- SEO extraction ---------- */
function seoOf(html) {
  const dec = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  const o = { title: dec((/<title>([\s\S]*?)<\/title>/.exec(html) || [])[1] || "") };
  for (const m of html.matchAll(/<meta\s+([^>]+)>/g)) {
    const k = /(?:name|property)="([^"]+)"/.exec(m[1]), v = /content="([^"]*)"/.exec(m[1]);
    if (k && v && /^(description|og:|twitter:)/.test(k[1])) o[k[1]] = o[k[1]] ? o[k[1]] + " || " + dec(v[1]) : dec(v[1]);   // repeated tags kept in order
  }
  o.canonical = (/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/.exec(html) || /<link[^>]+href="([^"]+)"[^>]+rel="canonical"/.exec(html) || [])[1] || "";
  const ld = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html);
  o.jsonld = ld ? JSON.stringify(JSON.parse(ld[1])) : "";
  return o;
}

/* ---------- main ---------- */
async function main() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(SHOTS, { recursive: true });
  const needMain = run("visual") || run("preload") || run("seo");
  const mainDir = needMain ? mainWorktree(ROOT, process.env.PARITY_MAIN_REF || "main") : null;

  // a fresh local D1 for astro, with the desk sign-in seeded
  const astroDb = path.join(OUT, "d1-astro");
  d1Migrate(ROOT, ROOT, astroDb);
  d1(ROOT, ROOT, astroDb, `INSERT INTO desk_people (email) VALUES ('${DESK_EMAIL}')`);

  let sink, astro, mainSrv, cr, wk;   // everything started is stopped in finally, even when startup fails
  const weight = [];   // {page, view, main, astro}
  const isCrash = (e) => /Target crashed|Target closed|browser has been closed/i.test(String(e?.message || e));
  async function visitSafe(kind, base, pagePath, view, opts) {
    for (let i = 0; ; i++) {
      try { return await visit(kind === "wk" ? wk : cr, base, pagePath, view, opts); }
      catch (e) {
        if (i || !isCrash(e)) throw e;
        console.log(`[parity] ${kind} crashed on ${pagePath} ${view}; relaunching and retrying once`);
        if (kind === "wk") { await wk?.close().catch(() => {}); wk = await webkit.launch(); }
        else { await cr?.close().catch(() => {}); cr = await chromium.launch(); }
      }
    }
  }
  function writeReport() {
    const sum = (k, f) => weight.filter(f).reduce((a, w) => a + w[k], 0);
    const lines = ["# Parity report: `main` vs `astro`", "", `Run ${new Date().toISOString()} (groups: ${ONLY.join(", ")}) through \`wrangler dev --local\`. Bytes are every local response (body + headers) from load to ${IDLE_MS / 1000} s idle, no interaction, as served by \`wrangler dev\` (uncompressed, so text files are larger than over Cloudflare); Google Fonts are not counted. Screenshots are full page under reduced motion.`, "",
      "## Page weight", "", "| Page | View | main | astro | Saved | Requests (main → astro) | Pixel diff |", "|---|---|---:|---:|---:|---:|---:|"];
    for (const w of weight) lines.push(`| \`${w.page}\` | ${w.view} | ${mb(w.main)} | ${mb(w.astro)} | ${w.main ? Math.round(100 * (1 - w.astro / w.main)) : 0}% | ${w.mainN} → ${w.astroN} | ${w.diff == null ? "–" : w.diff.toFixed(2) + "%"} |`);
    const tm = sum("main", () => true), ta = sum("astro", () => true);
    if (weight.length) lines.push(`| **All rows** | | **${mb(tm)}** | **${mb(ta)}** | **${Math.round(100 * (1 - ta / tm))}%** | | |`, "");
    else lines.push("Not measured in this run (PARITY_ONLY without visual or preload).", "");
    const mainErr = weight.filter((w) => w.mainErrors).map((w) => `${w.page} ${w.view}`);
    if (mainErr.length) lines.push(`Errors seen on \`main\` (not asserted): ${mainErr.join(", ")}`, "");
    lines.push("## Checks", "", "| Group | Check | Result | Note |", "|---|---|---|---|");
    for (const r of results) lines.push(`| ${r.group} | ${r.name} | ${r.ok ? "pass" : "**FAIL**"} | ${r.note.replace(/\|/g, "\\|")} |`);
    const failed = results.filter((r) => !r.ok);
    lines.push("", `**${results.length - failed.length}/${results.length} checks passed.** Screenshots: \`parity-out/shots/<page>_<view>.png\` (main | astro | changed pixels in red).`);
    fs.writeFileSync(path.join(OUT, "report.md"), lines.join("\n") + "\n");
    console.log(lines.join("\n"));
    if (failed.length) process.exitCode = 1;
  }
  try {
    sink = await startEmailSink();
    astro = await startWorker(ROOT, { cwd: ROOT, port: 8811, inspectorPort: 9311, persistDir: astroDb, log: path.join(OUT, "wrangler-astro.log"),
      vars: { SITE: "http://127.0.0.1:8811", RESEND_KEY: "parity", RESEND_URL: sink.url, OFFER_AFTER_HOURS: "0" } });
    if (needMain) mainSrv = await startWorker(ROOT, { cwd: mainDir, port: 8812, inspectorPort: 9312, persistDir: path.join(OUT, "d1-main"), log: path.join(OUT, "wrangler-main.log") });
    const A = astro.base, M = mainSrv?.base;
    console.log(`[parity] groups ${ONLY.join(", ")}; astro ${A}${needMain ? `  main ${M} (${mainDir})` : ""}`);
  
    cr = await chromium.launch(); if (run("preload")) wk = await webkit.launch();   // first run: npx playwright install chromium webkit
    /* 1. screenshots, weight, runtime errors */
    if (run("visual")) for (const [n, [p, v]] of PAGES.flatMap((p) => Object.keys(VIEWS).map((v) => [p, v])).entries()) {
      console.log(`[parity] visual ${n + 1}/${PAGES.length * 2}: ${p} ${v}`);
      const base = `${slugOf(p)}_${v}`, mainShot = path.join(SHOTS, base + "_main.png"), astroShot = path.join(SHOTS, base + "_astro.png");
      const m = await visitSafe("cr", M, p, v, { shot: mainShot }), a = await visitSafe("cr", A, p, v, { shot: astroShot });   // one at a time, so neither starves the other
      const pct = diffShots(mainShot, astroShot, path.join(SHOTS, base + ".png"));
      fs.rmSync(mainShot); fs.rmSync(astroShot);
      weight.push({ page: p, view: v, main: m.bytes, astro: a.bytes, mainN: m.urls.length, astroN: a.urls.length, diff: pct, mainErrors: m.errors.length });
      await check("Visual", `${p} ${v}: full-page pixel diff under ${DIFF_FAIL}%`, () => {
        assert(pct <= DIFF_FAIL, `${pct.toFixed(2)}% changed, see shots/${base}.png`);
        return `${pct.toFixed(2)}% changed`;
      });
      await check("Runtime", `${p} ${v}: no errors on astro`, () => { assert(!a.errors.length, a.errors.slice(0, 3).join(" | ")); });
    }
    if (run("preload")) for (const v of Object.keys(VIEWS)) {
      const m = await visitSafe("wk", M, "/", v), a = await visitSafe("wk", A, "/", v);
      weight.push({ page: "/ (WebKit)", view: v, main: m.bytes, astro: a.bytes, mainN: m.urls.length, astroN: a.urls.length, diff: null });
      await check("Preload", `WebKit ${v} with less motion: Home downloads no couple clip`, () => {
        assert(!a.urls.some((u) => u.includes("couple-breath")), "astro fetched the clip");
        assert(a.urls.some((u) => u.includes("couple-still")), "still picture not loaded");
      });
      await check("Runtime", `WebKit / ${v}: no errors on astro`, () => { assert(!a.errors.length, a.errors.slice(0, 3).join(" | ")); });
    }
    if (run("preload")) await check("Preload", "Chromium: Home still plays couple-breath.webm", async () => {
      const a = await visitSafe("cr", A, "/", "desktop"); assert(a.urls.some((u) => u.includes("couple-breath")), "clip not fetched");
    });
    if (run("preload")) await check("Preload", "?join=1 skips Q1 lanes, bottle, cap and labels", async () => {
      const a = await visitSafe("cr", A, "/find-your-scent/?join=1", "phone");
      const bad = a.urls.filter((u) => /quiz-lane-|quiz-bottle-|collection-cap|glass-label-/.test(u));
      assert(!bad.length, "fetched " + bad.join(", "));
      const q = await visitSafe("cr", A, "/find-your-scent/", "phone");
      assert(q.urls.filter((u) => /quiz-lane-/.test(u)).length === 4, "control: normal start did not preload the 4 Q1 lanes");
    });

    /* 2. URL, redirect, sitemap, robots, SEO */
    if (run("seo")) {
    for (const p of PAGES) {
      await check("SEO", `${p}: 200 and same tags as main`, async () => {
        const [ra, rm] = await Promise.all([request(A + p), request(M + p)]);
        assert(ra.status === 200, `astro ${ra.status}`);
        const sa = seoOf(ra.text), sm = seoOf(rm.text);
        const keys = [...new Set([...Object.keys(sa), ...Object.keys(sm)])].filter((k) => sa[k] !== sm[k]);
        assert(!keys.length, "differs: " + keys.map((k) => `${k} [${sm[k]}] vs [${sa[k]}]`).join("; "));
        const missing = ["title", "description", "canonical", "og:title", "og:image", "twitter:card"].filter((k) => !sa[k]);
        assert(!missing.length, "missing on both: " + missing.join(", "));
        assert(sa.jsonld.includes('"@graph"'), "no JSON-LD @graph");
        return `${Object.keys(sa).length} tags`;
      });
    }
    const redirects = [["/quiz", "/find-your-scent/"], ["/quiz/", "/find-your-scent/"], ["/quiz/?from=SS&by=AB12", "/find-your-scent/?from=SS&by=AB12"],
      ["/quiz?join=1", "/find-your-scent/?join=1"], ["/privacy.html", "/privacy/"], ["/terms.html", "/terms/"], ["/privacy.html?x=1", "/privacy/?x=1"], ["/terms.html?x=1", "/terms/?x=1"]];
    for (const [from, to] of redirects) await check("Redirects", `${from} -> 301 ${to}`, async () => {
      const r = await request(A + from, { redirect: "manual" }), loc = new URL(r.headers.get("location") || "", A);
      assert(r.status === 301, `status ${r.status}`); assert(loc.origin === new URL(A).origin, `other host ${loc.origin}`); assert(loc.pathname + loc.search === to, `location ${loc.pathname}${loc.search}`);
    });
    await check("SEO", "/sitemap.xml lists the same 13 URLs", async () => {
      const locs = async (b) => [...(await request(b + "/sitemap.xml")).text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
      const [a, m] = await Promise.all([locs(A), locs(M)]);
      assert(a.length === 13, `${a.length} URLs`); assert(JSON.stringify(a) === JSON.stringify(m), "differs from main");
    });
    await check("SEO", "/robots.txt matches main", async () => {
      const [a, m] = await Promise.all([request(A + "/robots.txt"), request(M + "/robots.txt")]).then((x) => x.map((r) => r.text));
      const norm = (t) => t.replace(/\r\n/g, "\n").trim();   // the main worktree may be checked out with CRLF
      assert(norm(a) === norm(m), "differs");
    });
    for (const [label, b] of [["astro", A], ["main", M]]) await check("SEO", `/#13 lands on Ruby Oba (${label})`, async () => {
      const ctx = await cr.newContext(); const page = await ctx.newPage();
      try { await page.goto(b + "/#13"); await page.waitForURL("**/scents/ruby-oba/**", { timeout: 10000 }); } finally { await ctx.close(); }
    });
    }

    /* 3. Worker + local D1 + email sink */
    if (run("worker")) {
    const q = (sql) => d1(ROOT, ROOT, astroDb, sql);
    const post = (p, body, type = "application/json", headers = {}) => request(A + p, { method: "POST", redirect: "manual", headers: { Origin: A, "Content-Type": type, ...headers }, body });
    const mailsTo = (addr) => sink.mails.filter((m) => [].concat(m.to).includes(addr));
    const lead = (o) => JSON.stringify({ country: "UG", agreed: "I agree", device: "0".repeat(32), ...o });
    // a form in a fresh browser (its own device mark), so the Worker sees a different person's browser each time
    const joinForm = async (url, name, phone, email) => {
      const ctx = await cr.newContext({ viewport: VIEWS.phone }); const page = await ctx.newPage();
      try {
        await page.goto(A + url); await page.fill("#fn", name); await page.fill("#fw", phone); await page.fill("#fe", email);
        const answer = page.waitForResponse((r) => r.url().endsWith("/api/join"), { timeout: 10000 }).then((r) => r.status()).catch(() => "not sent");
        await page.click("#fgo"); const status = await answer; await page.waitForTimeout(300);
        return { status, err: (await page.textContent("#ferr").catch(() => "")) || "" };
      } finally { await ctx.close(); }
    };
    await check("Worker", "?join=1 form in the browser writes a direct lead and sends a welcome with no scent (ticket 02)", async () => {
      const { status } = await joinForm("/find-your-scent/?join=1", "Direct Parity", "772000001", "direct@example.com");
      assert(status === 200, `status ${status}`);
      const row = q("SELECT source, scent, welcome_at FROM people WHERE email='direct@example.com'")[0];
      assert(row && row.scent === null && row.source, "no direct row in D1");
      await sleep(300); const mail = mailsTo("direct@example.com").at(-1), body = mail ? (mail.text || "") : "";
      assert(mail, "no welcome email for the direct joiner");
      assert(/You're on the list, Direct Parity/.test(body) && /find-your-scent\//.test(body) && !/Your match is/.test(body), "welcome is not the no-scent version: " + body.slice(0, 120));
      assert(row.welcome_at, "welcome_at not set");
    });
    await check("Worker", "quiz join writes D1 and sends the welcome email", async () => {
      const r = await post("/api/join", lead({ name: "Quiz Parity", phone: "+256772000002", email: "quiz@example.com", resultScent: "SS", ranked: ["SS"], dislikes: [] }));
      assert(r.status === 200, `status ${r.status}`);
      const row = q("SELECT scent, welcome_at FROM people WHERE email='quiz@example.com'")[0];
      assert(row?.scent === "SS" && row.welcome_at, "D1 row missing or welcome not marked");
      assert(mailsTo("quiz@example.com").some((m) => (m.html || m.text || "").includes("/stop?t=")), "no welcome email (with its stop link) in the sink");
    });
    await check("Worker", "friend join through the share code earns 5K", async () => {
      const code = q("SELECT code FROM people WHERE email='quiz@example.com'")[0].code;
      const r = await post("/api/join", lead({ name: "Friend Parity", phone: "+256772000003", email: "friend@example.com", resultScent: "TO", ranked: ["TO"], dislikes: [], invitedBy: code, device: "1".repeat(32) }));
      assert(r.status === 200, `status ${r.status}`);
      const m = q("SELECT off_next_bottle FROM money_off WHERE email='quiz@example.com'")[0];
      assert(m?.off_next_bottle === 5000, `off_next_bottle ${m?.off_next_bottle}`);
    });
    await check("Worker", "cron sends the money off email", async () => {
      const before = mailsTo("quiz@example.com").length; const r = await request(A + "/cdn-cgi/handler/scheduled");
      assert(r.ok, `status ${r.status}`); assert(mailsTo("quiz@example.com").length > before, "no money off email to the quiz person");
      assert(q("SELECT offer_at FROM people WHERE email='quiz@example.com'")[0]?.offer_at, "offer_at not set");
    });
    await check("Worker", "cron holds the money off email while the welcome has not gone out (ticket 01)", async () => {
      const r = await post("/api/join", lead({ name: "Held Parity", phone: "+256772000004", email: "held@example.com", resultScent: "RO", ranked: ["RO"], dislikes: [], device: "4".repeat(32) }));
      assert(r.status === 200, `status ${r.status}`);
      q("UPDATE people SET welcome_at=NULL, welcome_tries=5 WHERE email='held@example.com'");   // five failed welcomes: the timer has given up on it
      const before = mailsTo("held@example.com").length; await request(A + "/cdn-cgi/handler/scheduled");
      assert(mailsTo("held@example.com").length === before, "money off email sent without a welcome");
      assert(!q("SELECT offer_at FROM people WHERE email='held@example.com'")[0]?.offer_at, "offer_at set");
    });
    await check("Worker", "joining again with a new phone from another browser says how to change it (ticket 03)", async () => {
      const { status, err } = await joinForm("/find-your-scent/?join=1", "Direct Parity", "772000009", "direct@example.com");
      assert(status === 409, `status ${status}`);
      assert(/already on the list with another WhatsApp number/.test(err), `form says: ${err}`);
      assert(q("SELECT phone FROM people WHERE email='direct@example.com'")[0]?.phone === "+256772000001", "phone changed");
    });
    await check("Worker", "doing the quiz with a pop-up joiner's email and a new phone from another browser keeps their number (ticket 03)", async () => {
      const r = await post("/api/join", lead({ name: "Stranger", phone: "+256772000008", email: "direct@example.com", resultScent: "RO", ranked: ["RO"], dislikes: [], device: "8".repeat(32) }));
      assert(r.status === 409, `status ${r.status}`);
      const row = q("SELECT phone, scent FROM people WHERE email='direct@example.com'")[0];
      assert(row?.phone === "+256772000001" && !row.scent, `row now ${JSON.stringify(row)}`);
    });
    await check("Worker", "a join without Origin is accepted from our own pages only (ticket 05)", async () => {
      const raw = (headers, n) => request(A + "/api/join", { method: "POST", headers: { "Content-Type": "application/json", ...headers },
        body: lead({ name: "Origin Parity", phone: `+25677200001${n}`, email: `origin${n}@example.com`, resultScent: "SS", ranked: ["SS"], dislikes: [], device: String(n).repeat(32) }) });
      const same = await raw({ "Sec-Fetch-Site": "same-origin" }, 1), other = await raw({ Origin: "https://example.com" }, 2), cross = await raw({ "Sec-Fetch-Site": "cross-site" }, 3), none = await raw({}, 4);
      assert(same.status === 200, `no Origin, same-origin: ${same.status}`);
      assert(other.status === 403 && cross.status === 403 && none.status === 403, `other site ${other.status}, cross-site ${cross.status}, no headers ${none.status}`);
    });
    await check("Worker", "a foreign number without its code gets a message naming the country (ticket 06)", async () => {
      const { status, err } = await joinForm("/find-your-scent/?join=1", "Abroad Parity", "09171234567", "abroad@example.com");
      assert(status === "not sent", `sent: ${status}`);
      assert(/doesn't look like a Uganda number\. Pick your country, or start with \+ and your country code\./.test(err), `form says: ${err}`);
    });
    // desk and stop go through the real pages in a browser: a hand-set Origin header hid "Origin: null" from no-referrer (19 Dec 2026)
    const browse = async (fn) => { const ctx = await cr.newContext({ viewport: VIEWS.phone }); const page = await ctx.newPage();
      const posts = []; page.on("request", (r) => r.method() === "POST" && posts.push(`${new URL(r.url()).pathname} Origin ${r.headers().origin}`));
      try { return await fn(page, posts); } finally { await ctx.close(); } };
    const submit = async (page, sel) => { await Promise.all([page.waitForResponse((r) => r.request().method() === "POST"), page.click(sel)]); await page.waitForLoadState("load"); await page.waitForTimeout(200); };
    const notRefused = async (page, posts) => { const t = await page.textContent("body"); assert(!t.includes('"error"'), `${t.trim().slice(0, 40)} after ${posts.at(-1)}`); };
    await check("Worker", "/desk sign-in form, magic link, lookup and mark 5K used (browser)", () => browse(async (page, posts) => {
      await page.goto(A + "/desk"); await page.fill("input[name=email]", DESK_EMAIL);
      await submit(page, "button"); await notRefused(page, posts);
      await sleep(300); const mail = mailsTo(DESK_EMAIL).at(-1);
      const link = /https?:\/\/\S+\/desk\/in\?t=[a-f0-9]{32}/.exec(mail?.text || "")?.[0]; assert(link, "no desk link in the sink"); assert(link.startsWith(A + "/"), `desk link is not local: ${link.split("?")[0]}`);   // never follow a link to the live site
      await page.goto(link); await submit(page, "button"); await notRefused(page, posts);
      const id = q("SELECT id FROM people WHERE email='quiz@example.com'")[0].id;
      await page.goto(`${A}/desk?id=${id}`); const look = await page.textContent("body");
      assert(look.includes("Quiz Parity") && look.includes("5K off"), "lookup page missing the person or the 5K");
      await Promise.all([page.waitForURL(/done=5000/, { timeout: 5000 }), page.click("button:has-text('as used')")]);
      assert(q(`SELECT SUM(amount) AS s FROM uses WHERE person_id=${id}`)[0]?.s === 5000, "uses row missing");
    }));
    await check("Worker", "/stop page unsubscribes (browser)", () => browse(async (page, posts) => {
      const t = q("SELECT token FROM people WHERE email='quiz@example.com'")[0].token;
      await page.goto(`${A}/stop?t=${t}`); assert((await page.textContent("body")).includes("Stop ENZIWA messages?"), "confirm page");
      await submit(page, "button"); await notRefused(page, posts);
      assert(q("SELECT stopped_at FROM people WHERE email='quiz@example.com'")[0]?.stopped_at, "stopped_at not set");
    }));
    }

    /* 4. interactive smoke on astro with motion on (the manual checklist covers the look and feel) */
    if (run("interactive")) {
    const interactive = async (view, fn) => { const ctx = await cr.newContext({ viewport: VIEWS[view] }); const page = await ctx.newPage(); const errs = [];
      page.on("pageerror", (e) => errs.push(e.message)); page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
      const reqs = []; page.on("request", (r) => reqs.push(r.url()));
      try { await fn(page, reqs); } finally { await ctx.close(); }
      assert(!errs.length, errs[0]); };   // only after fn passed, so its own failure is the one reported
    await check("Interactive", "Home: frame dive scroll brings the Collection up", () => interactive("desktop", async (page) => {
      await page.goto(A + "/"); await page.waitForTimeout(1500);
      assert(await page.evaluate(() => document.documentElement.classList.contains("frame-on")), "frame dive not on");
      await page.mouse.wheel(0, 4000); await page.waitForTimeout(1500);
      assert(await page.evaluate(() => { const t = document.querySelector("a.tile"); return t && t.getBoundingClientRect().top < innerHeight; }), "Collection not in view");
    }));
    await check("Interactive", "Menu drawer opens", () => interactive("phone", async (page) => {
      await page.goto(A + "/about/"); await page.click("#menuBtn");
      await page.waitForSelector("#menu:not([hidden])", { timeout: 3000 });
    }));
    await check("Interactive", "Collection tile tap: mist reveal, then the scent page", () => interactive("desktop", async (page, reqs) => {
      await page.goto(A + "/collection/"); await page.waitForTimeout(1500);
      const href = await page.getAttribute("a.tile >> nth=0", "href"); await page.click("a.tile >> nth=0");
      await page.waitForURL(new URL(href, A).href, { timeout: 10000 });
      assert(reqs.some((u) => u.includes("sheet-k8-w")), "mist sheets never fetched");
    }));
    await check("Interactive", "Scent: chevron, Live Glass, notes pop-up and Listen", () => interactive("desktop", async (page, reqs) => {
      await page.goto(A + "/scents/sabo-silk/"); await page.waitForTimeout(2000);
      assert(reqs.some((u) => u.includes("glass-bend.webp")), "Live Glass textures not fetched");
      await page.keyboard.press("ArrowRight"); await page.waitForURL("**/scents/tamu-orchard/**", { timeout: 5000 }); await page.waitForTimeout(1200);
      await Promise.all([page.waitForRequest(/-depth\.webp/, { timeout: 5000 }), page.click("#explore")]);   // notes start at once
      await page.waitForTimeout(2200);   // the pop-up opens over 2 s (scenes.js pop.t); a tap mid-opening can miss, as it would for a person
      // click() first waits for the button to hold still, which took over 5 s on a PC without a graphics card (23 Dec 2026, on main too),
      // so the request gets click()'s own 30 s, not a shorter limit that the waiting alone can use up
      await Promise.all([page.waitForRequest(/voice-tamu-orchard\.mp3/, { timeout: 30000 }), page.getByRole("button", { name: /Listen to the description/ }).click()]);
    }));
    // red before the fixes: Collection/Home tap 494-734 ms (cache re-checks, 19 Dec), chevron 642-667 ms (no neighbour preload)
    const flashes = [["collection", "velvet-zawadi"], ["collection", "tamu-orchard"], ["home", "velvet-zawadi"], ["chevron", "tamu-orchard"], ["chevron", "ruby-oba"]];
    for (const [route, slug] of flashes) await check("Interactive", `${route === "chevron" ? "Scent chevron" : route === "home" ? "Home tap" : "Collection tap"} -> ${slug}: no reload flash (300 ms round trip)`, async () => {
      const r = await measureTapFlash(cr, A, { slug, route });
      assert(r.offMs <= TAP_FLASH_LIMIT_MS, `off the scene for ${r.offMs} ms (limit ${TAP_FLASH_LIMIT_MS})`);
      return `${r.offMs} ms off the scene`;
    });
    await check("Interactive", "?popup=1 shows the offer pop-up", () => interactive("phone", async (page) => {
      await page.goto(A + "/?popup=1"); await page.waitForSelector(".offer.in", { timeout: 5000 });
    }));
    }
  } finally {
    await cr?.close(); await wk?.close(); await astro?.stop(); await mainSrv?.stop(); sink?.stop();
    if (results.length) writeReport();
  }
}

main().catch((e) => { console.error("[parity] " + (e.stack || e)); process.exit(1); });
