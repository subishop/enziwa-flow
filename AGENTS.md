# enziwa-flow

The ENZIWA website (houseofenziwa.com): an Astro static site served by a Cloudflare Worker that also runs the sign-up list, emails and TJ's `/desk`.

Work and push only the `astro` branch (`git push origin astro:astro`). `live` deploys production on every push and `main` is moved just before it; a person releases to both. The pre-push hook in `.githooks/` refuses both (turn it on with `git config core.hooksPath .githooks`).

- **Setting up a copy, the daily loop, releasing or rolling back:** `docs/agents/getting-started.md`.
- **Adding a feature or changing behaviour:** `docs/agents/codebase-map.md` names the modules and every place each kind of change touches.
