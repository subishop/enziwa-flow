/**
 * Build-time asset versioning guard (source + dist):
 *   --source  Fails if `src/` or `public/assets/` contains a manual `?v=` tag
 *             or references a literal `img/` or `assets/` file missing from `public/`.
 *   --dist    Verifies every runtime `/img/*` and `/assets/*` URL in `dist/`
 *             HTML attributes, `window.ENZ_ASSETS`, `window.__QUIZ_DATA__`, and
 *             CSS `url(...)` carries `?v=<8-hex>` matching the real SHA-256 of
 *             the file on disk in `dist/`, and that SEO/email URLs stay untagged.
 *
 * With no flag, runs both `--source` and `--dist`.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isSeoUntagged, sha256Short } from "./asset_versions.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_EXT_RE = /\.(js|mjs|ts|css|astro|html|json)$/;
const MANUAL_V_RE = /(?:\.\.\/|\/)?(?:img|assets)\/[^\s"'`)\\]+?\?v=/g;
const CSS_MANUAL_V_RE = /url\(\s*['"]?[^)'"]*\?v=/g;
const STATIC_ASSET_RE =
  /(?<![A-Za-z0-9_])(?:img|assets)\/[A-Za-z0-9_.-]+\.(?:webp|png|jpe?g|webm|mp3|svg|ico|gif|avif|woff2|js|css)(?![A-Za-z0-9_.-])/g;
const CSS_URL_RE = /url\(\s*(['"]?)([^)'"]+)\1\s*\)/g;
const HTML_ATTR_RE = /(?:^|[\s])(?:src|href|poster|data-audio)="([^"]+)"/g;
const HEX8_RE = /^[0-9a-f]{8}$/;

function walkFiles(dir, predicate, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, predicate, out);
    else if (predicate(entry.name, full)) out.push(full);
  }
  return out.sort();
}

function stripComments(text, ext) {
  if (ext === ".json") return text;
  if (ext === ".css") return text.replace(/\/\*[\s\S]*?\*\//g, " ");
  return text
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/(^|[^:\\])\/\/[^\n]*/g, "$1");
}

function readDistHashes(distDir) {
  /** @type {Record<string, string>} */
  const hashes = {};
  for (const sub of ["img", "assets"]) {
    const dir = path.join(distDir, sub);
    if (!fs.existsSync(dir)) continue;
    for (const name of fs.readdirSync(dir).sort()) {
      const full = path.join(dir, name);
      if (!fs.statSync(full).isFile()) continue;
      hashes[`${sub}/${name}`] = sha256Short(fs.readFileSync(full));
    }
  }
  return hashes;
}

/**
 * Validates source files under `src/` and `public/assets/` have no manual `?v=`
 * tags and reference only existing files under `public/`.
 */
export function verifySourceAssets(root = REPO_ROOT) {
  const publicDir = path.join(root, "public");
  const targets = [
    ...walkFiles(path.join(root, "src"), (name) => SOURCE_EXT_RE.test(name)),
    ...walkFiles(path.join(root, "public", "assets"), (name) => SOURCE_EXT_RE.test(name)),
  ];

  const manual = [];
  const missing = [];

  for (const file of targets) {
    const ext = path.extname(file);
    const relFile = path.relative(root, file).replaceAll("\\", "/");
    const text = stripComments(fs.readFileSync(file, "utf8"), ext);

    for (const m of text.matchAll(MANUAL_V_RE)) {
      manual.push(`${relFile}: ${m[0]}`);
    }
    if (ext === ".css") {
      for (const m of text.matchAll(CSS_MANUAL_V_RE)) {
        manual.push(`${relFile}: ${m[0]}`);
      }
      for (const m of text.matchAll(CSS_URL_RE)) {
        const raw = m[2].trim();
        if (/^(?:data:|https?:|#|\/\/)/i.test(raw)) continue;
        const clean = raw.split(/[?#]/, 1)[0];
        const resolved = path.posix.normalize(path.posix.join("assets", clean));
        if (!fs.existsSync(path.join(publicDir, resolved))) {
          missing.push(`${relFile}: ${resolved} (from ${raw})`);
        }
      }
    } else {
      for (const m of text.matchAll(STATIC_ASSET_RE)) {
        const relAsset = m[0];
        if (!fs.existsSync(path.join(publicDir, relAsset))) {
          missing.push(`${relFile}: ${relAsset}`);
        }
      }
    }
  }

  if (manual.length || missing.length) {
    const parts = [];
    if (manual.length) {
      parts.push("Manual ?v= tags found (cache tags are generated automatically):\n  " + [...new Set(manual)].join("\n  "));
    }
    if (missing.length) {
      parts.push("Missing asset files referenced in source:\n  " + [...new Set(missing)].join("\n  "));
    }
    throw new Error(parts.join("\n"));
  }

  return { filesChecked: targets.length };
}

function checkTaggedUrl(rawUrl, pageUrl, distHashes, label, errors) {
  const parsed = new URL(rawUrl, pageUrl);
  if (parsed.origin !== "https://check.local") return;
  if (!/^\/(?:img|assets)\//.test(parsed.pathname)) return;
  const rel = parsed.pathname.slice(1);
  const v = parsed.searchParams.get("v");

  if (isSeoUntagged(rel)) {
    if (v !== null) errors.push(`${label}: SEO/email URL must stay untagged: ${rawUrl}`);
    return;
  }

  const expected = distHashes[rel];
  if (!expected) {
    errors.push(`${label}: missing file in dist/: ${rel} (from ${rawUrl})`);
    return;
  }
  if (!v || !HEX8_RE.test(v)) {
    errors.push(`${label}: missing or invalid ?v= tag on ${rawUrl} (expected ?v=${expected})`);
    return;
  }
  if (v !== expected) {
    errors.push(`${label}: stale ?v=${v} on ${rawUrl} (expected ?v=${expected})`);
  }
}

/**
 * Validates built `dist/` HTML attributes, `window.ENZ_ASSETS`,
 * `window.__QUIZ_DATA__`, and `dist/assets/*.css` `url(...)` references match
 * actual SHA-256 hashes of files in `dist/`.
 */
export function verifyDistAssets(root = REPO_ROOT) {
  const distDir = path.join(root, "dist");
  if (!fs.existsSync(distDir)) {
    throw new Error(`dist/ directory not found at ${distDir}`);
  }
  const distHashes = readDistHashes(distDir);
  const htmlFiles = walkFiles(distDir, (name) => name.endsWith(".html"));
  const cssFiles = walkFiles(path.join(distDir, "assets"), (name) => name.endsWith(".css"));
  const errors = [];

  for (const file of htmlFiles) {
    const relHtml = path.relative(distDir, file).replaceAll("\\", "/");
    const pagePath = relHtml.endsWith("index.html")
      ? "/" + relHtml.slice(0, -"index.html".length)
      : "/" + relHtml;
    const pageUrl = `https://check.local${pagePath}`;
    const rawHtml = fs.readFileSync(file, "utf8");

    const markupOnly = rawHtml
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ");

    for (const m of markupOnly.matchAll(HTML_ATTR_RE)) {
      checkTaggedUrl(m[1], pageUrl, distHashes, relHtml, errors);
    }

    const assetsMatch = /window\.ENZ_ASSETS=(\{[^<]*?\});/.exec(rawHtml);
    if (!assetsMatch) {
      errors.push(`${relHtml}: missing window.ENZ_ASSETS manifest`);
    } else {
      let manifest;
      try {
        manifest = JSON.parse(assetsMatch[1]);
      } catch (err) {
        errors.push(`${relHtml}: invalid window.ENZ_ASSETS JSON (${err.message})`);
        manifest = null;
      }
      if (manifest) {
        for (const [rel, hash] of Object.entries(manifest)) {
          const expected = distHashes[rel];
          if (!expected) errors.push(`${relHtml}: window.ENZ_ASSETS references missing file ${rel}`);
          else if (hash !== expected) {
            errors.push(`${relHtml}: window.ENZ_ASSETS hash mismatch for ${rel} (got ${hash}, expected ${expected})`);
          }
        }
      }
    }

    if (relHtml === "find-your-scent/index.html") {
      const quizMatch = /window\.__QUIZ_DATA__\s*=\s*(\{[^<]*?\});/.exec(rawHtml);
      if (!quizMatch) {
        errors.push(`${relHtml}: missing window.__QUIZ_DATA__`);
      } else {
        let quiz;
        try {
          quiz = JSON.parse(quizMatch[1]);
        } catch (err) {
          errors.push(`${relHtml}: invalid window.__QUIZ_DATA__ JSON (${err.message})`);
          quiz = null;
        }
        if (quiz) {
          for (const [code, s] of Object.entries(quiz.scents || {})) {
            for (const key of ["img", "imgTall", "label"]) {
              if (!s[key]) errors.push(`${relHtml}: quiz scent ${code} missing ${key}`);
              else checkTaggedUrl(s[key], pageUrl, distHashes, `${relHtml} __QUIZ_DATA__.scents.${code}.${key}`, errors);
            }
          }
          for (const [key, val] of Object.entries(quiz.assets || {})) {
            checkTaggedUrl(val, pageUrl, distHashes, `${relHtml} __QUIZ_DATA__.assets.${key}`, errors);
          }
        }
      }
    }
  }

  for (const file of cssFiles) {
    const relCss = path.relative(distDir, file).replaceAll("\\", "/");
    const cssText = stripComments(fs.readFileSync(file, "utf8"), ".css");
    for (const m of cssText.matchAll(CSS_URL_RE)) {
      const raw = m[2].trim();
      if (/^(?:data:|https?:|#|\/\/)/i.test(raw)) continue;
      checkTaggedUrl(raw, `https://check.local/${relCss}`, distHashes, relCss, errors);
    }
  }

  if (errors.length) {
    throw new Error("dist/ asset hash verification failed:\n  " + errors.join("\n  "));
  }

  return { htmlFiles: htmlFiles.length, cssFiles: cssFiles.length, distFiles: Object.keys(distHashes).length };
}

function cli() {
  const args = new Set(process.argv.slice(2));
  const checkSource = args.size === 0 || args.has("--source");
  const checkDist = args.size === 0 || args.has("--dist");

  if (checkSource) {
    const { filesChecked } = verifySourceAssets(REPO_ROOT);
    console.log(`check_asset_versions (--source): OK (${filesChecked} files, no manual ?v= or missing refs)`);
  }
  if (checkDist) {
    const { htmlFiles, cssFiles, distFiles } = verifyDistAssets(REPO_ROOT);
    console.log(`check_asset_versions (--dist): OK (${htmlFiles} HTML, ${cssFiles} CSS, ${distFiles} dist assets verified)`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    cli();
  } catch (err) {
    console.error(err.message || err);
    process.exit(1);
  }
}
