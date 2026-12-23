import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import {
  assetVersionsIntegration,
  computeAssetState,
  rewriteCssUrls,
  sha256Short,
} from "../tools/asset_versions.mjs";
import { verifyDistAssets, verifySourceAssets } from "../tools/check_asset_versions.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function makeTempDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function writeFile(target, content) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
}

test("computeAssetState hashes leaf assets and cascades image edits into referencing CSS only", () => {
  const dir = makeTempDir("enziwa-assets-");
  try {
    const pub = path.join(dir, "public");
    writeFile(path.join(pub, "assets", "logo.svg"), "<svg>v1</svg>");
    writeFile(path.join(pub, "img", "bg.webp"), "bg-bytes");
    writeFile(path.join(pub, "img", "offer-sabo-silk.webp"), "offer-desk");
    writeFile(path.join(pub, "img", "offer-sabo-silk-phone.webp"), "offer-phone");
    writeFile(path.join(pub, "assets", "share-home.jpg"), "seo-share");
    writeFile(path.join(dir, "src", "styles", "site.css"), ".logo{mask:url(logo.svg)} .bg{background:url(../img/bg.webp)}");
    writeFile(path.join(dir, "src", "styles", "grid.css"), ".g{background:url(../img/bg.webp)}");

    const before = computeAssetState(pub);
    assert.match(before.hashes["assets/logo.svg"], /^[0-9a-f]{8}$/);
    assert.ok(!("assets/share-home.jpg" in before.runtimeManifest), "SEO share image must be excluded from runtimeManifest");
    assert.equal(Object.keys(before.offerManifest).length, 2);

    writeFile(path.join(pub, "assets", "logo.svg"), "<svg>v2-changed-longer</svg>");
    const after = computeAssetState(pub);

    assert.notEqual(after.hashes["assets/logo.svg"], before.hashes["assets/logo.svg"]);
    assert.notEqual(after.hashes["assets/site.css"], before.hashes["assets/site.css"]);
    assert.equal(after.hashes["assets/grid.css"], before.hashes["assets/grid.css"]);
    assert.equal(
      after.rewrittenCss["assets/site.css"],
      `.logo{mask:url(logo.svg?v=${after.hashes["assets/logo.svg"]})} .bg{background:url(../img/bg.webp?v=${after.hashes["img/bg.webp"]})}`
    );

    writeFile(path.join(dir, "src", "scripts", "site.js"), "/* comment */\nfunction greet(name) { return 'hi ' + name; }\n");
    const min = computeAssetState(pub, { minify: true });
    assert.ok(min.rewrittenJs["assets/site.js"].length < 55, "JS should be minified when minify: true");
    assert.equal(min.hashes["assets/site.js"], sha256Short(min.rewrittenJs["assets/site.js"]));
    assert.ok(!min.rewrittenCss["assets/site.css"].includes(" .bg"), "CSS should be minified when minify: true");
    const misplaced = path.join(pub, "assets", "stray.js");
    writeFile(misplaced, "var a;");
    assert.throws(() => computeAssetState(pub), /stray\.js.*src\/scripts/, "code left in public/assets/ must be refused");
    fs.rmSync(misplaced);
    assert.match(min.rewrittenCss["assets/site.css"], new RegExp(`logo\\.svg\\?v=${min.hashes["assets/logo.svg"]}`));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("a script and the parts it imports are published as one file, and a changed part changes its hash", () => {
  const dir = makeTempDir("enziwa-parts-");
  try {
    const pub = path.join(dir, "public");
    writeFile(path.join(pub, "img", "offer-sabo-silk.webp"), "offer-desk");
    writeFile(path.join(pub, "img", "offer-sabo-silk-phone.webp"), "offer-phone");
    writeFile(path.join(dir, "src", "scripts", "scenes.js"), 'import { NAME } from "./scenes/name.js";\nwindow.shown = NAME;\n');
    writeFile(path.join(dir, "src", "scripts", "scenes", "name.js"), 'export const NAME = "Ruby";\n');
    const run = (state) => { const window = {}; new Function("window", state.rewrittenJs["assets/scenes.js"])(window); return window.shown; };

    const before = computeAssetState(pub, { minify: true });
    assert.equal(run(before), "Ruby");
    assert.deepEqual(Object.keys(before.rewrittenJs), ["assets/scenes.js"], "parts are not published on their own");

    writeFile(path.join(dir, "src", "scripts", "scenes", "name.js"), 'export const NAME = "Sabo Silk";\n');
    const after = computeAssetState(pub, { minify: true });
    assert.equal(run(after), "Sabo Silk");
    assert.notEqual(after.hashes["assets/scenes.js"], before.hashes["assets/scenes.js"]);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("rewriteCssUrls preserves comments, handles quotes/data URIs, and rejects manual ?v= or missing files", () => {
  const hashes = { "assets/logo.svg": "11111111", "img/bg.webp": "22222222" };
  const input =
    "/* url(missing.png) url(../img/bg.webp) */ " +
    ".a{background:url(logo.svg)} " +
    ".b{background:url('../img/bg.webp')} " +
    '.c{background:url("data:image/svg+xml,<svg/>")} ' +
    ".d{background:url(https://example.com/x.png)}";

  const out = rewriteCssUrls(input, "assets/site.css", hashes);
  assert.equal(
    out,
    "/* url(missing.png) url(../img/bg.webp) */ " +
      ".a{background:url(logo.svg?v=11111111)} " +
      ".b{background:url('../img/bg.webp?v=22222222')} " +
      '.c{background:url("data:image/svg+xml,<svg/>")} ' +
      ".d{background:url(https://example.com/x.png)}"
  );

  assert.throws(
    () => rewriteCssUrls(".x{background:url(../img/bg.webp?v=2)}", "assets/site.css", hashes),
    /manual \?v=/
  );
  assert.throws(
    () => rewriteCssUrls(".x{background:url(../img/nope.webp)}", "assets/site.css", hashes),
    /img\/nope\.webp/
  );
});

test("assetVersionsIntegration dev middleware serves rewritten CSS and the scripts", () => {
  const integration = assetVersionsIntegration();
  let middleware;
  integration.hooks["astro:server:setup"]({
    server: {
      middlewares: {
        use(fn) {
          middleware = fn;
        },
      },
    },
  });
  assert.equal(typeof middleware, "function");

  let statusCode = 0;
  let body = "";
  const headers = {};
  let calledNext = false;
  middleware(
    { method: "GET", url: "/assets/site.css?v=12345678" },
    {
      setHeader(k, v) {
        headers[k.toLowerCase()] = v;
      },
      set statusCode(code) {
        statusCode = code;
      },
      end(chunk) {
        body = chunk || "";
      },
    },
    () => {
      calledNext = true;
    }
  );
  assert.equal(calledNext, false);
  assert.equal(statusCode, 200);
  assert.match(headers["content-type"], /text\/css/);
  assert.match(body, /url\(logo\.svg\?v=[0-9a-f]{8}\)/);
  assert.match(body, /url\(\.\.\/img\/hero-pattern\.webp\?v=[0-9a-f]{8}\)/);

  const res = { setHeader: (k, v) => { headers[k.toLowerCase()] = v; }, end: (chunk) => { body = chunk || ""; } };
  middleware({ method: "GET", url: "/assets/site.js" }, res, () => { calledNext = true; });
  assert.equal(calledNext, false);
  assert.match(headers["content-type"], /text\/javascript/);
  assert.equal(body, fs.readFileSync(path.join(repoRoot, "src", "scripts", "site.js"), "utf8"));
});

test("verifySourceAssets passes on the repo and catches manual ?v= and missing files", () => {
  assert.doesNotThrow(() => verifySourceAssets(repoRoot));

  const manualDir = makeTempDir("enziwa-src-manual-");
  const missingDir = makeTempDir("enziwa-src-missing-");
  try {
    writeFile(path.join(manualDir, "public", "img", "a.webp"), "a");
    writeFile(path.join(manualDir, "src", "pages", "index.astro"), '<img src="img/a.webp?v=2">');
    assert.throws(() => verifySourceAssets(manualDir), /Manual \?v=/);

    writeFile(path.join(missingDir, "public", "img", "a.webp"), "a");
    writeFile(path.join(missingDir, "src", "pages", "index.astro"), '<img src="img/ghost.webp">');
    assert.throws(() => verifySourceAssets(missingDir), /img\/ghost\.webp/);
  } finally {
    fs.rmSync(manualDir, { recursive: true, force: true });
    fs.rmSync(missingDir, { recursive: true, force: true });
  }
});

test("verifyDistAssets passes on built dist/ and catches untagged, stale CSS, and stale manifest errors", () => {
  assert.ok(fs.existsSync(path.join(repoRoot, "dist", "index.html")), "run npm run build before this test");
  assert.doesNotThrow(() => verifyDistAssets(repoRoot));

  const makeFixture = (html, css) => {
    const dir = makeTempDir("enziwa-dist-");
    const imgBytes = "img-bytes";
    const imgHash = sha256Short(imgBytes);
    writeFile(path.join(dir, "dist", "img", "pic.webp"), imgBytes);
    writeFile(path.join(dir, "dist", "assets", "site.css"), css(imgHash));
    const cssHash = sha256Short(css(imgHash));
    writeFile(path.join(dir, "dist", "index.html"), html(imgHash, cssHash));
    return dir;
  };

  const dirs = [];
  try {
    const ok = makeFixture(
      (imgHash, cssHash) =>
        `<html><head><link rel="stylesheet" href="assets/site.css?v=${cssHash}"></head>` +
        `<body><img src="img/pic.webp?v=${imgHash}"><script>window.ENZ_ASSETS={"img/pic.webp":"${imgHash}"};</script></body></html>`,
      (imgHash) => `.x{background:url(../img/pic.webp?v=${imgHash})}`
    );
    dirs.push(ok);
    assert.doesNotThrow(() => verifyDistAssets(ok));

    const untaggedHtml = makeFixture(
      (_imgHash, cssHash) =>
        `<html><head><link rel="stylesheet" href="assets/site.css?v=${cssHash}"></head>` +
        `<body><img src="img/pic.webp"><script>window.ENZ_ASSETS={};</script></body></html>`,
      (imgHash) => `.x{background:url(../img/pic.webp?v=${imgHash})}`
    );
    dirs.push(untaggedHtml);
    assert.throws(() => verifyDistAssets(untaggedHtml), /missing or invalid \?v=/);

    const staleHash = makeFixture(
      (imgHash, cssHash) =>
        `<html><head><link rel="stylesheet" href="assets/site.css?v=${cssHash}"></head>` +
        `<body><img src="img/pic.webp?v=deadbeef"><script>window.ENZ_ASSETS={"img/pic.webp":"${imgHash}"};</script></body></html>`,
      (imgHash) => `.x{background:url(../img/pic.webp?v=${imgHash})}`
    );
    dirs.push(staleHash);
    assert.throws(() => verifyDistAssets(staleHash), /stale \?v=deadbeef/);

    const untaggedCss = makeFixture(
      (imgHash, cssHash) =>
        `<html><head><link rel="stylesheet" href="assets/site.css?v=${cssHash}"></head>` +
        `<body><img src="img/pic.webp?v=${imgHash}"><script>window.ENZ_ASSETS={"img/pic.webp":"${imgHash}"};</script></body></html>`,
      () => `.x{background:url(../img/pic.webp)}`
    );
    dirs.push(untaggedCss);
    assert.throws(() => verifyDistAssets(untaggedCss), /site\.css.*missing or invalid \?v=/);

    const staleManifest = makeFixture(
      (imgHash, cssHash) =>
        `<html><head><link rel="stylesheet" href="assets/site.css?v=${cssHash}"></head>` +
        `<body><img src="img/pic.webp?v=${imgHash}"><script>window.ENZ_ASSETS={"img/pic.webp":"00000000"};</script></body></html>`,
      (imgHash) => `.x{background:url(../img/pic.webp?v=${imgHash})}`
    );
    dirs.push(staleManifest);
    assert.throws(() => verifyDistAssets(staleManifest), /window\.ENZ_ASSETS hash mismatch/);
  } finally {
    for (const d of dirs) fs.rmSync(d, { recursive: true, force: true });
  }
});
