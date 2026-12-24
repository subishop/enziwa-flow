# Getting started: a working copy, the daily loop, sharing work, and the release

For an agent (or a person) working on enziwa-flow. Repo: `https://github.com/subishop/enziwa-flow`.

Three branches:

- **`main`**: TJ's working branch. Everything released comes from here.
- **`astro`**: Rannie's working branch.
- **`live`**: production. Every push deploys houseofenziwa.com, so only a person pushes it (section 4).

"Your branch" below is `main` when you work for TJ and `astro` when you work for Rannie.

## 1. Get the copy

First time:

```sh
git clone https://github.com/subishop/enziwa-flow.git
cd enziwa-flow
git checkout <your branch>
git config core.hooksPath .githooks      # turns on the guard that refuses pushes to live
npm ci
npx playwright install chromium webkit   # browsers for the tests
```

An existing copy: `git fetch origin && git checkout <your branch> && git pull --ff-only origin <your branch> && git config core.hooksPath .githooks && npm ci`. If git refuses because of local changes, stop and show them to a person; they may be work in progress.

Adding or upgrading a package: run it with npm 10 (`npx -y npm@10 install <package>`), the npm that comes with Node 22 on GitHub and Cloudflare. A lock file written by a newer npm makes their `npm ci` fail.

Node 22 is the pinned version (`.node-version`). Done when `git branch --show-current` prints your branch, `git config core.hooksPath` prints `.githooks`, and `npm run build` ends with `13 page(s) built` (one more per page added later).

## 2. The daily loop

1. Pull: `git pull --ff-only origin <your branch>`.
2. Change the code. `docs/agents/codebase-map.md` says where each kind of change goes.
3. Try it: `npm run demo` serves the whole site with the real Worker at `http://localhost:8787`, a local database, and a local email sink that prints every email in the terminal. Nothing reaches production or real inboxes. Desk sign-in: `demo@example.com`.
4. Check it:
   - `npm run build` (also checks the SQL, the `?v=` tags, scent sync and page sync)
   - `node --test tests/*.mjs`
   - `npm run test:parity`, the full side-by-side suite; slow (about 15 minutes). Run it before a release, or after changing a page, a script in `src/scripts/` or the Worker. Report: `parity-out/report.md`.
   - For fast iteration before the full run, filter groups with `PARITY_ONLY=interactive` (or `visual`, `preload`, `seo`, `worker`), and set `PARITY_MAIN_REF=origin/main` to compare against GitHub's `main`.
   - When diffing or reviewing on `astro`, compare against `origin/main` (local `main` may still point to the pre-Astro snapshot).
5. Commit, then push your branch: `git push origin <your branch>`. Pushing `main` or `astro` deploys nothing. GitHub runs the `astro checks` on both (`gh run list --branch <your branch> --limit 1`).

Done when the checks you ran are green and the `astro checks` run on your last commit says `success`.

## 3. Sharing work between `main` and `astro`

- **Rannie's work into `main`:** open a pull request from `astro` to `main` and merge it with **"Create a merge commit"**. Then bring `astro` level: on `astro`, `git pull origin main` and push.
- **TJ's work into `astro`:** on `astro`, `git pull origin main`, fix any conflicts, run the checks, and push `astro`.

Done when `git log origin/astro..origin/main` is empty (everything on `main` is also on `astro`).

## 4. Release (a person does this, never an agent)

`live` is released from `main` only. Cloudflare builds and deploys it on every push or merge (`npm ci && npm run build`, then `wrangler deploy`). An agent prepares and verifies; a person performs the release:

1. Agent: anything from `astro` that should go out is merged into `main` (section 3); `npm run test:parity` is green on `main`; the `astro checks` run is green on `main`'s last commit. Note the version at the top of Cloudflare → `enziwa` → Deployments: it is the rollback target.
2. Person: if the release adds a new file under `migrations/`, apply it first with `npx wrangler d1 migrations apply enziwa-priority-list --remote --config tools/priority-list-wrangler.toml` (see "Database" in `codebase-map.md`). Avoid :00, :15, :30 and :45, when the email timer runs. Then release in one of two ways (pick one style and stick with it):
   - **Recommended (PR flow):** open a pull request from `main` to `live`, wait for `astro checks` to pass on the PR, and merge it with **"Create a merge commit"** (never squash or rebase).
   - **CLI fast-forward flow:** `git fetch origin`, then `git push --no-verify origin origin/main:live`. This releases `main` as it is on GitHub; `--no-verify` passes the guard on purpose. If git refuses it as "not a fast-forward", stop: `live` has something `main` lacks (note: mixing merge-commit PRs to `live` with CLI fast-forward pushes requires syncing `live` back into `main`).
3. Automatic verification and release notes: when `live` updates, `.github/workflows/live-release.yml` waits for Cloudflare Workers Builds, runs `npm run check:site -- https://houseofenziwa.com` (retrying once if the build is still finishing), and creates a dated GitHub Release (`vYYYY.MM.DD`, or `vYYYY.MM.DD.2` for a second release the same UTC day) with auto-generated PR notes once **20/20 PASS** succeeds. A failing check means roll back.
4. Roll back: Cloudflare → `enziwa` → Deployments → `…` on the previous version → Rollback. Instant, no build. Then fix it on your branch and release again (use GitHub **Releases** to compare the broken tag against the previous healthy tag).

The database is shared by every version, so a rollback loses no sign-ups. A schema change is the exception: see "Database" in the codebase map.

## Adding or updating a package

Use the project's own Node 22 and npm 10, not a newer one. Newer npm can drop entries from `package-lock.json` that `npm ci` on GitHub and Cloudflare needs, and the build then fails there while working here:

```
npx -y -p node@22 -p npm@10 -c "npm install --save-dev <package>"
```
