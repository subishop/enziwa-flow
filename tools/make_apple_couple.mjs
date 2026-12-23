/**
 * Makes public/img/couple-breath-apple.mp4, the couple clip for Safari and iPhone, from the original clip with transparency.
 * Left half: the couple on black. Right half: their outline (white = solid). src/scripts/hero/apple-couple.js puts them together.
 * One whole breath, 9.375 s: the last breathed-in frame (96) is held 0.3 s, as coupleTime() in hero.js does for the webm.
 *
 * Needs ffmpeg. The original is in the git history:
 *   git show 67d3d12^:img/couple-breath.webm > couple-original.webm
 *   node tools/make_apple_couple.mjs couple-original.webm
 */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const input = process.argv[2];
if (!input) { console.error("usage: node tools/make_apple_couple.mjs <couple-original.webm>"); process.exit(2); }
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "img", "couple-breath-apple.mp4");
const filter = [
  "[0:v]loop=loop=7:size=1:start=96,setpts=N/24/TB,format=yuva420p,split[a][b]",
  "[b]alphaextract,split[k][m0]", "[a]format=yuv420p,format=gbrp[c0]", "[k]format=gbrp[kk]",
  "[c0][kk]blend=all_mode=multiply,format=gbrp[c]", "[m0]format=gbrp[m]",
  "[c][m]hstack,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
].join(";");
const res = spawnSync("ffmpeg", ["-v", "error", "-y", "-c:v", "libvpx-vp9", "-i", input, "-filter_complex", filter, "-r", "24", "-an",
  "-c:v", "libx264", "-preset", "slow", "-profile:v", "high", "-crf", "27", "-g", "48",   // the libvpx decoder is the one that reads the transparency
  "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv", "-movflags", "+faststart", out], { stdio: "inherit" });
process.exit(res.status ?? 1);
