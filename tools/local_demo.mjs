/**
 * One-command local demo runner for enziwa-flow (strictly local, zero production contact):
 *   1. Builds the static Astro site into dist/ (including the D1 SQL drift check).
 *   2. Initializes a persisted local D1 database by applying migrations from
 *      migrations/ and seeds a demo /desk staff email if desk_people is empty.
 *   3. Starts a local loopback HTTP email sink on 127.0.0.1:9999 that logs all
 *      outgoing emails (welcome, money-off, /desk magic links) to the terminal.
 *   4. Starts `wrangler dev --local` on port 8787 with `--test-scheduled`.
 */

import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { portInUse } from "./port_in_use.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const wranglerConfig = path.join("tools", "priority-list-wrangler.toml");
const persistDir = path.join(".wrangler", "local-demo");
const demoDeskEmail = "demo@example.com";
const emailSinkPort = Number(process.env.DEMO_EMAIL_PORT || 9999);
const webPort = Number(process.env.DEMO_PORT || 8787);

const isWin = process.platform === "win32";
const npmCmd = isWin ? "npm.cmd" : "npm";
const npxCmd = isWin ? "npx.cmd" : "npx";

function runSync(cmd, args, label) {
  console.log(`\n[demo] ${label}...`);
  const res = spawnSync(cmd, args, {
    cwd: repoRoot,
    stdio: "inherit",
    shell: isWin,
  });
  if (res.status !== 0) {
    throw new Error(`${label} failed with exit code ${res.status}`);
  }
}

function startEmailSink(port) {
  const server = http.createServer((req, res) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      let payload = raw;
      try {
        payload = JSON.parse(raw);
      } catch {
        // leave as raw string
      }
      console.log("\n================ LOCAL EMAIL SINK ================");
      console.log(`${req.method} ${req.url}`);
      if (payload && typeof payload === "object") {
        console.log(`To:      ${Array.isArray(payload.to) ? payload.to.join(", ") : payload.to}`);
        console.log(`Subject: ${payload.subject ?? ""}`);
        if (payload.text) console.log(`Text:\n${payload.text}`);
        else if (payload.html) {
          const links = [...String(payload.html).matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
          if (links.length) console.log(`Links:\n  ${links.join("\n  ")}`);
        }
      } else {
        console.log(payload);
      }
      console.log("==================================================\n");
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ id: `local-demo-${Date.now()}` }));
    });
  });

  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", () => {
      console.log(`[demo] Local email sink listening on http://127.0.0.1:${port}`);
      resolve(server);
    });
  });
}

function applyLocalD1Migrations(label) {
  runSync(
    npxCmd,
    [
      "wrangler",
      "d1",
      "migrations",
      "apply",
      "DB",
      "--local",
      "--force",
      "--config",
      wranglerConfig,
      "--persist-to",
      persistDir,
    ],
    label
  );
}

function execLocalD1File(file, label) {
  runSync(
    npxCmd,
    [
      "wrangler",
      "d1",
      "execute",
      "DB",
      "--local",
      "--config",
      wranglerConfig,
      "--persist-to",
      persistDir,
      "--file",
      file,
    ],
    label
  );
}

async function main() {
  for (const [port, what, env] of [[webPort, "site", "DEMO_PORT"], [emailSinkPort, "email sink", "DEMO_EMAIL_PORT"]]) {
    if (await portInUse(port)) throw new Error(`port ${port} (${what}) is already taken by another program, maybe an older demo. Stop it, or pick another port: in PowerShell $env:${env}=<port>; npm run demo`);
  }
  runSync(npmCmd, ["run", "build"], "Building static Astro site + checking SQL sync");

  applyLocalD1Migrations("Applying local D1 migrations");

  const seedFile = path.join(repoRoot, persistDir, "seed-desk.sql");
  fs.mkdirSync(path.dirname(seedFile), { recursive: true });
  fs.writeFileSync(
    seedFile,
    `INSERT OR IGNORE INTO desk_people (email) SELECT '${demoDeskEmail}' WHERE NOT EXISTS (SELECT 1 FROM desk_people);\n`,
    "utf8"
  );

  execLocalD1File(seedFile, `Seeding demo /desk staff email (${demoDeskEmail}) if empty`);

  const sink = await startEmailSink(emailSinkPort);

  console.log(`\n[demo] Starting local Worker at http://localhost:${webPort}/`);
  console.log(`[demo] Seeded /desk email: ${demoDeskEmail}`);
  console.log(`[demo] Trigger cron locally: http://localhost:${webPort}/cdn-cgi/handler/scheduled\n`);

  const child = spawn(
    npxCmd,
    [
      "wrangler",
      "dev",
      "--local",
      "--config",
      wranglerConfig,
      "--persist-to",
      persistDir,
      "--port",
      String(webPort),
      "--test-scheduled",
      "--infer-origin-from-routes=false",   // keep the real localhost address: otherwise the Worker sees houseofenziwa.com (the route) and its email links point at the live site
      "--var",
      `SITE:http://localhost:${webPort}`,
      "--var",
      "RESEND_KEY:local-demo",
      "--var",
      `RESEND_URL:http://127.0.0.1:${emailSinkPort}`,
    ],
    {
      cwd: repoRoot,
      stdio: "inherit",
      shell: isWin,
    }
  );

  const shutdown = () => {
    sink.close();
    child.kill();
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);

  child.on("exit", (code) => {
    sink.close();
    process.exit(code ?? 0);
  });
}

main().catch((err) => {
  console.error("[demo] Error:", err.message || err);
  process.exit(1);
});
