/**
 * Build-time check: every image, video and audio address written in the site code carries a ?v= tag.
 *
 * public/_headers lets browsers keep /img/* and /assets/* for an hour (the Collection → Scent flash fix, 19 Dec 2026).
 * A tagged file changes address when its ?v= is bumped, so a new version shows at once; an untagged file replaced in
 * place can show the old copy for up to an hour. New untagged addresses fail the build; the few that must stay
 * untagged are listed in ALLOW with the reason.
 *
 * Only literal addresses are seen (comments stripped). Addresses built in code, such as "img/"+k+".webp?v=3",
 * are not checked: keep their ?v= in the same string.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ALLOW = {
  "assets/icon-180.png": "home-screen icon address, kept identical to production for SEO",
  "assets/icon-512.png": "favicon and JSON-LD logo address, kept identical to production for SEO",
  "img/scent-bottle-${product.slug}.webp": "JSON-LD product image address, kept identical to production for SEO",
  "img/empty-fg.webp": "never fetched: scenes.js swaps in the same 34 bytes inline (EMPTY_FG)",
};
const MEDIA = /(?:img|assets)\/[A-Za-z0-9_./{}$-]+\.(?:webp|png|jpe?g|webm|mp3|svg|ico|gif|avif)(\?v=)?/g;

function files(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) files(p, out);
    else if (/\.(js|mjs|ts|css|astro|html|json)$/.test(e.name)) out.push(p);   // json: the scene sky pictures in src/data/scents.json
  }
  return out;
}
function stripComments(text) {
  return text.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/<!--[\s\S]*?-->/g, " ").replace(/(^|[^:\\])\/\/[^\n]*/g, "$1");
}

const bad = [];
for (const f of [...files(path.join(ROOT, "src")), ...files(path.join(ROOT, "public", "assets"))]) {
  const raw = fs.readFileSync(f, "utf8");
  const text = f.endsWith(".json") ? raw : stripComments(raw);
  for (const m of text.matchAll(MEDIA)) {
    const addr = m[0].replace(/\?v=$/, "");
    if (!m[1] && !(addr in ALLOW)) bad.push(`${path.relative(ROOT, f)}: ${addr}`);
  }
}
if (bad.length) {
  console.error("Asset addresses without ?v= (browsers keep /img and /assets for an hour, see public/_headers):\n  " + [...new Set(bad)].join("\n  ")
    + "\nAdd ?v=1 (bump it whenever the file changes), or list the address in ALLOW in tools/check_asset_versions.mjs with the reason.");
  process.exit(1);
}
console.log("check_asset_versions: every media address carries ?v= (or is allowed)");
