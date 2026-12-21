/**
 * Local servers for the parity suite: a `main` worktree and this `astro` checkout, each served by the real
 * Worker under `wrangler dev --local`, plus a loopback email sink standing in for Resend. Nothing here talks
 * to Cloudflare or Resend.
 */
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { portInUse } from "../../tools/port_in_use.mjs";

const WRANGLER_CONFIG = path.join("tools", "priority-list-wrangler.toml");

export function wranglerBin(repoRoot) {
  return path.join(repoRoot, "node_modules", "wrangler", "bin", "wrangler.js");
}

function run(cmd, args, cwd, label) {
  const res = spawnSync(cmd, args, { cwd, encoding: "utf8" });
  if (res.status !== 0) throw new Error(`${label} failed (${res.status}):\n${res.stdout}\n${res.stderr}`);
  return res.stdout;
}

/**
 * A detached worktree of `ref` in `.parity-main/` (gitignored), refreshed on every run. Not in %TEMP%: Windows clean-up
 * emptied it in the middle of a run (19 Dec 2026), and the main Worker then answered 404 to everything.
 */
export function mainWorktree(repoRoot, ref = "main") {
  const dir = path.join(repoRoot, ".parity-main");
  const want = run("git", ["rev-parse", ref], repoRoot, `git rev-parse ${ref}`).trim();
  const isAstro = () => fs.existsSync(path.join(dir, "astro.config.mjs"));
  const hasEntry = () => fs.existsSync(path.join(dir, isAstro() ? path.join("dist", "index.html") : "index.html"));
  const headMatches = () => fs.existsSync(path.join(dir, ".git"))
    && spawnSync("git", ["rev-parse", "HEAD"], { cwd: dir, encoding: "utf8" }).stdout?.trim() === want;
  const intact = () => headMatches() && hasEntry();
  if (fs.existsSync(dir) && !fs.existsSync(path.join(dir, ".git"))) fs.rmSync(dir, { recursive: true, force: true });   // a broken copy
  spawnSync("git", ["worktree", "prune"], { cwd: repoRoot });
  const sameCommit = headMatches();
  if (!fs.existsSync(dir)) run("git", ["worktree", "add", "--detach", dir, ref], repoRoot, `git worktree add ${ref}`);
  else {
    run("git", ["checkout", "--detach", "--force", ref], dir, `git checkout ${ref}`);
    // keep dist/ when HEAD is unchanged so repeated runs against an Astro ref skip rebuilding
    const cleanArgs = sameCommit ? ["clean", "-fd", "-e", ".wrangler", "-e", "dist"] : ["clean", "-fd", "-e", ".wrangler"];
    run("git", cleanArgs, dir, "git clean");   // the main Worker serves the whole worktree root
  }
  if (isAstro() && !hasEntry()) {
    const astroBin = path.join(repoRoot, "node_modules", "astro", "bin", "astro.mjs");
    run(process.execPath, [astroBin, "build"], dir, `astro build (${ref})`);
  }
  if (!intact()) throw new Error(`the ${ref} worktree in ${dir} is not intact`);
  return dir;
}

export function d1Migrate(repoRoot, cwd, persistDir) {
  const args = [wranglerBin(repoRoot), "d1", "migrations", "apply", "DB", "--local", "--force",
    "--config", WRANGLER_CONFIG, "--persist-to", persistDir];
  return run(process.execPath, args, cwd, "wrangler d1 migrations apply");
}

export function d1(repoRoot, cwd, persistDir, sqlOrFile, { file = false } = {}) {
  const args = [wranglerBin(repoRoot), "d1", "execute", "DB", "--local", "--config", WRANGLER_CONFIG,
    "--persist-to", persistDir, "--json", file ? "--file" : "--command", sqlOrFile];
  const out = run(process.execPath, args, cwd, "wrangler d1 execute");
  let rows;
  try { rows = JSON.parse(out)[0]?.results; } catch (e) { throw new Error(`wrangler d1 execute gave no JSON: ${out.slice(0, 200)}`); }
  if (!Array.isArray(rows)) throw new Error(`wrangler d1 execute gave no results: ${out.slice(0, 200)}`);
  return rows;
}

/** Stops a child and everything it started (wrangler runs workerd under it; on Windows kill() alone orphans workerd). */
function killTree(child) {
  if (child.exitCode !== null) return Promise.resolve();
  const gone = new Promise((r) => child.once("exit", r));
  if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
  else child.kill();
  return Promise.race([gone, new Promise((r) => setTimeout(r, 5000))]);
}

/** Starts `wrangler dev --local` in `cwd` and resolves once `/` answers 200. */
export async function startWorker(repoRoot, { cwd, port, inspectorPort, persistDir, vars = {}, log }) {
  const base = `http://127.0.0.1:${port}`;
  // a server left over from an earlier run would answer the readiness probe with old code (or hang it)
  if (await portInUse(port)) throw new Error(`port ${port} is already taken: stop the old wrangler/workerd first`);
  const args = [wranglerBin(repoRoot), "dev", "--local", "--config", WRANGLER_CONFIG, "--persist-to", persistDir,
    "--port", String(port), "--inspector-port", String(inspectorPort), "--ip", "127.0.0.1", "--test-scheduled",
    "--infer-origin-from-routes=false"];   // links built from the request stay local, not houseofenziwa.com
  for (const [k, v] of Object.entries(vars)) args.push("--var", `${k}:${v}`);
  const out = fs.openSync(log, "w");
  const child = spawn(process.execPath, args, { cwd, stdio: ["ignore", out, out] });
  fs.closeSync(out);   // the child keeps its own handle
  const stop = () => killTree(child);
  const end = Date.now() + 90_000;
  while (Date.now() < end) {
    if (child.exitCode !== null) throw new Error(`wrangler dev exited early, see ${log}`);
    try { if ((await fetch(base + "/")).status === 200) return { base, stop }; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  await stop();
  throw new Error(`wrangler dev did not answer on ${base} within 90 s, see ${log}`);
}

/** A loopback stand-in for the Resend API: records every email the Worker sends. */
export function startEmailSink() {
  const mails = [];
  const server = http.createServer((req, res) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      try { mails.push(JSON.parse(Buffer.concat(chunks).toString("utf8"))); } catch { mails.push({ raw: true }); }
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ id: `parity-${mails.length}` }));
    });
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () =>
    resolve({ url: `http://127.0.0.1:${server.address().port}`, mails, stop: () => server.close() })));
}
