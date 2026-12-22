/**
 * The read-only site check (tools/site_check.mjs), run against a small fake site on 127.0.0.1.
 * The fake serves what houseofenziwa.com serves (pages, sitemap, robots, /desk, pictures, scripts and fonts with the
 * expected cache headers); each test breaks one thing and expects the check to name it.
 * Run: node --test tests/test_site_check.mjs (needs Playwright's Chromium: npx playwright install chromium)
 */
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import http from "node:http";
import net from "node:net";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { checkSite } from "../tools/site_check.mjs";

const CLI = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "tools", "site_check.mjs");
// written out by hand (not from the tool), so a wrong address in the tool cannot agree with the fake site
const PAGES = ["/", "/find-your-scent/", "/collection/", "/about/", "/privacy/", "/terms/", "/scents/tamu-orchard/", "/scents/velvet-zawadi/",
  "/scents/ruby-oba/", "/scents/oud-panga/", "/scents/omeya-dew/", "/scents/timbila-truffle-royale/", "/scents/sabo-silk/"];
const PAGE = (extra = "") => `<!doctype html><html><head><title>t</title><link rel="apple-touch-icon" href="/assets/icon-180.png"><link rel="preload" href="/assets/jost-latin.woff2?v=1" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/assets/grid.css?v=1">
<script src="/assets/scenes.js?v=1" defer></script></head><body><img src="/img/bottle.webp?v=1" alt="">${extra}</body></html>`;

/** A fake site. `faults` breaks one thing: missing (paths answering 404), noCache, consoleError, postOnLoad, beacon, slowLoad,
 *  dropOnce (paths whose first request is cut off), drop (paths always cut off). */
async function fakeSite(faults = {}) {
  const posts = [], dropped = new Set();
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://x"), p = url.pathname;
    if (req.method !== "GET" && req.method !== "HEAD") posts.push(`${req.method} ${p}`);
    const send = (status, type, body, headers = {}) => { res.writeHead(status, { "content-type": type, ...headers }); res.end(body); };
    if ((faults.drop || []).includes(p) || ((faults.dropOnce || []).includes(p) && !dropped.has(p))) { dropped.add(p); return req.socket.destroy(); }
    if ((faults.missing || []).includes(p)) return send(404, "text/plain", "not found");
    const isUntagged = p === "/assets/icon-180.png";
    const cache = faults.noCache ? {} : { "cache-control": isUntagged ? "public, max-age=3600" : "public, max-age=31536000, immutable" };
    if (p.startsWith("/img/")) return send(200, "image/webp", "img", cache);
    if (p.startsWith("/assets/")) {
      const type = p.endsWith(".css") ? "text/css" : p.endsWith(".woff2") ? "font/woff2" : p.endsWith(".png") ? "image/png" : "text/javascript";
      return send(200, type, "/* */", cache);
    }
    if (p === "/sitemap.xml") return send(200, "application/xml", `<urlset><url><loc>https://houseofenziwa.com/</loc></url></urlset>`);
    if (p === "/robots.txt") return send(200, "text/plain", "User-agent: *\nAllow: /\nSitemap: https://houseofenziwa.com/sitemap.xml\n");
    if (p === "/desk") return send(200, "text/html", `<!doctype html><form method="post"><input name="email"><button>Send</button></form>`);
    if (p === "/api/ping") return send(200, "application/json", "{}");
    if (p === "/slow.webp") return;   // never answers, so the page's load event never fires
    if (PAGES.includes(p)) {
      let extra = "";
      if ((faults.consoleError || []).includes(p)) extra += `<script>console.error("boom on ${p}")</script>`;
      if ((faults.postOnLoad || []).includes(p)) extra += `<script>fetch("/api/ping", { method: "POST", body: "{}" })</script>`;
      if (faults.beacon) extra += `<script>fetch("/cdn-cgi/rum?", { method: "POST", body: "{}" })</script>`;
      if ((faults.slowLoad || []).includes(p)) extra += `<img src="/slow.webp" alt="">`;
      return send(200, "text/html", PAGE(extra));
    }
    send(404, "text/plain", "not found");
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${server.address().port}`;
  return { base, posts, stop: () => new Promise((r) => { server.closeAllConnections(); server.close(r); }) };
}

const failed = (result) => result.checks.filter((c) => !c.ok).map((c) => c.name);

test("a healthy site passes every check", async () => {
  const site = await fakeSite();
  try {
    const result = await checkSite(site.base, { log: () => {}, idleMs: 200 });
    assert.deepEqual(failed(result), []);
    assert.equal(result.ok, true);
    assert.deepEqual(result.checks.map((c) => c.name), [...PAGES.map((p) => `page ${p}`), "sitemap.xml", "robots.txt", "/desk sign-in page",
      "assets carry the expected cache headers", "no console errors on /", "no console errors on /collection/", "no console errors on /scents/tamu-orchard/"]);
  } finally { await site.stop(); }
});

test("a missing scent page fails, naming the page", async () => {
  const site = await fakeSite({ missing: ["/scents/ruby-oba/"] });
  try {
    const result = await checkSite(site.base, { log: () => {}, idleMs: 200 });
    assert.equal(result.ok, false);
    assert.deepEqual(failed(result), ["page /scents/ruby-oba/"]);
  } finally { await site.stop(); }
});

test("missing sitemap, robots or /desk each fail by name", async () => {
  const site = await fakeSite({ missing: ["/sitemap.xml", "/robots.txt", "/desk"] });
  try {
    const result = await checkSite(site.base, { log: () => {}, idleMs: 200 });
    assert.deepEqual(failed(result), ["sitemap.xml", "robots.txt", "/desk sign-in page"]);
  } finally { await site.stop(); }
});

test("assets without the expected cache headers fail", async () => {
  const site = await fakeSite({ noCache: true });
  try {
    const result = await checkSite(site.base, { log: () => {}, idleMs: 200 });
    assert.deepEqual(failed(result), ["assets carry the expected cache headers"]);
  } finally { await site.stop(); }
});

test("a console error on the Collection fails that page's console check", async () => {
  const site = await fakeSite({ consoleError: ["/collection/"] });
  try {
    const result = await checkSite(site.base, { log: () => {}, idleMs: 200 });
    assert.deepEqual(failed(result), ["no console errors on /collection/"]);
    assert.match(result.checks.find((c) => !c.ok).note, /boom on \/collection\//);
  } finally { await site.stop(); }
});

test("a page that tries to POST is blocked before the request reaches the site, and fails", async () => {
  const site = await fakeSite({ postOnLoad: ["/"] });
  try {
    const result = await checkSite(site.base, { log: () => {}, idleMs: 200 });
    assert.deepEqual(failed(result), ["no console errors on /"]);
    assert.match(result.checks.find((c) => !c.ok).note, /POST .*\/api\/ping/);
    assert.deepEqual(site.posts, []);
  } finally { await site.stop(); }
});

test("a healthy site never receives anything but reads", async () => {
  const site = await fakeSite();
  try {
    await checkSite(site.base, { log: () => {}, idleMs: 200 });
    assert.deepEqual(site.posts, []);
  } finally { await site.stop(); }
});

test("a stopped server fails every check without crashing", async () => {
  const site = await fakeSite();
  await site.stop();
  const result = await checkSite(site.base, { log: () => {}, idleMs: 200 });
  assert.equal(result.ok, false);
  assert.ok(result.checks.length >= 20, `only ${result.checks.length} checks`);
  assert.ok(result.checks.every((c) => !c.ok), "some check passed against a stopped server");
});

test("the command refuses to run without a site address", () => {
  for (const args of [[], ["not a url"], ["ftp://houseofenziwa.com"], ["https://subishop.github.io/enziwa-flow/"]]) {
    const r = spawnSync(process.execPath, [CLI, ...args], { encoding: "utf8" });
    assert.equal(r.status, 2, `args ${JSON.stringify(args)}: exit ${r.status}`);
    assert.match(r.stderr, /usage/);
  }
});

test("the command prints one line per check and exits 1 naming the failure", async () => {
  const site = await fakeSite({ missing: ["/about/"] });
  try {
    const r = await new Promise((resolve) => {
      const child = spawn(process.execPath, [CLI, site.base]);
      let out = ""; child.stdout.on("data", (d) => (out += d)); child.on("exit", (status) => resolve({ status, out }));
    });
    assert.equal(r.status, 1);
    assert.match(r.out, /^FAIL {2}page \/about\/ {2}\(status 404\)$/m);
    assert.match(r.out, /^pass {2}page \/collection\/ {2}\(200\)$/m);
    assert.match(r.out.trim().split("\n").at(-1), /^FAIL {2}1 of \d+ checks: page \/about\/$/);
  } finally { await site.stop(); }
});

test("a site that accepts connections but never answers fails fast, naming it unreachable", async () => {
  const sockets = [];
  const hung = net.createServer((s) => sockets.push(s));   // accepts, never answers
  await new Promise((r) => hung.listen(0, "127.0.0.1", r));
  const started = Date.now();
  try {
    const result = await checkSite(`http://127.0.0.1:${hung.address().port}`, { log: () => {}, idleMs: 200, timeoutMs: 500 });
    assert.equal(result.ok, false);
    assert.ok(result.checks.every((c) => !c.ok), "some check passed against a hung site");
    assert.ok(result.checks.slice(1).every((c) => /unreachable/.test(c.note)), result.checks[1].note);
    assert.ok(Date.now() - started < 5000, `took ${Date.now() - started} ms`);
  } finally { sockets.forEach((s) => s.destroy()); hung.close(); }
});

test("Cloudflare's analytics beacon (POST /cdn-cgi/rum) is answered in the browser, never sent, and not a failure", async () => {
  const site = await fakeSite({ beacon: true });
  try {
    const result = await checkSite(site.base, { log: () => {}, idleMs: 300 });
    assert.deepEqual(failed(result), []);
    assert.deepEqual(site.posts, []);
  } finally { await site.stop(); }
});

test("a scent page whose load event never fires still passes its console check, with a note", async () => {
  const site = await fakeSite({ slowLoad: ["/scents/tamu-orchard/"] });
  try {
    const result = await checkSite(site.base, { log: () => {}, idleMs: 200, timeoutMs: 1000 });
    assert.deepEqual(failed(result), []);
    assert.match(result.checks.find((c) => c.name === "no console errors on /scents/tamu-orchard/").note, /still loading/);
  } finally { await site.stop(); }
});

test("one dropped answer from Home is retried, not reported as an unreachable site", async () => {
  const site = await fakeSite({ dropOnce: ["/"] });
  try {
    const result = await checkSite(site.base, { log: () => {}, idleMs: 200 });
    assert.deepEqual(failed(result), []);
  } finally { await site.stop(); }
});

test("a picture that never answers fails the cache check, naming the picture", async () => {
  const site = await fakeSite({ drop: ["/img/bottle.webp"] });
  try {
    const result = await checkSite(site.base, { log: () => {}, idleMs: 200 });
    const cache = result.checks.find((c) => c.name === "assets carry the expected cache headers");
    assert.equal(cache.ok, false);
    assert.match(cache.note, /\/img\/bottle\.webp/);
  } finally { await site.stop(); }
});
