/**
 * Shared business constants and asset cache-buster versions for both Astro
 * templates and the Cloudflare Worker. Keep this file plain TypeScript with
 * zero Astro- or Vite-only imports so Wrangler's esbuild bundles it cleanly.
 */

export const PRICE = 100000;
export const VOLUME_ML = 50;
export const CURRENCY_CODE = "UGX";
export const CURRENCY_SHORT = "Ush";
export const FRIEND_OFF = 5000;
export const MOST_OFF = 20000;

export const WHATSAPP = "256773344075";
export const WHATSAPP_DISPLAY = "+256 773 344 075";
export const WHATSAPP_QUESTION_URL =
  `https://wa.me/${WHATSAPP}?text=Hi%20ENZIWA%2C%20I%20have%20a%20question.`;
export const EMAIL = "contact@houseofenziwa.com";
export const SITE_ORIGIN = "https://houseofenziwa.com";
export const LOCATION = "MoTIV, Bugolobi";
export const BODA_RANGE = "4k to 10k Ush";
export const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export const ASSET_V = "70";
export const GRID_V = "44";
export const GRID_JS_V = "45";   // grid.js only: raise it when grid.js changes (GRID_V also tags the bottle pictures, so raising that re-downloads them)
export const BOTTLE_W = 377;
export const BOTTLE_H = 633;

export const SOCIAL: ReadonlyArray<readonly [string, string]> = [
  ["Instagram", "https://www.instagram.com/houseofenziwa"],
  ["TikTok", "https://www.tiktok.com/@houseofenziwa"],
  ["Facebook", "https://www.facebook.com/profile.php?id=61597218041266"],
  ["YouTube", "https://www.youtube.com/@houseofenziwa"],
  ["X", "https://x.com/houseofenziwa"],
  ["Pinterest", "https://www.pinterest.com/houseofenziwa/"],
  ["Threads", "https://www.threads.com/@houseofenziwa"],
];

export function formatK(amount: number): string {
  return `${Math.round(amount / 1000)}K`;
}
