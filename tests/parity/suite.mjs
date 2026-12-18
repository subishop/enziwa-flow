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
 */
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { d1, mainWorktree, startEmailSink, startWorker } from "./servers.mjs";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = path.join(ROOT, "parity-out");
const SHOTS = path.join(OUT, "shots");
const SLUGS = ["tamu-orchard", "velvet-zawadi", "ruby-oba", "oud-panga", "omeya-dew", "timbila-truffle-royale", "sabo-silk"];
const PAGES = ["/", "/collection/", ...SLUGS.map((s) => `/scents/${s}/`), "/about/", "/privacy/", "/terms/", "/find-your-scent/"];
const VIEWS = { desktop: { width: 1440, height: 900 }, phone: { width: 390, height: 844 } };
const IDLE_MS = 6000;        // after `load`: covers the 1 s offer picture preload and the 2.5 s label warm-up
const DIFF_FLAG = 2;         // percent of pixels changed before a screenshot pair is flagged for a look
const DESK_EMAIL = "demo@example.com";

/* ---------- HTTP: always read the body, retry once on a dropped keep-alive socket ---------- */
async function http(url, opts = {}) {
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
}
function assert(cond, msg) { if (!cond) throw new Error(msg); }
const mb = (n) => (n / 1e6).toFixed(2) + " MB";
const name = (p) => (p === "/" ? "home" : p.replace(/^\/|\/$/g, "").replace(/\//g, "_"));

/* ---------- page visit: requests, bytes, errors, screenshot ---------- */
async function visit(browser, base, pagePath, view, { reducedMotion = "reduce", shot } = {}) {
  const ctx = await browser.newContext({ viewport: VIEWS[view], reducedMotion });
  const page = await ctx.newPage();
  const seen = new Map(); const errors = [];
  const local = (u) => u.startsWith(base);
  page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("response", (r) => { if (local(r.url()) && r.status() >= 400) errors.push(`${r.status()} ${r.url().slice(base.length)}`); });
  page.on("requestfailed", (r) => { const f = r.failure()?.errorText || ""; if (local(r.url()) && !/ERR_ABORTED|cancelled/i.test(f)) errors.push(`failed ${f} ${r.url().slice(base.length)}`); });
  page.on("requestfinished", async (r) => {
    if (!local(r.url())) return;
    try { const s = await r.sizes(); seen.set(r.url(), s.responseBodySize + s.responseHeadersSize); } catch {}
  });
  await page.goto(base + pagePath, { waitUntil: "load" });
  await page.waitForTimeout(IDLE_MS);
  if (shot) await page.screenshot({ path: shot });
  await ctx.close();
  const urls = [...seen.keys()].map((u) => u.slice(base.length));
  return { urls, bytes: [...seen.values()].reduce((a, b) => a + b, 0), errors };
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
  return (100 * changed) / (w * h);
}

/* ---------- SEO extraction ---------- */
function seoOf(html) {
  const dec = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  const o = { title: dec((/<title>([\s\S]*?)<\/title>/.exec(html) || [])[1] || "") };
  for (const m of html.matchAll(/<meta\s+([^>]+)>/g)) {
    const k = /(?:name|property)="([^"]+)"/.exec(m[1]), v = /content="([^"]*)"/.exec(m[1]);
    if (k && v && /^(description|og:|twitter:)/.test(k[1])) o[k[1]] = dec(v[1]);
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
  const mainDir = mainWorktree(ROOT, process.env.PARITY_MAIN_REF || "main");

  // a fresh local D1 for astro, with the desk sign-in seeded
  const astroDb = path.join(OUT, "d1-astro");
  d1(ROOT, ROOT, astroDb, path.join("tools", "priority-list-table.sql"), { file: true });
  d1(ROOT, ROOT, astroDb, `INSERT INTO desk_people (email) VALUES ('${DESK_EMAIL}')`);

  const sink = await startEmailSink();
  const astro = await startWorker(ROOT, { cwd: ROOT, port: 8811, inspectorPort: 9311, persistDir: astroDb, log: path.join(OUT, "wrangler-astro.log"),
    vars: { SITE: "http://127.0.0.1:8811", RESEND_KEY: "parity", RESEND_URL: sink.url, OFFER_AFTER_HOURS: "0" } });
  const live = await startWorker(ROOT, { cwd: mainDir, port: 8812, inspectorPort: 9312, persistDir: path.join(OUT, "d1-main"), log: path.join(OUT, "wrangler-main.log") });
  const A = astro.base, M = live.base;
  console.log(`[parity] astro ${A}  main ${M} (${mainDir})`);

  const cr = await chromium.launch(), wk = await webkit.launch();
  const weight = [];   // {page, view, main, astro}
  try {
    /* 1. screenshots, weight, runtime errors */
    for (const p of PAGES) for (const v of Object.keys(VIEWS)) {
      const base = `${name(p)}_${v}`, ms = path.join(SHOTS, base + "_main.png"), as = path.join(SHOTS, base + "_astro.png");
      const [m, a] = await Promise.all([visit(cr, M, p, v, { shot: ms }), visit(cr, A, p, v, { shot: as })]);   // both branches side by side, half the wait
      const pct = diffShots(ms, as, path.join(SHOTS, base + ".png"));
      fs.rmSync(ms); fs.rmSync(as);
      weight.push({ page: p, view: v, main: m.bytes, astro: a.bytes, mainN: m.urls.length, astroN: a.urls.length, diff: pct, mainErrors: m.errors.length });
      await check("Visual", `${p} ${v}: pixel diff`, () => {
        if (pct > DIFF_FLAG) return `REVIEW ${pct.toFixed(2)}% changed, see shots/${base}.png`;
        return `${pct.toFixed(2)}% changed`;
      });
      await check("Runtime", `${p} ${v}: no errors on astro`, () => { assert(!a.errors.length, a.errors.slice(0, 3).join(" | ")); });
    }
    for (const v of Object.keys(VIEWS)) {
      const [m, a] = await Promise.all([visit(wk, M, "/", v), visit(wk, A, "/", v)]);
      weight.push({ page: "/ (WebKit)", view: v, main: m.bytes, astro: a.bytes, mainN: m.urls.length, astroN: a.urls.length, diff: null });
      await check("Preload", `WebKit ${v}: Home skips couple-breath.webm`, () => {
        assert(!a.urls.some((u) => u.includes("couple-breath")), "astro fetched the clip");
        assert(a.urls.some((u) => u.includes("couple-still")), "still picture not loaded");
      });
      await check("Runtime", `WebKit / ${v}: no errors on astro`, () => { assert(!a.errors.length, a.errors.slice(0, 3).join(" | ")); });
    }
    await check("Preload", "Chromium: Home still plays couple-breath.webm", async () => {
      const a = await visit(cr, A, "/", "desktop"); assert(a.urls.some((u) => u.includes("couple-breath")), "clip not fetched");
    });
    await check("Preload", "?join=1 skips Q1 lanes, bottle, cap and labels", async () => {
      const a = await visit(cr, A, "/find-your-scent/?join=1", "phone");
      const bad = a.urls.filter((u) => /quiz-lane-|quiz-bottle-|collection-cap|glass-label-/.test(u));
      assert(!bad.length, "fetched " + bad.join(", "));
      const q = await visit(cr, A, "/find-your-scent/", "phone");
      assert(q.urls.filter((u) => /quiz-lane-/.test(u)).length === 4, "control: normal start did not preload the 4 Q1 lanes");
    });

    /* 2. URL, redirect, sitemap, robots, SEO */
    for (const p of PAGES) {
      await check("SEO", `${p}: 200 and same tags as main`, async () => {
        const [ra, rm] = await Promise.all([http(A + p), http(M + p)]);
        assert(ra.status === 200, `astro ${ra.status}`);
        const sa = seoOf(ra.text), sm = seoOf(rm.text);
        const keys = [...new Set([...Object.keys(sa), ...Object.keys(sm)])].filter((k) => sa[k] !== sm[k]);
        assert(!keys.length, "differs: " + keys.map((k) => `${k} [${sm[k]}] vs [${sa[k]}]`).join("; "));
        return `${Object.keys(sa).length} tags`;
      });
    }
    const redirects = [["/quiz", "/find-your-scent/"], ["/quiz/", "/find-your-scent/"], ["/quiz/?from=SS&by=AB12", "/find-your-scent/?from=SS&by=AB12"],
      ["/quiz?join=1", "/find-your-scent/?join=1"], ["/privacy.html", "/privacy/"], ["/terms.html", "/terms/"]];
    for (const [from, to] of redirects) await check("Redirects", `${from} -> 301 ${to}`, async () => {
      const r = await http(A + from, { redirect: "manual" }), loc = new URL(r.headers.get("location") || "", A);
      assert(r.status === 301, `status ${r.status}`); assert(loc.pathname + loc.search === to, `location ${loc.pathname}${loc.search}`);
    });
    await check("SEO", "/sitemap.xml lists the same 13 URLs", async () => {
      const locs = async (b) => [...(await http(b + "/sitemap.xml")).text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
      const [a, m] = await Promise.all([locs(A), locs(M)]);
      assert(a.length === 13, `${a.length} URLs`); assert(JSON.stringify(a) === JSON.stringify(m), "differs from main");
    });
    await check("SEO", "/robots.txt matches main", async () => {
      const [a, m] = await Promise.all([http(A + "/robots.txt"), http(M + "/robots.txt")]).then((x) => x.map((r) => r.text));
      const norm = (t) => t.replace(/\r\n/g, "\n").trim();   // the main worktree may be checked out with CRLF
      assert(norm(a) === norm(m), "differs");
    });
    await check("SEO", "/#13 lands on Ruby Oba", async () => {
      const ctx = await cr.newContext(); const page = await ctx.newPage();
      await page.goto(A + "/#13"); await page.waitForURL("**/scents/ruby-oba/**", { timeout: 10000 }); await ctx.close();
    });

    /* 3. Worker + local D1 + email sink */
    const q = (sql) => d1(ROOT, ROOT, astroDb, sql);
    const post = (p, body, type = "application/json") => http(A + p, { method: "POST", redirect: "manual", headers: { Origin: A, "Content-Type": type }, body });
    const lead = (o) => JSON.stringify({ country: "UG", agreed: "I agree", device: "0".repeat(32), ...o });
    await check("Worker", "?join=1 form in the browser writes a direct lead, sends no email", async () => {
      const ctx = await cr.newContext({ viewport: VIEWS.phone }); const page = await ctx.newPage(); const before = sink.mails.length;
      await page.goto(A + "/find-your-scent/?join=1");
      await page.fill("#fn", "Direct Parity"); await page.fill("#fw", "772000001"); await page.fill("#fe", "direct@example.com");
      await page.click("#fgo"); await page.waitForFunction(() => localStorage.getItem("enziwa-joined") === "1", null, { timeout: 10000 }); await ctx.close();
      const row = q("SELECT source, scent FROM people WHERE email='direct@example.com'")[0];
      assert(row && row.scent === null, "no direct row in D1"); await sleep(500); assert(sink.mails.length === before, "an email was sent");
    });
    await check("Worker", "quiz join writes D1 and sends the welcome email", async () => {
      const r = await post("/api/join", lead({ name: "Quiz Parity", phone: "+256772000002", email: "quiz@example.com", resultScent: "SS", ranked: ["SS"], dislikes: [] }));
      assert(r.status === 200, `status ${r.status}`);
      const row = q("SELECT scent, welcome_at FROM people WHERE email='quiz@example.com'")[0];
      assert(row?.scent === "SS" && row.welcome_at, "D1 row missing or welcome not marked");
      assert(sink.mails.some((m) => [].concat(m.to).includes("quiz@example.com")), "no welcome email in the sink");
    });
    await check("Worker", "friend join through the share code earns 5K", async () => {
      const code = q("SELECT code FROM people WHERE email='quiz@example.com'")[0].code;
      const r = await post("/api/join", lead({ name: "Friend Parity", phone: "+256772000003", email: "friend@example.com", resultScent: "TO", ranked: ["TO"], dislikes: [], invitedBy: code, device: "1".repeat(32) }));
      assert(r.status === 200, `status ${r.status}`);
      const m = q("SELECT off_next_bottle FROM money_off WHERE email='quiz@example.com'")[0];
      assert(m?.off_next_bottle === 5000, `off_next_bottle ${m?.off_next_bottle}`);
    });
    await check("Worker", "cron sends the money off email", async () => {
      const before = sink.mails.length; const r = await http(A + "/cdn-cgi/handler/scheduled");
      assert(r.ok, `status ${r.status}`); assert(sink.mails.length > before, "no email from the cron run");
      assert(q("SELECT offer_at FROM people WHERE email='quiz@example.com'")[0]?.offer_at, "offer_at not set");
    });
    await check("Worker", "/desk magic link, lookup and mark 5K used", async () => {
      await post("/desk/login", `email=${encodeURIComponent(DESK_EMAIL)}`, "application/x-www-form-urlencoded");
      const mail = [...sink.mails].reverse().find((m) => [].concat(m.to).includes(DESK_EMAIL));
      const t = /\/desk\/in\?t=([a-f0-9]{32})/.exec(mail?.text || "")?.[1]; assert(t, "no desk link in the sink");
      const inR = await post("/desk/in", `t=${t}`, "application/x-www-form-urlencoded");
      const cookie = (inR.headers.get("set-cookie") || "").split(";")[0]; assert(inR.status === 303 && cookie, `sign-in ${inR.status}`);
      const id = q("SELECT id FROM people WHERE email='quiz@example.com'")[0].id;
      const look = (await http(`${A}/desk?id=${id}`, { headers: { Cookie: cookie } })).text;
      assert(look.includes("Quiz Parity") && look.includes("5K off"), "lookup page missing the person or the 5K");
      const use = await http(A + "/desk/use", { method: "POST", redirect: "manual", headers: { Origin: A, Cookie: cookie, "Content-Type": "application/x-www-form-urlencoded" }, body: `id=${id}&amount=5000` });
      assert(/done=5000/.test(use.headers.get("location") || ""), "not marked used");
      assert(q(`SELECT SUM(amount) AS s FROM uses WHERE person_id=${id}`)[0]?.s === 5000, "uses row missing");
    });
    await check("Worker", "/stop unsubscribes", async () => {
      const t = q("SELECT token FROM people WHERE email='quiz@example.com'")[0].token;
      assert((await http(`${A}/stop?t=${t}`)).text.includes("Stop ENZIWA messages?"), "confirm page");
      assert((await http(`${A}/stop?t=${t}`, { method: "POST" })).status === 200, "POST failed");
      assert(q("SELECT stopped_at FROM people WHERE email='quiz@example.com'")[0]?.stopped_at, "stopped_at not set");
    });

    /* 4. interactive smoke on astro with motion on (the manual checklist covers the look and feel) */
    const live_ = async (view, fn) => { const ctx = await cr.newContext({ viewport: VIEWS[view] }); const page = await ctx.newPage(); const errs = [];
      page.on("pageerror", (e) => errs.push(e.message)); page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
      const reqs = []; page.on("request", (r) => reqs.push(r.url()));
      try { return await fn(page, reqs); } finally { await ctx.close(); assert(!errs.length, errs[0]); } };
    await check("Interactive", "Home: frame dive scroll brings the Collection up", () => live_("desktop", async (page) => {
      await page.goto(A + "/"); await page.waitForTimeout(1500);
      assert(await page.evaluate(() => document.documentElement.classList.contains("frame-on")), "frame dive not on");
      await page.mouse.wheel(0, 4000); await page.waitForTimeout(1500);
      assert(await page.evaluate(() => { const t = document.querySelector("a.tile"); return t && t.getBoundingClientRect().top < innerHeight; }), "Collection not in view");
    }));
    await check("Interactive", "Menu drawer opens", () => live_("phone", async (page) => {
      await page.goto(A + "/about/"); await page.click("#menuBtn"); await page.waitForTimeout(500);
      assert(await page.evaluate(() => !document.getElementById("menu").hidden), "menu still hidden");
    }));
    await check("Interactive", "Collection tile tap: mist reveal, then the scent page", () => live_("desktop", async (page, reqs) => {
      await page.goto(A + "/collection/"); await page.waitForTimeout(1500);
      const href = await page.getAttribute("a.tile >> nth=0", "href"); await page.click("a.tile >> nth=0");
      await page.waitForURL(new URL(href, A).href, { timeout: 10000 });
      assert(reqs.some((u) => u.includes("sheet-k8-w")), "mist sheets never fetched");
    }));
    await check("Interactive", "Scent: chevron, Live Glass, notes pop-up and Listen", () => live_("desktop", async (page, reqs) => {
      await page.goto(A + "/scents/sabo-silk/"); await page.waitForTimeout(2000);
      assert(reqs.some((u) => u.includes("glass-bend.webp")), "Live Glass textures not fetched");
      await page.keyboard.press("ArrowRight"); await page.waitForURL("**/scents/tamu-orchard/**", { timeout: 5000 }); await page.waitForTimeout(1200);
      await page.click("#explore"); await page.waitForTimeout(1500);
      assert(reqs.some((u) => /-depth\.webp/.test(u)), "notes never fetched");
      await page.getByRole("button", { name: /Listen to the description/ }).click(); await page.waitForTimeout(1500);
      assert(reqs.some((u) => /voice-tamu-orchard\.mp3/.test(u)), "voice never fetched");
    }));
    await check("Interactive", "?popup=1 shows the offer pop-up", () => live_("phone", async (page) => {
      await page.goto(A + "/?popup=1"); await page.waitForSelector(".offer.in", { timeout: 5000 });
    }));
  } finally {
    await cr.close(); await wk.close(); astro.stop(); live.stop(); sink.stop();
  }

  /* report */
  const sum = (k, f) => weight.filter(f).reduce((a, w) => a + w[k], 0);
  const lines = ["# Parity report: `main` vs `astro`", "", `Run ${new Date().toISOString()} through \`wrangler dev --local\`. Bytes are local responses (body + headers) from load to ${IDLE_MS / 1000} s idle, no interaction; Google Fonts are not counted.`, "",
    "## Page weight", "", "| Page | View | main | astro | Saved | Requests (main → astro) | Pixel diff |", "|---|---|---:|---:|---:|---:|---:|"];
  for (const w of weight) lines.push(`| \`${w.page}\` | ${w.view} | ${mb(w.main)} | ${mb(w.astro)} | ${w.main ? Math.round(100 * (1 - w.astro / w.main)) : 0}% | ${w.mainN} → ${w.astroN} | ${w.diff == null ? "–" : w.diff.toFixed(2) + "%"} |`);
  const tm = sum("main", () => true), ta = sum("astro", () => true);
  lines.push(`| **All rows** | | **${mb(tm)}** | **${mb(ta)}** | **${Math.round(100 * (1 - ta / tm))}%** | | |`, "");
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

main().catch((e) => { console.error("[parity] " + (e.stack || e)); process.exit(1); });
