# Codebase map: the modules and where each kind of change goes

Read this before adding a feature. It names each **module** (an interface plus the code behind it), what a caller must know to use it, and every place a given kind of change touches. The README's file map (section 3) describes the site before the Astro rebuild; where the two disagree, this file is right.

## The shape

```
 visitor ──► houseofenziwa.com ──► Worker "enziwa"  (src/worker/priority-list-worker.js)
                                    ├─ /api/*, /stop, /desk ─► Worker code ─► D1 database ─► Resend (email)
                                    ├─ every 15 min (cron) ──► Worker code: retries welcomes, sends money off emails
                                    └─ everything else ──────► static files in dist/  (built by Astro from src/ + public/)
```

Astro runs only at build time. It renders `src/` into plain HTML in `dist/`, publishes `src/scripts/` and `src/styles/` under `/assets/` (minified; a script that imports parts is joined into one file), and copies `public/` (media and serving rules, no code) as is. No page is rendered per request. Front-end behaviour is plain JavaScript files in `src/scripts/`, one `<script>` each. Astro was chosen over Next.js because it ships no JavaScript runtime and leaves the hand-tuned scripts as they are, and nothing needs rendering per request (the Free plan allows 10 ms of CPU per request).

## Modules

| Module | Files | Interface: what a caller must know |
|---|---|---|
| **Scent data** | `src/data/scents.json`, schema in `src/content.config.ts` | One entry per scent, keyed by a two-letter code (`TO`, `VZ`, …): number, name, slug, description, notes, colours, order on the wall and the grid, share picture, pop-up `tease`, glass bottle `juice` and `body`, quiz `trait` and `line`, and scene skies `sky` / `skyTall`. Pages read it with `getCollection("scents")`; the Worker imports the JSON. The schema fails the build on a bad entry. |
| **Scene framing** | `src/data/scene-frames.mjs` | How each scent's picture is framed, keyed by slug; the fields are explained at the top of the file. `BaseLayout` passes each entry to the scripts as `frame` on `window.ENZ_SCENTS`. `scenes.js`, `grid.js` and `hero.js` all read it, so a number changes in one place. `check_scent_sync.mjs` fails the build on a missing scent or a name size that differs from its outline. |
| **Scene placing** | `src/scripts/framing.js`, test in `tests/test_framing.mjs` | `ENZ.framing`: plain functions from a scent's frame and a screen size to where the picture and name go (`place`, then `top`, `left`, `nameTop`, `nameWidth`; `drift` for parallax). Reads nothing from the page and draws nothing. `BaseLayout` loads it before `hero.js`, `scenes.js` and `grid.js`, which all use it. Change how scenes are framed here, never in those three. |
| **Business constants** | `src/data/site.ts` | Price, money off (`FRIEND_OFF`, `MOST_OFF`), contact details, and location. Shared by the pages and the Worker, so it stays plain TypeScript with no Astro imports. |
| **Pages** | `src/data/pages.json`, `src/pages/**`, `src/layouts/BaseLayout.astro`, `src/components/*` | `src/data/pages.json` is the single list of the six fixed pages (`id`, `path`, `order`, `sitemapGroup`, optional `menu`/`label`), validated by `src/content.config.ts` and guarded against `src/pages/` by `tools/check_pages_sync.mjs`; `sitemap.xml.ts`, `TopbarAndMenu.astro`, `tools/site_check.mjs`, and `tests/parity/suite.mjs` all read it. Each page is `BaseLayout` with a title, description, path and share picture. Flags pick the scripts: `includeScenes` (scent scenes), `includeGrid` (Collection grid). `SeoHead` writes the meta tags and JSON-LD; `TopbarAndMenu` is the top bar and the menu. Scent pages come from `src/pages/scents/[slug].astro`, one per scent entry. |
| **Front-end scripts** | `src/scripts/site.js`, `scenes.js`, `grid.js`, `hero.js` (+ their `.css` in `src/styles/`) | `site.js` loads on every page: the site root (`ENZ.ROOT`), content-hash asset resolver (`ENZ.url()`, backed by `window.ENZ_ASSETS`), the one call-to-action setting (`CTA`: `"list"` until the January release, then `"order"`), the menu, the offer pop-up (`offerPop`) and WhatsApp buttons. `scenes.js` is the scent scene engine (WebGL glass, the wheel, the frame dive); pages tell it what they are with `data-page` / `data-scent` on `<body>`. `grid.js` is the Collection grid and the tap-into-a-scent transition; `hero.js` is the Home hero. They all read scent facts from `window.ENZ_SCENTS`, which `BaseLayout` writes from `scents.json` before `site.js` (`{ n, slug }` on text/quiz pages, or the full facts plus `frame` on pages with `includeScenes` or `includeGrid`). |
| **Quiz and join form** | `src/pages/find-your-scent/index.astro` (page and `STATEMENTS`), `src/scripts/quiz.js` (questions, points, result, form) | Questions and their points per scent code, the result, then the form, which posts JSON to `/api/join`. `?join=1` skips the quiz (a "direct" join: no scent; one welcome email that invites the quiz). `?from=XX&by=CODE` is a friend's share link. |
| **Worker** | `src/worker/priority-list-worker.js`, config `tools/priority-list-wrangler.toml` | Routes `POST /api/join`, `/stop`, `/desk` (TJ's sales page, sign-in by email link to addresses in `desk_people`), and the cron. POSTs must come from our own pages: `fromOurPages()` checks `Origin`, or `Sec-Fetch-Site: same-origin` when a privacy tool removed it. Emails go through `send()` to Resend; `welcome()` and `offer()` build them. Secret `RESEND_KEY` lives in Cloudflare, never in a file. |
| **Database** | `migrations/` (baseline `migrations/0001_initial.sql`) | Numbered D1 SQL migrations configured via `migrations_dir = "../migrations"` in `tools/priority-list-wrangler.toml` and guarded by `tools/check_sql_sync.mjs`. Tables `people`, `uses`, `desk_people`, `desk_keys`, `settings`; views `friends` and `money_off`. |
| **Serving rules** | `public/_headers`, `public/_redirects`, `public/robots.txt`, `src/pages/sitemap.xml.ts` | One-year browser cache on `/img/*` and `/assets/*` (one hour for share pictures, icons and email logos); old-address redirects; the sitemap list. |
| **Media pipeline** | `tools/optimize_images.py`, `make_sheets.py`, `cut_note.py`; files in `public/img/` | Makes the `.webp` pictures and the mist sprite sheets. Content-hash `?v=<8-hex>` tags are added automatically at build/dev time by `tools/asset_versions.mjs` and verified in source and `dist/` by `tools/check_asset_versions.mjs`. |
| **Checks** | `tests/parity/`, `tests/test_*.mjs`, `tests/test_*.py`, `tools/check_*.mjs`, `tools/site_check.mjs` | Parity suite (real Worker, local D1, email sink, browsers); unit tests; build-time checks; `npm run check:site -- <address>` (read-only, for after a release). |

## Where each change goes

Follow the list for your kind of change. Every item in it is a place the change has to land.

**Words, prices, contact details**
- Prices, money off, phone, location: `src/data/site.ts`.
- If `FRIEND_OFF` or `MOST_OFF` changes, add a new migration in `migrations/` that drops and recreates the `money_off` view (the build refuses a mismatch) and apply it to production via `wrangler d1 migrations apply --remote` (see Database).
- Scent descriptions and notes: `src/data/scents.json`. Page text: the page's `.astro` file. Email text: `welcome()` / `offer()` in the Worker.

**A change to a script, style, picture, video or audio file**
- Scripts live in `src/scripts/`, styles in `src/styles/`, media in `public/`. The build refuses a script or style in `public/assets/`.
- To split a script, put the part in a folder named after it (`src/scripts/scenes/`) and `import` it. The build joins the parts into the one published file, so it adds no download. Code still refers to the published path, for example `assetUrl("assets/site.js")`.
- Never write `?v=` by hand. `tools/asset_versions.mjs` hashes file bytes automatically into `?v=<8-hex>` (CSS `url(...)` edits cascade into the stylesheet's own hash), and `npm run build` fails on manual `?v=`, missing files, or stale tags in `dist/`.
- Replacing a file under the same name updates its `?v=` tag on the next build. SEO/email files (`share-*.jpg`, `icon-*.png`, `email-logo-*.png`, JSON-LD bottle) stay untagged.

**A new page**
- `src/pages/<name>/index.astro`, built on `BaseLayout` (copy `about/index.astro`).
- A share picture in `public/assets/share-<name>.jpg`.
- Add one entry to `src/data/pages.json` (`id`, `path`, `order`, `sitemapGroup`, and optional `menu`/`label`). The build fails if `src/pages/` and `pages.json` disagree, and `sitemap.xml.ts`, `TopbarAndMenu.astro`, `tools/site_check.mjs`, and `tests/parity/suite.mjs` all follow from it.
- Add it to `PAGES` in `tests/test_site_check.mjs` (written out by hand on purpose so the test cannot agree with a wrong list in the tool).

**A new scent.** A scent needs these:
- `src/data/scents.json`: every fact about the scent, including the pop-up's `tease`, the glass bottle's `juice` and `body`, the quiz's `trait` and `line`, and the scene skies `sky` / `skyTall`. The build fails on a missing field. The Worker, the scent pages, the menu, the sitemap, the quiz result, `site.js`, `scenes.js` and `tests/parity/suite.mjs` all follow from it (the layout hands the scripts the list as `window.ENZ_SCENTS`).
- The quiz: the `pts` of the answers in `src/scripts/quiz.js`, and `STATEMENTS` in `src/pages/find-your-scent/index.astro` (the duel statements, required per scent code).
- `src/scripts/scenes.js`: its `SCENE` entry, keyed by slug (how the scene looks: colours, name style). The page stops with an error naming the slug if it is missing. Its tables `PSPOT` and `NOTE_PLACE` are optional, and so are `TUNE` and `PGLOW` in `scenes/live-glass.js`. `VLEN` in `scenes/listen.js` holds the length of each recording: a scent that is not in it has no Listen button.
- `src/data/scene-frames.mjs`: its entry, keyed by slug (picture sizes, head heights, front layer, name size). The scent page and the Collection tap both use it.
- Pictures: scene sky and foreground (wide and tall), bottle, mist sheets, share picture. Cache tags update automatically on build.
- `tests/parity/tap-flash.mjs` (`WHEEL` slug list) and `tests/test_site_check.mjs` (`PAGES`, written by hand on purpose so the check cannot agree with a wrong list).

**The call to action** (switching from "Find your scent" to ordering on WhatsApp in January)
- One setting: `CTA` in `src/scripts/site.js`. Cache tags update automatically on build.

**Email behaviour**
- `welcome()`, `offer()` and `send()` in `src/worker/priority-list-worker.js`; timing in `sendWaiting()` (the cron) and `OFFER_AFTER_HOURS` in the wrangler config.
- Try it with `npm run demo`: every email prints in the terminal.

**A new Worker route**
- Add it to the router in the Worker's `fetch`. A path outside `/api/*`, `/stop` and `/desk` also needs adding to `run_worker_first` in `tools/priority-list-wrangler.toml`, or the static files answer first.
- A POST checks `fromOurPages()` the way `join()` does.
- Add a Worker check to `tests/parity/suite.mjs` (group `worker`).

**Database**
- Create a new numbered migration: `npx wrangler d1 migrations create enziwa-priority-list <short_name> --config tools/priority-list-wrangler.toml`. Never edit a migration already applied to production.
- Add columns and tables; avoid renaming or dropping them. The previous version of the Worker keeps working on the new schema, so a rollback stays safe.
- Test locally with `npm run demo` or `PARITY_ONLY=worker node tests/parity/suite.mjs` (both run `wrangler d1 migrations apply DB --local`).
- Before pushing a release with a new migration to `live`, a person checks pending migrations (`npx wrangler d1 migrations list enziwa-priority-list --remote --config tools/priority-list-wrangler.toml`) and applies them (`npx wrangler d1 migrations apply enziwa-priority-list --remote --config tools/priority-list-wrangler.toml`).

**The Worker config**
- `tools/priority-list-wrangler.toml` is live, `tools/staging-wrangler.toml` is the test site. A new binding, route or compatibility date goes in both; `tests/test_staging_config.mjs` fails if they drift. Staging keeps its own database, and never gets a route, a timer or a secret.
- `npm run deploy:staging`, then `npm run check:site -- https://enziwa-staging.tunjibamgbola.workers.dev`. Never deploy the live config by hand.

## Known rough edges

The open bugs and observations are in README section 9, "Known issues and open items". Check there before changing joins or emails.
