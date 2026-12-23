/**
 * Shared content-hash asset versioning for Astro templates, dev middleware,
 * build output, and build/test guards. Plain Node ESM with zero Astro or Vite
 * imports so it can run anywhere under Node 22+.
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildSync } from "esbuild";
import { transform as transformCss } from "lightningcss";
import { minifySync as minifyJs } from "rolldown/experimental";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const DEFAULT_PUBLIC_DIR = path.join(REPO_ROOT, "public");
const shouldMinifyByDefault = () => process.env.ENZ_MINIFY_ASSETS === "1";

export const SEO_ALLOWLIST = Object.freeze({
  exact: Object.freeze([
    "assets/icon-180.png",
    "assets/icon-512.png",
    "assets/email-logo-cream.png",
    "assets/email-logo-dark.png",
  ]),
  shareImagePattern: /^assets\/share-[a-z0-9-]+\.jpg$/,
});

/**
 * Browser code is written in `src/scripts/` and `src/styles/` and published under `/assets/`, next to the media from
 * `public/assets/`. Returns the source file behind a published `img/...` or `assets/...` path.
 */
export function assetSourcePath(relPath, publicDir = DEFAULT_PUBLIC_DIR) {
  const code = /^assets\/([^/]+\.(js|css))$/.exec(relPath);
  if (!code) return path.join(publicDir, relPath);
  return path.join(publicDir, "..", "src", code[2] === "js" ? "scripts" : "styles", code[1]);
}

/**
 * Every published asset as `{ rel, full }`: its published path and its source file. Subfolders of `src/scripts/` hold
 * parts that a script imports; they are not published on their own.
 */
function listAssets(publicDir) {
  const src = path.join(publicDir, "..", "src");
  const folders = [
    { dir: path.join(publicDir, "img"), sub: "img" },
    { dir: path.join(publicDir, "assets"), sub: "assets", media: true },
    { dir: path.join(src, "scripts"), sub: "assets", ext: ".js" },
    { dir: path.join(src, "styles"), sub: "assets", ext: ".css" },
  ];
  const assets = [];
  for (const { dir, sub, ext, media } of folders) {
    if (!fs.existsSync(dir)) continue;
    for (const name of fs.readdirSync(dir).sort()) {
      const full = path.join(dir, name);
      if (!fs.statSync(full).isFile()) continue;
      if (media && /\.(js|css)$/.test(name)) {
        throw new Error(`${name} is in public/assets/: scripts go in src/scripts/ and styles in src/styles/`);
      }
      if (ext && !name.endsWith(ext)) throw new Error(`${name} does not belong in ${dir}: only ${ext} files`);
      assets.push({ rel: `${sub}/${name}`, full });
    }
  }
  return assets;
}

const SEO_EXACT_SET = new Set(SEO_ALLOWLIST.exact);
const NEVER_FETCHED = new Set(["img/empty-fg.webp"]);
const STATIC_ONLY_RUNTIME_EXCLUDED = new Set([
  "assets/site.js",
  "assets/site.css",
  "assets/framing.js",
  "assets/grid.js",
  "assets/grid.css",
  "assets/hero.js",
  "assets/hero.css",
  "assets/quiz.js",
  "assets/quiz.css",
  "assets/jost-latin.woff2",
  "assets/jost-latin-ext.woff2",
  "assets/logo.svg",
  "assets/our-own-story.mp3",
  "img/about-box-bottle.webp",
  "img/hero-sprayer-mobile.webp",
]);
const STATIC_ONLY_PREFIXES = [
  "img/collection-bottle-",
  "img/collection-plaster",
  "img/quiz-",
];

/**
 * Returns true for assets only referenced statically in HTML/CSS or quiz JSON
 * that do not need entries in `window.ENZ_ASSETS`. Never affects `hashes` or
 * `offerManifest`.
 */
function isRuntimeManifestExcluded(relPath) {
  if (NEVER_FETCHED.has(relPath) || STATIC_ONLY_RUNTIME_EXCLUDED.has(relPath)) return true;
  return STATIC_ONLY_PREFIXES.some((prefix) => relPath.startsWith(prefix));
}
const CSS_TOKEN_RE = /(\/\*[\s\S]*?\*\/)|url\(\s*(['"]?)([^)'"]+)\2\s*\)/g;
const OFFER_KEYS = ["img/offer-sabo-silk.webp", "img/offer-sabo-silk-phone.webp"];

/** @type {Map<string, Map<string, { hash: string, mtimeMs?: number, size?: number, stamp?: string, parts?: string[], code?: string }>>} */
const leafCacheByDir = new Map();

/**
 * Returns true for external/SEO/email asset paths that must stay untagged.
 */
export function isSeoUntagged(relPath) {
  return SEO_EXACT_SET.has(relPath) || SEO_ALLOWLIST.shareImagePattern.test(relPath);
}

/**
 * Returns the first 8 lowercase hex characters of the SHA-256 digest.
 */
export function sha256Short(bufOrStr) {
  return crypto.createHash("sha256").update(bufOrStr).digest("hex").slice(0, 8);
}

/**
 * Rewrites local CSS `url(...)` references to append `?v=<hash>` from
 * `leafHashes`, preserving comments and ignoring `data:`, `http(s):`, `#`.
 * Throws on manual `?v=` tags or missing target assets.
 */
export function rewriteCssUrls(cssText, cssRelPath, leafHashes) {
  const cssDir = path.posix.dirname(cssRelPath);
  return cssText.replace(CSS_TOKEN_RE, (match, comment, quote, rawUrl) => {
    if (comment) return comment;
    const trimmed = rawUrl.trim();
    if (/^(?:data:|https?:|#|\/\/)/i.test(trimmed)) return match;
    if (trimmed.includes("?v=")) {
      throw new Error(`manual ?v= found in ${cssRelPath}: ${trimmed}`);
    }
    const cleanPath = trimmed.split(/[?#]/, 1)[0];
    const resolved = path.posix.normalize(path.posix.join(cssDir, cleanPath));
    const hash = leafHashes[resolved];
    if (!hash) {
      throw new Error(`Missing asset referenced in ${cssRelPath}: ${resolved} (from ${trimmed})`);
    }
    return `url(${quote}${trimmed}?v=${hash}${quote})`;
  });
}

function getLeafHash(dirCache, fullPath) {
  const stat = fs.statSync(fullPath);
  const cached = dirCache.get(fullPath);
  if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
    return cached.hash;
  }
  const hash = sha256Short(fs.readFileSync(fullPath));
  dirCache.set(fullPath, { mtimeMs: stat.mtimeMs, size: stat.size, hash });
  return hash;
}

/**
 * Joins a script and the parts it imports into one plain script, so splitting a file never adds a download.
 * A script with no imports is returned as written. `parts` lists the files the result depends on.
 */
function readScript(fullPath) {
  const raw = fs.readFileSync(fullPath, "utf8");
  if (!/^import\s/m.test(raw)) return { code: raw, parts: [fullPath] };
  const root = path.dirname(fullPath);
  const out = buildSync({
    entryPoints: [fullPath],
    absWorkingDir: root,
    bundle: true,
    write: false,
    metafile: true,
    format: "iife",
    target: "esnext",
    charset: "utf8",
    treeShaking: false,
    tsconfigRaw: {},
    logLevel: "silent",
  });
  return { code: out.outputFiles[0].text, parts: Object.keys(out.metafile.inputs).map((p) => path.join(root, p)) };
}

const fileStamp = (file) => {
  const stat = fs.statSync(file, { throwIfNoEntry: false });
  return stat ? `${file}|${stat.mtimeMs}|${stat.size}` : `${file}|missing`;
};

function getJsAsset(dirCache, fullPath, rel, minify) {
  const key = `${fullPath}::${minify ? "min" : "raw"}`;
  const cached = dirCache.get(key);
  if (cached && cached.stamp === cached.parts.map(fileStamp).join("\n")) {
    return { hash: cached.hash, code: cached.code };
  }
  const { code: joined, parts } = readScript(fullPath);
  let code = joined;
  if (minify) {
    const res = minifyJs(rel, joined);
    if (res.errors?.length) {
      throw new Error(`JS minification failed for ${rel}: ${res.errors[0].message || res.errors[0]}`);
    }
    code = res.code;
  }
  const hash = sha256Short(Buffer.from(code, "utf8"));
  dirCache.set(key, { stamp: parts.map(fileStamp).join("\n"), parts, hash, code });
  return { hash, code };
}

/**
 * Computes hashes for everything published under `/img/` and `/assets/`,
 * rewrites CSS `url(...)` references using leaf hashes, optionally minifies
 * CSS and JS for production builds, and hashes the final bytes so asset edits
 * cascade into stylesheet cache tags.
 */
export function computeAssetState(publicDir = DEFAULT_PUBLIC_DIR, { minify = shouldMinifyByDefault() } = {}) {
  const resolvedRoot = path.resolve(publicDir);
  let dirCache = leafCacheByDir.get(resolvedRoot);
  if (!dirCache) {
    dirCache = new Map();
    leafCacheByDir.set(resolvedRoot, dirCache);
  }

  /** @type {Record<string, string>} */
  const leafHashes = {};
  /** @type {Array<{ rel: string, full: string }>} */
  const cssFiles = [];
  /** @type {Record<string, string>} */
  const rewrittenJs = {};

  for (const { rel, full } of listAssets(resolvedRoot)) {
    if (rel.endsWith(".css")) {
      cssFiles.push({ rel, full });
    } else if (rel.endsWith(".js")) {
      const js = getJsAsset(dirCache, full, rel, minify);
      leafHashes[rel] = js.hash;
      rewrittenJs[rel] = js.code;
    } else {
      leafHashes[rel] = getLeafHash(dirCache, full);
    }
  }

  /** @type {Record<string, string>} */
  const rewrittenCss = {};
  /** @type {Record<string, string>} */
  const cssHashes = {};
  for (const { rel, full } of cssFiles) {
    const rawCss = fs.readFileSync(full, "utf8");
    let rewritten = rewriteCssUrls(rawCss, rel, leafHashes);
    if (minify) {
      rewritten = Buffer.from(
        transformCss({ filename: rel, code: Buffer.from(rewritten, "utf8"), minify: true }).code
      ).toString("utf8");
    }
    rewrittenCss[rel] = rewritten;
    cssHashes[rel] = sha256Short(Buffer.from(rewritten, "utf8"));
  }

  /** @type {Record<string, string>} */
  const hashes = {};
  for (const rel of [...Object.keys(leafHashes), ...Object.keys(cssHashes)].sort()) {
    hashes[rel] = rel in cssHashes ? cssHashes[rel] : leafHashes[rel];
  }

  /** @type {Record<string, string>} */
  const runtimeManifest = {};
  for (const [rel, hash] of Object.entries(hashes)) {
    if (isSeoUntagged(rel) || isRuntimeManifestExcluded(rel)) continue;
    runtimeManifest[rel] = hash;
  }

  /** @type {Record<string, string>} */
  const offerManifest = {};
  for (const key of OFFER_KEYS) {
    if (!hashes[key]) {
      throw new Error(`Missing offer pop-up asset in ${resolvedRoot}: ${key}`);
    }
    offerManifest[key] = hashes[key];
  }

  return { hashes, rewrittenCss, rewrittenJs, runtimeManifest, offerManifest };
}

/**
 * Formats `${prefix}${relPath}?v=${hash}` using the computed content hash.
 */
export function assetUrl(relPath, prefix = "", publicDir = DEFAULT_PUBLIC_DIR) {
  const hash = computeAssetState(publicDir).hashes[relPath];
  if (!hash) {
    throw new Error(`Unknown asset in assetUrl(): ${relPath}`);
  }
  return `${prefix}${relPath}?v=${hash}`;
}

/**
 * Astro integration that publishes `src/scripts/` and `src/styles/` under
 * `/assets/`: served during `astro dev`, written into `dist/assets/` on
 * `astro:build:done`.
 */
export function assetVersionsIntegration(publicDir = DEFAULT_PUBLIC_DIR) {
  return {
    name: "enziwa-asset-versions",
    hooks: {
      "astro:config:setup"({ command }) {
        if (command === "build") process.env.ENZ_MINIFY_ASSETS = "1";
        else delete process.env.ENZ_MINIFY_ASSETS;
      },
      "astro:server:setup"({ server }) {
        server.middlewares.use((req, res, next) => {
          if (req.method !== "GET" && req.method !== "HEAD") return next();
          const pathname = (req.url || "").split("?", 1)[0];
          const match = /^\/(assets\/[^/]+\.(css|js))$/.exec(pathname);
          if (!match) return next();
          try {
            const { rewrittenCss, rewrittenJs } = computeAssetState(publicDir);
            const text = match[2] === "css" ? rewrittenCss[match[1]] : rewrittenJs[match[1]];
            if (text === undefined) return next();
            res.statusCode = 200;
            res.setHeader("Content-Type", `text/${match[2] === "css" ? "css" : "javascript"}; charset=utf-8`);
            res.setHeader("Cache-Control", "no-store");
            res.end(req.method === "HEAD" ? undefined : text);
          } catch (err) {
            next(err);
          }
        });
      },
      "astro:build:done"({ dir }) {
        const outDir = fileURLToPath(dir);
        const { rewrittenCss, rewrittenJs } = computeAssetState(publicDir, { minify: true });
        for (const [rel, text] of [...Object.entries(rewrittenCss), ...Object.entries(rewrittenJs)]) {
          const target = path.join(outDir, rel);
          fs.mkdirSync(path.dirname(target), { recursive: true });
          fs.writeFileSync(target, text, "utf8");
        }
      },
    },
  };
}
