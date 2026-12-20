# enziwa-flow

The ENZIWA website (houseofenziwa.com): an Astro static site served by a Cloudflare Worker that also runs the sign-up list, emails and TJ's `/desk`.

Branches: TJ works on `main`, Rannie on `astro`, and `live` is production (every push to it deploys). Work on the branch of the person you work for, and never push `live`: a person releases. The pre-push hook in `.githooks/` refuses `live` (turn it on with `git config core.hooksPath .githooks`).

- **Setting up a copy, the daily loop, sharing work between `main` and `astro`, releasing or rolling back:** `docs/agents/getting-started.md`.
- **Adding a feature or changing behaviour:** `docs/agents/codebase-map.md` names the modules and every place each kind of change touches.
