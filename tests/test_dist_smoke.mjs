import assert from "node:assert/strict";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assetsDir = path.join(repoRoot, "public", "assets");
const distDir = path.join(repoRoot, "dist");
const SMOKE_PAGES = ["/", "/collection/", "/scents/tamu-orchard/", "/about/", "/find-your-scent/"];
const UNTAGGED_ICON_PATHS = new Set(["assets/icon-180.png", "assets/icon-512.png"]);

function readDistHashes(root) {
  const hashes = {};
  for (const sub of ["img", "assets"]) {
    const dir = path.join(root, sub);
    if (!fs.existsSync(dir)) continue;
    for (const name of fs.readdirSync(dir)) {
      const full = path.join(dir, name);
      if (!fs.statSync(full).isFile()) continue;
      hashes[`${sub}/${name}`] = crypto.createHash("sha256").update(fs.readFileSync(full)).digest("hex").slice(0, 8);
    }
  }
  return hashes;
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".webm": "video/webm",
  ".mp3": "audio/mpeg",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function startDistServer(root) {
  const server = http.createServer((req, res) => {
    const reqPath = new URL(req.url || "/", "http://127.0.0.1").pathname;
    let filePath = path.join(root, reqPath.endsWith("/") ? path.join(reqPath, "index.html") : reqPath);
    if (!filePath.startsWith(root)) {
      res.writeHead(403).end("Forbidden");
      return;
    }
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404).end("Not found");
      return;
    }
    const type = MIME[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, { "content-type": type });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      resolve({
        base: `http://127.0.0.1:${server.address().port}`,
        close: () => new Promise((r) => server.close(r)),
      });
    });
  });
}

test("public/assets/*.js pass syntax check", () => {
  const jsFiles = fs.readdirSync(assetsDir).filter((f) => f.endsWith(".js")).sort();
  assert.ok(jsFiles.length > 0, "no .js files found in public/assets/");
  for (const name of jsFiles) {
    execFileSync(process.execPath, ["--check", path.join(assetsDir, name)], { stdio: "pipe" });
  }
});

test("built dist/ pages load with zero runtime or console errors and matching ?v= asset hashes", async () => {
  assert.ok(
    fs.existsSync(path.join(distDir, "index.html")),
    "dist/index.html is missing — run `npm run build` before tests/test_dist_smoke.mjs"
  );
  const distHashes = readDistHashes(distDir);
  const server = await startDistServer(distDir);
  let browser;
  try {
    browser = await chromium.launch();
    for (const pagePath of SMOKE_PAGES) {
      const ctx = await browser.newContext({ reducedMotion: "reduce" });
      const page = await ctx.newPage();
      const errors = [];
      const runtimeAssetCount = { n: 0 };
      page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(`console: ${m.text()}`);
      });
      page.on("response", (r) => {
        if (!r.url().startsWith(server.base)) return;
        if (r.status() >= 400) {
          errors.push(`${r.status()} ${r.url().slice(server.base.length)}`);
          return;
        }
        const parsed = new URL(r.url());
        if (!/^\/(?:img|assets)\//.test(parsed.pathname)) return;
        const rel = parsed.pathname.slice(1);
        if (UNTAGGED_ICON_PATHS.has(rel)) return;
        runtimeAssetCount.n++;
        const expected = distHashes[rel];
        const actual = parsed.searchParams.get("v");
        if (!expected || actual !== expected) {
          errors.push(`bad ?v= on ${parsed.pathname}${parsed.search} (expected ?v=${expected || "missing"})`);
        }
      });
      await page.goto(server.base + pagePath, { waitUntil: "load" });
      await page.waitForTimeout(1200);
      await ctx.close();
      assert.ok(runtimeAssetCount.n >= 2, `${pagePath} fetched fewer than 2 runtime assets (${runtimeAssetCount.n})`);
      assert.equal(errors.length, 0, `${pagePath} failed: ${errors[0]}`);
    }
  } finally {
    await browser?.close();
    await server.close();
  }
});
