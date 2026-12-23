/**
 * Shared content-hash asset versioning for Astro templates, dev middleware,
 * build output, and build/test guards. Plain Node ESM with zero Astro or Vite
 * imports so it can run anywhere under Node 22+.
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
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

/** @type {Map<string, Map<string, { mtimeMs: number, size: number, hash: string, code?: string }>>} */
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

function getJsAsset(dirCache, fullPath, rel, minify) {
  const stat = fs.statSync(fullPath);
  const key = `${fullPath}::${minify ? "min" : "raw"}`;
  const cached = dirCache.get(key);
  if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
    return { hash: cached.hash, code: cached.code };
  }
  const raw = fs.readFileSync(fullPath, "utf8");
  let code = raw;
  if (minify) {
    const res = minifyJs(rel, raw);
    if (res.errors?.length) {
      throw new Error(`JS minification failed for ${rel}: ${res.errors[0].message || res.errors[0]}`);
    }
    code = res.code;
  }
  const hash = sha256Short(Buffer.from(code, "utf8"));
  dirCache.set(key, { mtimeMs: stat.mtimeMs, size: stat.size, hash, code });
  return { hash, code };
}

/**
 * Computes hashes for leaf assets in `public/img/` and `public/assets/`,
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

  for (const sub of ["img", "assets"]) {
    const dir = path.join(resolvedRoot, sub);
    if (!fs.existsSync(dir)) continue;
    const entries = fs.readdirSync(dir).sort();
    for (const name of entries) {
      const full = path.join(dir, name);
      if (!fs.statSync(full).isFile()) continue;
      const rel = `${sub}/${name}`;
      if (sub === "assets" && name.endsWith(".css")) {
        cssFiles.push({ rel, full });
      } else if (sub === "assets" && name.endsWith(".js")) {
        const js = getJsAsset(dirCache, full, rel, minify);
        leafHashes[rel] = js.hash;
        if (minify) rewrittenJs[rel] = js.code;
      } else {
        leafHashes[rel] = getLeafHash(dirCache, full);
      }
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
 * Astro integration that serves rewritten CSS during `astro dev` and writes
 * rewritten CSS into `dist/assets/*.css` on `astro:build:done`.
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
          const match = /^\/(assets\/[^/]+\.css)$/.exec(pathname);
          if (!match) return next();
          try {
            const { rewrittenCss } = computeAssetState(publicDir);
            const cssText = rewrittenCss[match[1]];
            if (cssText === undefined) return next();
            res.statusCode = 200;
            res.setHeader("Content-Type", "text/css; charset=utf-8");
            res.setHeader("Cache-Control", "no-store");
            res.end(req.method === "HEAD" ? undefined : cssText);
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
