/**
 * Build-time guard asserting that `src/data/pages.json` stays in sync with the
 * fixed `.astro` routes in `src/pages/`, keeps valid metadata and ordering, keeps
 * Home first for `tools/site_check.mjs`, and matches each page's `path` prop
 * (and `current` prop for menu pages).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ID_RE = /^[a-z0-9-]+$/;
const PATH_RE = /^[a-z0-9-]+(?:\/[a-z0-9-]+)*\/$/;
const SITEMAP_GROUPS = new Set(["beforeScents", "afterScents"]);
const MENU_GROUPS = new Set(["pages", "legal"]);

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function assertSameSet(actual, expected, label) {
  const actualSet = new Set(actual);
  const expectedSet = new Set(expected);
  const missing = expected.filter((x) => !actualSet.has(x));
  const extra = actual.filter((x) => !expectedSet.has(x));
  if (missing.length || extra.length) {
    const parts = [];
    if (missing.length) parts.push(`missing [${missing.join(", ")}]`);
    if (extra.length) parts.push(`extra [${extra.join(", ")}]`);
    throw new Error(`Pages sync drift in ${label}: ${parts.join("; ")}`);
  }
}

export function discoverFixedPages(pagesDir) {
  const found = [];

  function walk(dir, relDir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const name = entry.name;
      if (name.startsWith("_") || name.includes("[") || name.includes("]")) continue;
      const full = path.join(dir, name);
      const rel = relDir ? `${relDir}/${name}` : name;
      if (entry.isDirectory()) {
        walk(full, rel);
      } else if (entry.isFile() && name.endsWith(".astro")) {
        let routePath;
        if (rel === "index.astro") routePath = "";
        else if (name === "index.astro") routePath = `${relDir}/`;
        else routePath = `${rel.slice(0, -".astro".length)}/`;
        found.push({ path: routePath, file: rel });
      }
    }
  }

  walk(pagesDir, "");
  return found.sort((a, b) => a.path.localeCompare(b.path));
}

export function verifyPagesSync({ pages, discoveredPages, pageSources }) {
  if (!Array.isArray(pages) || pages.length === 0) {
    throw new Error("src/data/pages.json must be a non-empty array");
  }

  const seenIds = new Set();
  const seenPaths = new Set();
  const seenOrders = new Set();
  let prevOrder = 0;
  let sawAfterScents = false;
  let menuCount = 0;
  let legalCount = 0;

  for (const [index, entry] of pages.entries()) {
    if (!entry || typeof entry !== "object") {
      throw new Error(`src/data/pages.json[${index}] must be an object`);
    }
    const { id, path: routePath, order, sitemapGroup, menu, label } = entry;
    const where = typeof id === "string" && id ? `page "${id}"` : `pages.json[${index}]`;

    if (typeof id !== "string" || !ID_RE.test(id)) {
      throw new Error(`Invalid id in ${where}: ${JSON.stringify(id)}`);
    }
    if (seenIds.has(id)) {
      throw new Error(`Duplicate id in src/data/pages.json: "${id}"`);
    }
    seenIds.add(id);

    if (typeof routePath !== "string" || (routePath !== "" && !PATH_RE.test(routePath))) {
      throw new Error(`Invalid path in ${where}: ${JSON.stringify(routePath)}`);
    }
    if (seenPaths.has(routePath)) {
      throw new Error(`Duplicate path in src/data/pages.json: "${routePath}"`);
    }
    seenPaths.add(routePath);

    if (!Number.isInteger(order) || order <= 0) {
      throw new Error(`Invalid order in ${where}: ${JSON.stringify(order)}`);
    }
    if (seenOrders.has(order)) {
      throw new Error(`Duplicate order in src/data/pages.json: ${order}`);
    }
    if (order <= prevOrder) {
      throw new Error(`Order must be strictly ascending in src/data/pages.json (${where}: ${order} after ${prevOrder})`);
    }
    seenOrders.add(order);
    prevOrder = order;

    if (!SITEMAP_GROUPS.has(sitemapGroup)) {
      throw new Error(`Invalid sitemapGroup in ${where}: ${JSON.stringify(sitemapGroup)}`);
    }
    if (sitemapGroup === "afterScents") sawAfterScents = true;
    else if (sawAfterScents) {
      throw new Error(`sitemapGroup "beforeScents" cannot follow "afterScents" (${where})`);
    }

    const hasMenu = menu !== undefined;
    const hasLabel = label !== undefined;
    if (hasMenu !== hasLabel) {
      throw new Error(`menu and label must be set together in ${where}`);
    }
    if (hasMenu) {
      if (!MENU_GROUPS.has(menu)) {
        throw new Error(`Invalid menu in ${where}: ${JSON.stringify(menu)}`);
      }
      if (typeof label !== "string" || label.trim().length === 0) {
        throw new Error(`Invalid label in ${where}: ${JSON.stringify(label)}`);
      }
      if (menu === "pages") menuCount++;
      else legalCount++;
    }
  }

  if (pages[0].path !== "") {
    throw new Error(`Home (path "") must be first in src/data/pages.json for site_check.mjs; found "${pages[0].path}"`);
  }

  assertSameSet(
    pages.map((p) => p.path),
    discoveredPages.map((d) => d.path),
    "src/data/pages.json vs src/pages/"
  );

  if (pageSources) {
    for (const p of pages) {
      const source = pageSources[p.path];
      if (typeof source !== "string") {
        throw new Error(`Missing page source for path "${p.path}" (${p.id})`);
      }
      const pathRe = new RegExp(`\\bpath=["']${escapeRegExp(p.path)}["']`);
      if (!pathRe.test(source)) {
        throw new Error(`Page path prop drift for "${p.id}": expected path="${p.path}"`);
      }
      if (p.menu !== undefined) {
        const currentRe = new RegExp(`\\bcurrent=["']${escapeRegExp(p.id)}["']`);
        if (!currentRe.test(source)) {
          throw new Error(`Page current prop drift for "${p.id}": expected current="${p.id}"`);
        }
      }
    }
  }

  return { count: pages.length, paths: pages.map((p) => p.path), menuCount, legalCount };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const pagesDir = path.join(repoRoot, "src", "pages");
  const pages = JSON.parse(fs.readFileSync(path.join(repoRoot, "src", "data", "pages.json"), "utf8"));
  const discoveredPages = discoverFixedPages(pagesDir);
  const pageSources = Object.fromEntries(
    discoveredPages.map((d) => [d.path, fs.readFileSync(path.join(pagesDir, d.file), "utf8")])
  );
  const { count, menuCount, legalCount } = verifyPagesSync({ pages, discoveredPages, pageSources });
  console.log(`Pages sync OK: ${count} fixed pages match src/pages/ (${menuCount} menu, ${legalCount} legal)`);
}
