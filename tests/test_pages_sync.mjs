import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { discoverFixedPages, verifyPagesSync } from "../tools/check_pages_sync.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pagesDir = path.join(repoRoot, "src", "pages");
const realPages = JSON.parse(fs.readFileSync(path.join(repoRoot, "src", "data", "pages.json"), "utf8"));
const realDiscovered = discoverFixedPages(pagesDir);
const realSources = Object.fromEntries(
  realDiscovered.map((d) => [d.path, fs.readFileSync(path.join(pagesDir, d.file), "utf8")])
);

const clonePages = () => structuredClone(realPages);

test("discoverFixedPages finds the 6 fixed Astro pages and ignores sitemap.xml.ts and scents/[slug].astro", () => {
  assert.deepEqual(
    realDiscovered.map((d) => d.path),
    ["", "about/", "collection/", "find-your-scent/", "privacy/", "terms/"]
  );
});

test("verifyPagesSync passes on the real repo files", () => {
  const result = verifyPagesSync({
    pages: realPages,
    discoveredPages: realDiscovered,
    pageSources: realSources,
  });
  assert.equal(result.count, 6);
  assert.equal(result.menuCount, 2);
  assert.equal(result.legalCount, 2);
});

test("verifyPagesSync fails naming the path when src/pages/ has an unregistered fixed page", () => {
  assert.throws(
    () =>
      verifyPagesSync({
        pages: clonePages(),
        discoveredPages: [...realDiscovered, { path: "faq/", file: "faq/index.astro" }],
      }),
    /missing \[faq\/\]/
  );
});

test("verifyPagesSync fails naming the path when pages.json lists a page missing from src/pages/", () => {
  assert.throws(
    () =>
      verifyPagesSync({
        pages: clonePages(),
        discoveredPages: realDiscovered.filter((d) => d.path !== "terms/"),
      }),
    /extra \[terms\/\]/
  );
});

test("verifyPagesSync fails on duplicate id, duplicate path, or non-ascending order", () => {
  const dupId = clonePages();
  dupId[5].id = "privacy";
  assert.throws(() => verifyPagesSync({ pages: dupId, discoveredPages: realDiscovered }), /Duplicate id.*privacy/);

  const dupPath = clonePages();
  dupPath[5].path = "privacy/";
  assert.throws(() => verifyPagesSync({ pages: dupPath, discoveredPages: realDiscovered }), /Duplicate path.*privacy\//);

  const dupOrder = clonePages();
  dupOrder[2].order = 2;
  assert.throws(() => verifyPagesSync({ pages: dupOrder, discoveredPages: realDiscovered }), /Duplicate order/);

  const badOrder = clonePages();
  badOrder[1].order = 3;
  badOrder[2].order = 2;
  assert.throws(() => verifyPagesSync({ pages: badOrder, discoveredPages: realDiscovered }), /strictly ascending/);
});

test("verifyPagesSync fails when Home is not first", () => {
  const reordered = clonePages();
  [reordered[0], reordered[1]] = [reordered[1], reordered[0]];
  reordered[0].order = 1;
  reordered[1].order = 2;
  assert.throws(() => verifyPagesSync({ pages: reordered, discoveredPages: realDiscovered }), /Home.*must be first/);
});

test("verifyPagesSync fails when menu and label are mismatched or beforeScents follows afterScents", () => {
  const menuOnly = clonePages();
  delete menuOnly[3].label;
  assert.throws(() => verifyPagesSync({ pages: menuOnly, discoveredPages: realDiscovered }), /menu and label/);

  const labelOnly = clonePages();
  delete labelOnly[3].menu;
  assert.throws(() => verifyPagesSync({ pages: labelOnly, discoveredPages: realDiscovered }), /menu and label/);

  const badGroupOrder = clonePages();
  badGroupOrder[3].sitemapGroup = "afterScents";
  badGroupOrder[4].sitemapGroup = "beforeScents";
  assert.throws(
    () => verifyPagesSync({ pages: badGroupOrder, discoveredPages: realDiscovered }),
    /beforeScents.*afterScents/
  );
});

test("verifyPagesSync fails when a page path prop drifts from pages.json", () => {
  const driftedSources = {
    ...realSources,
    "about/": realSources["about/"].replace('path="about/"', 'path="story/"'),
  };
  assert.throws(
    () =>
      verifyPagesSync({
        pages: clonePages(),
        discoveredPages: realDiscovered,
        pageSources: driftedSources,
      }),
    /path prop drift.*about/
  );
});

test("verifyPagesSync fails when a menu page current prop drifts from its id", () => {
  const driftedSources = {
    ...realSources,
    "privacy/": realSources["privacy/"].replace('current="privacy"', 'current="policy"'),
  };
  assert.throws(
    () =>
      verifyPagesSync({
        pages: clonePages(),
        discoveredPages: realDiscovered,
        pageSources: driftedSources,
      }),
    /current prop drift.*privacy/
  );
});
