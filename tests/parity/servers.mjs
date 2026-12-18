/**
 * Local servers for the parity suite: a `main` worktree and this `astro` checkout, each served by the real
 * Worker under `wrangler dev --local`, plus a loopback email sink standing in for Resend. Nothing here talks
 * to Cloudflare or Resend.
 */
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

const WRANGLER_CONFIG = path.join("tools", "priority-list-wrangler.toml");

export function wranglerBin(repoRoot) {
  return path.join(repoRoot, "node_modules", "wrangler", "bin", "wrangler.js");
}

function run(cmd, args, cwd, label) {
  const res = spawnSync(cmd, args, { cwd, encoding: "utf8" });
  if (res.status !== 0) throw new Error(`${label} failed (${res.status}):\n${res.stdout}\n${res.stderr}`);
  return res.stdout;
}

/** A detached worktree of `ref` in the temp folder, refreshed on every run. */
export function mainWorktree(repoRoot, ref = "main") {
  const dir = path.join(os.tmpdir(), "enziwa-parity-main");
  if (!fs.existsSync(path.join(dir, ".git"))) {
    spawnSync("git", ["worktree", "prune"], { cwd: repoRoot });
    run("git", ["worktree", "add", "--detach", dir, ref], repoRoot, `git worktree add ${ref}`);
  } else {
    run("git", ["checkout", "--detach", "--force", ref], dir, `git checkout ${ref}`);
  }
  return dir;
}

export function d1(repoRoot, cwd, persistDir, sqlOrFile, { file = false } = {}) {
  const args = [wranglerBin(repoRoot), "d1", "execute", "DB", "--local", "--config", WRANGLER_CONFIG,
    "--persist-to", persistDir, "--json", file ? "--file" : "--command", sqlOrFile];
  const out = run(process.execPath, args, cwd, "wrangler d1 execute");
  try { return JSON.parse(out)[0]?.results ?? []; } catch { return []; }
}

/** Starts `wrangler dev --local` in `cwd` and resolves once `/` answers 200. */
export async function startWorker(repoRoot, { cwd, port, inspectorPort, persistDir, vars = {}, log }) {
  const args = [wranglerBin(repoRoot), "dev", "--local", "--config", WRANGLER_CONFIG, "--persist-to", persistDir,
    "--port", String(port), "--inspector-port", String(inspectorPort), "--ip", "127.0.0.1", "--test-scheduled"];
  for (const [k, v] of Object.entries(vars)) args.push("--var", `${k}:${v}`);
  const out = fs.openSync(log, "w");
  const child = spawn(process.execPath, args, { cwd, stdio: ["ignore", out, out] });
  const base = `http://127.0.0.1:${port}`;
  const end = Date.now() + 90_000;
  while (Date.now() < end) {
    if (child.exitCode !== null) throw new Error(`wrangler dev exited early, see ${log}`);
    try { if ((await fetch(base + "/")).status === 200) return { base, stop: () => child.kill() }; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  child.kill();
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
