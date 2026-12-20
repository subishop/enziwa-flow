/**
 * The read-only site check (tools/site_check.mjs), run against a small fake site on 127.0.0.1.
 * The fake serves what houseofenziwa.com serves (pages, sitemap, robots, /desk, pictures and scripts with the
 * one-hour cache header); each test breaks one thing and expects the check to name it.
 * Run: node --test tests/test_site_check.mjs (needs Playwright's Chromium: npx playwright install chromium)
 */
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import http from "node:http";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { checkSite, sitePages } from "../tools/site_check.mjs";

const CLI = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "tools", "site_check.mjs");
const PAGE = (extra = "") => `<!doctype html><html><head><title>t</title><link rel="stylesheet" href="/assets/grid.css?v=1">
<script src="/assets/scenes.js?v=1" defer></script></head><body><img src="/img/bottle.webp" alt="">${extra}</body></html>`;

/** A fake site. `faults` breaks one thing: missing (paths answering 404), noCache, consoleError (paths), postOnLoad (paths). */
async function fakeSite(faults = {}) {
  const posts = [];
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://x"), p = url.pathname;
    if (req.method !== "GET" && req.method !== "HEAD") posts.push(`${req.method} ${p}`);
    const send = (status, type, body, headers = {}) => { res.writeHead(status, { "content-type": type, ...headers }); res.end(body); };
    if ((faults.missing || []).includes(p)) return send(404, "text/plain", "not found");
    const cache = faults.noCache ? {} : { "cache-control": "public, max-age=3600" };
    if (p.startsWith("/img/")) return send(200, "image/webp", "img", cache);
    if (p.startsWith("/assets/")) return send(200, p.endsWith(".css") ? "text/css" : "text/javascript", "/* */", cache);
    if (p === "/sitemap.xml") return send(200, "application/xml", `<urlset><url><loc>https://houseofenziwa.com/</loc></url></urlset>`);
    if (p === "/robots.txt") return send(200, "text/plain", "User-agent: *\nAllow: /\nSitemap: https://houseofenziwa.com/sitemap.xml\n");
    if (p === "/desk") return send(200, "text/html", `<!doctype html><form method="post"><input name="email"><button>Send</button></form>`);
    if (p === "/api/ping") return send(200, "application/json", "{}");
    if (p === "/slow.webp") return;   // never answers, so the page's load event never fires
    if (sitePages().includes(p)) {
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
    // 13 pages (6 fixed + 7 scents), sitemap, robots, /desk, cache, 3 console checks
    assert.ok(result.checks.length >= 13 + 3 + 1 + 3, `only ${result.checks.length} checks`);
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

test("pictures and scripts without the one-hour cache header fail", async () => {
  const site = await fakeSite({ noCache: true });
  try {
    const result = await checkSite(site.base, { log: () => {}, idleMs: 200 });
    assert.deepEqual(failed(result), ["pictures and scripts carry the one-hour cache header"]);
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
  for (const args of [[], ["not a url"], ["ftp://houseofenziwa.com"]]) {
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
  const net = await import("node:net");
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
