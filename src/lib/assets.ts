/**
 * Typed Astro wrapper over `tools/asset_versions.mjs` for stamping `?v=<hash>`
 * URLs and inlining `window.ENZ_ASSETS` manifests at build/dev time.
 * Passes `process.cwd()/public` explicitly because Astro bundles SSR chunks
 * into `dist/.prerender/chunks/`, where `import.meta.url` no longer points at `tools/`.
 */

import path from "node:path";
import { assetUrl as rawAssetUrl, computeAssetState } from "../../tools/asset_versions.mjs";

const PUBLIC_DIR = path.join(process.cwd(), "public");

export function assetUrl(relPath: string, prefix = ""): string {
  return rawAssetUrl(relPath, prefix, PUBLIC_DIR);
}

export function getRuntimeManifest(): Record<string, string> {
  return computeAssetState(PUBLIC_DIR).runtimeManifest;
}

export function getOfferManifest(): Record<string, string> {
  return computeAssetState(PUBLIC_DIR).offerManifest;
}
