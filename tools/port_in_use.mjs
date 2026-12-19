/**
 * Is something already listening on 127.0.0.1:<port>? A plain TCP connect, so a stuck server that accepts the
 * connection but never answers still counts as taken (an HTTP probe would hang on it, or answer from old code).
 * Used by tools/local_demo.mjs and tests/parity/servers.mjs before they start `wrangler dev`.
 */
import net from "node:net";

export function portInUse(port, host = "127.0.0.1") {
  return new Promise((resolve) => {
    const socket = net.connect({ port, host });
    const done = (taken) => { socket.destroy(); resolve(taken); };
    socket.setTimeout(1000, () => done(true));   // accepted but silent: taken
    socket.once("connect", () => done(true));
    socket.once("error", () => done(false));
  });
}
