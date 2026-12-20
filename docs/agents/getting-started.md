# Getting started: a working copy, the daily loop, and the release

For an agent (or a person) starting on enziwa-flow on a new machine. Repo: `https://github.com/subishop/enziwa-flow`. All work happens on the `astro` branch.

## 1. Get the copy

First time:

```sh
git clone https://github.com/subishop/enziwa-flow.git
cd enziwa-flow
git checkout astro
git config core.hooksPath .githooks      # turns on the guard that refuses pushes to main and live
npm ci
npx playwright install chromium webkit   # browsers for the tests
```

An existing copy (made before the Astro rebuild, or on `main`): `git fetch origin && git checkout astro && git pull --ff-only origin astro && git config core.hooksPath .githooks && npm ci`. If git refuses because of local changes, stop and show them to a person; they may be work in progress.

Done when `git branch --show-current` prints `astro`, `git config core.hooksPath` prints `.githooks`, and `npm run build` ends with `13 page(s) built` (one more per page you add later). Node 22 is the pinned version (`.node-version`).

## 2. The daily loop

1. Pull: `git pull --ff-only origin astro`.
2. Change the code. `docs/agents/codebase-map.md` says where each kind of change goes.
3. Try it: `npm run demo` serves the whole site with the real Worker at `http://localhost:8787`, a local database, and a local email sink that prints every email in the terminal. Nothing reaches production or real inboxes. Desk sign-in: `demo@example.com`.
4. Check it:
   - `npm run build` (also checks the SQL and the `?v=` tags)
   - `node --test tests/*.mjs`
   - `npm run test:parity`, the full side-by-side suite; slow (about 15 minutes). Run it before a release, or after changing a page, a script in `public/assets/` or the Worker. Report: `parity-out/report.md`.
5. Commit, then push: `git push origin astro:astro`. GitHub runs the `astro checks` (`gh run list --branch astro --limit 1`).

Done when the checks you ran are green and the `astro checks` run on your last commit says `success`.

## 3. Release (a person does this, never an agent)

Production is `live`. Cloudflare builds and deploys it on every push (`npm ci && npm run build`, then `wrangler deploy`). `main` is moved first so it always equals what is live. An agent prepares and verifies; the person runs the two pushes:

1. Agent: `npm run test:parity` green, and `astro checks` green on the commit being released. Note the version at the top of Cloudflare → `enziwa` → Deployments (the rollback target).
2. Person: `git push --no-verify origin astro:main`, then `git push --no-verify origin astro:live`. Both are fast-forwards. Avoid :00, :15, :30 and :45, when the email timer runs.
3. Agent: when the build is green (about a minute), run `npm run check:site -- https://houseofenziwa.com`. **20/20 PASS** means done. A failing page means roll back.
4. Roll back: Cloudflare → `enziwa` → Deployments → `…` on the previous version → Rollback. Instant, no build. Then fix forward on `astro`.

The database is shared by every version, so a rollback loses no sign-ups. A schema change is the exception: see "Database" in the codebase map.
