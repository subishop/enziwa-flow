# ENZIWA website: developer handover

Written 18 December 2026 for Rannie, who has been asked to look the code over and tidy it. This is a review job, not a rewrite. A lot of the front end is placed by hand (see section 8), so please read that part before you change anything visual.

Everything below comes from reading the code in this repo. Where I could not confirm something from the code, it is marked **To confirm**.

**Updated 20 Dec 2026:** the Astro rebuild is live on houseofenziwa.com. Sections 2 to 4 describe the current setup. Agents start from `AGENTS.md`; `docs/agents/getting-started.md` and `docs/agents/codebase-map.md` are the short working versions of sections 3 and 4.

## Contents

1. What this is
2. Quick facts
3. Folder and file map
4. How a change is made and published
5. The customer journeys
6. The Worker in detail
7. The database
8. Delicate and hand placed things
9. Known issues and open items
10. Rules from the owner
11. Other repos you may see

---

## 1. What this is

ENZIWA is an artisan perfume house in Kampala, Uganda. It sells seven unisex scents, one bottle size (50 ml) at 100K UGX (shown to visitors as "Ush"). The brand's own name for the scents is a number plus a name, for example No. 37 Sabo Silk.

The site does four jobs for the business:

1. It shows the seven scents, each with its own full screen scene, notes and a spoken description.
2. A short quiz matches a visitor to one of the seven scents.
3. The visitor joins the **Priority List** (name, WhatsApp number, email). A visitor can also join straight from the pop-up without the quiz.
4. The thank you screen sends them to WhatsApp to book a free smelling session at MoTIV in Bugolobi (Monday to Friday, 9am to 5pm, from 4 January 2027), or to order a free scent pack of 7 sample sachets by boda in Kampala (they pay the boda).

Behind it there is one small Cloudflare Worker that saves the list, sends the welcome email and a "money off" email a day later, and serves TJ's private sales page at `/desk`. There is no shop and no payments on the site. Orders are taken on WhatsApp.

The pages are built by Astro (static output, nothing rendered per request) from `src/`; the behaviour is plain JavaScript in `src/scripts/`, published under `/assets/`. Live since 20 Dec 2026.

---

## 2. Quick facts

| Thing | Value |
|---|---|
| Live site | https://houseofenziwa.com |
| Test site | https://enziwa-staging.tunjibamgbola.workers.dev, a separate Worker (`enziwa-staging`) with its own database. It has no email key, so it sends nothing. `npm run deploy:staging` puts your current copy there (needs a Cloudflare login); use made-up names and numbers. The `/desk` sign-in needs email, so test that locally. Before that, try changes locally with `npm run demo`: the whole site, the real Worker, a local database, and an email sink that prints every email. GitHub Pages is still switched on for `main` but shows 404, because `main` now holds source code; TJ can switch it off in the repo's Settings → Pages. |
| Repo | `subishop/enziwa-flow` on GitHub (public) |
| Branch `main` | TJ's working branch. Everything released comes from here. Pushing it deploys nothing. |
| Branch `astro` | Rannie's working branch. It reaches `main` through a pull request merged with "Create a merge commit". |
| Branch `live` | Production: every push deploys. Only a person releases it, from `main` (section 4). |
| Hosting (live) | One Cloudflare Worker named `enziwa`. It serves the built `dist/` folder as static assets and runs the Worker code first only for `/api/*`, `/stop`, `/desk` and `/desk/*`. |
| Staging | https://enziwa-staging.tunjibamgbola.workers.dev, its own Worker (`enziwa-staging`) and test database. Every push to `main` updates it (Workers Builds: production branch `main`, build `npm ci && npm run build`, deploy `npx wrangler deploy -c tools/staging-wrangler.toml`, preview builds off; set up 23 Dec 2026). To try `astro` there first: `npm run deploy:staging`; the next push to `main` replaces it. A new file in `migrations/` also needs `npm run deploy:staging`, because the automatic build does not run migrations. |
| Deploys | Cloudflare Workers Builds, connected to this repo, production branch `live`, root `/`. Build command `npm ci && npm run build`; deploy command `npx wrangler deploy -c tools/priority-list-wrangler.toml`; version command `npx wrangler versions upload -c tools/priority-list-wrangler.toml`. Node 22, from `.node-version`. Builds for non-production branches are off. The Production and Previews Base tabs share these settings. Static files and Worker code go out together; nobody deploys from a laptop. |
| Build token | "Workers Builds - 2026-12-20 19:27", made by Rannie on 20 Dec 2026 after the old one turned out deleted. It belongs to Rannie's Cloudflare login: if that login loses access, builds fail until someone makes a new one (`enziwa` → Settings → Builds → API token → Create new token). |
| Domain | houseofenziwa.com. Registered at Namecheap. DNS has been on Cloudflare since 17 Dec 2026. |
| Email in | `contact@` and `accounts@` are forwarded by Cloudflare Email Routing to TJ's Gmail. |
| Email out | Resend, free plan (100 a day, 3,000 a month). The Worker sends over Resend's HTTP API. From address: `ENZIWA <contact@houseofenziwa.com>`. |
| Database | Cloudflare D1 `enziwa-priority-list`, id `559abbeb-b257-4b83-9920-2d0fcd1e4838`. Binding name `DB`. |
| Rate limit | Worker binding `JOIN_LIMIT`: 10 requests per 60 seconds per visitor IP, on `/api/join`. |
| Timer | Cron `*/15 * * * *` (every 15 minutes). |
| Secrets | Only `RESEND_KEY` is set (a Worker secret, never in the repo). `YCLOUD_KEY` and `YCLOUD_WEBHOOK_SECRET` are planned for WhatsApp and not set. |
| WhatsApp | WhatsApp Business number +256 773 344 075 (`wa.me/256773344075`). Customers reach TJ there. |
| Who owns what | TJ owns the GitHub account `subishop`, the Cloudflare account, Namecheap, Resend and the WhatsApp number. Rannie has write access to the repo (not admin, so not its settings) and is an Administrator on the Cloudflare account. |

**Migrations baseline:** `migrations/0001_initial.sql` was applied to production `enziwa-priority-list` on 21 Dec 2026 (`d1_migrations` now tracks future numbered migrations under `migrations/`).

---

## 3. Folder and file map

Diagram A (at the start of section 4) shows how the services connect. `docs/agents/codebase-map.md` names the modules and lists every place each kind of change touches (a new page, a new scent, emails, the database); this section is the overview.

### Top level

| Path | What it is |
|---|---|
| `src/` | What Astro builds the pages from (below). |
| `public/` | Copied into the site as is: pictures, sounds, fonts, icons, and the serving rules (below). No code. |
| `dist/` | The built site. **Generated** by `npm run build`, not in git. This is what Cloudflare serves. |
| `migrations/` | Numbered D1 SQL migrations (baseline `0001_initial.sql`), configured via `migrations_dir = "../migrations"` in `tools/priority-list-wrangler.toml`. |
| `tools/` | The Worker's config, and helper scripts (below). |
| `tests/` | Unit tests and the parity suite (`tests/parity/`). |
| `archive/` | Retired pictures and files, kept rather than deleted (owner's rule). |
| `AGENTS.md`, `docs/agents/` | Instructions for coding agents. |
| `.githooks/pre-push` | Refuses pushes to `live` (and on Rannie's machine to `main`, through `git config enziwa.protect "main live"`). Turn it on per copy with `git config core.hooksPath .githooks`. |
| `.github/workflows/astro-checks.yml` | GitHub checks on pushes to `main`/`astro` and PRs into `main`/`live`: build, Worker dry run, unit tests. Never deploys. |
| `.github/workflows/live-release.yml` | Post-deploy workflow on pushes to `live`: verifies `houseofenziwa.com` with `npm run check:site` and creates a dated GitHub Release (`vYYYY.MM.DD`) with auto-generated PR notes. |
| `package.json`, `package-lock.json`, `astro.config.mjs`, `.node-version` | The build: Astro, Wrangler and Playwright, Node 22. |

### `src/`

| Path | What it is |
|---|---|
| `data/scents.json` | The seven scents: number, name, slug, description, notes, colours, order, share picture. The pages, the menu, the sitemap and the Worker all read it. The schema in `content.config.ts` fails the build on a bad entry. |
| `data/scene-frames.mjs` | How each scent's picture is framed (sizes, head heights, front layer), with TJ's notes on why. The one copy, read by `scenes.js`, `grid.js` and `hero.js`. |
| `data/pages.json` | The six fixed pages: `id`, `path`, `order`, `sitemapGroup`, and optional `menu`/`label`. The sitemap, menu, site check and parity suite all read it; `tools/check_pages_sync.mjs` fails the build if it drifts from `src/pages/`. |
| `data/site.ts` | Business constants shared by the pages and the Worker: price, money off (`FRIEND_OFF`, `MOST_OFF`), and contact details. |
| `pages/` | One file per address: `index.astro` (Home), `collection/`, `scents/[slug].astro` (all seven scent pages), `about/`, `find-your-scent/` (the quiz and the join form), `privacy/`, `terms/`, and `sitemap.xml.ts`. |
| `worker/priority-list-worker.js` | The API: sign ups, emails, `/stop` and `/desk` (section 6). Runs on Cloudflare, never in the browser. Its config stays in `tools/`, because Cloudflare's deploy command names it there. |
| `layouts/BaseLayout.astro`, `components/` | The shared page frame: head and SEO tags (`SeoHead`), top bar and menu (`TopbarAndMenu`), the Collection grid markup. |

### `src/scripts/` and `src/styles/`

The browser code: each script with the style file of the same name. The build minifies them and publishes them as `/assets/<name>`, so pages and scripts refer to `assets/site.js`, not to the source folder.

| File | What it is |
|---|---|
| `site.js`, `site.css` | Shared by every page: the side menu, the one call to action setting (`CTA`), the WhatsApp round button on phones, the Home logo that shrinks into the header, the offer pop-up (`offerPop`), and `noindex` on `github.io` or `workers.dev` hosts. |
| `scenes.js`, `scenes.css` | The scene engine for the scent pages, about 1,300 lines. Its parts are in `src/scripts/scenes/`: `live-glass.js` (the glass bottle and its per-scent tuning), `note-painter.js` (the moving note pictures), `listen.js` (the Listen button and the length of each recording), `name-outlines.js` (the scent names as drawings) and `util.js` (small shared helpers). The build joins them into one file. Scent facts come from `scents.json` and picture framing from `src/data/scene-frames.mjs`; its own `SCENE` table holds only the look (colours, name style). |
| `framing.js` | Where each scent's picture and name sit on a screen: sums only, shared by `scenes.js`, `grid.js` and `hero.js`. |
| `hero.js`, `hero.css` | The Home hero: the couple clip, the spray and the name. Its part `src/scripts/hero/apple-couple.js` plays the couple on iPhone and Safari. |
| `quiz.js`, `quiz.css` | The quiz and the join form. |
| `grid.js`, `grid.css` | The Collection grid, the Home "frame dive" scroll effect, and the tap on a bottle into a scent page. |

### `public/`

| Path | What it is |
|---|---|
| `assets/` | Logos and icons, email logos, `share-*.jpg` link previews (jpg on purpose, for WhatsApp and Facebook), `voice-<slug>.mp3` and `our-own-story.mp3`. |
| `img/` | All pictures, flat (see the groups below). |
| `_headers` | Browsers keep `/img/*` and `/assets/*` for a year (a changed file gets a new `?v=` tag, so it is fetched at once). Share pictures, icons and email logos are kept for one hour. Pages are always checked. |
| `_redirects` | Old addresses: `/quiz` and `/quiz/` to `/find-your-scent/`, `/privacy.html` and `/terms.html` to their folders. |
| `robots.txt`, `favicon.ico` | As named. `robots.txt` disallows `/desk`, `/api/` and `/stop`. |

Picture groups in `public/img/`. Rule from the owner: new pictures are made elsewhere and moved here only when TJ says put it on the site; unused ones are archived, not deleted.

* `<slug>-sky.webp`, `<slug>-sky-tall.webp`, `<slug>-fg.webp`: scene layers (see section 8). "Tall" is for portrait phones.
* `<note>.webp` and `<note>-depth.webp` (and `-wide` variants): the ingredient pictures in each scent's notes pop-up, with a depth map for the parallax effect.
* `sheet-*.webp`: sprite sheets (spray mist, reveal masks). See section 8.
* `collection-*.webp`, `tile-*.webp`, `scent-bottle-*.webp`, `glass-*.webp`: the Collection grid, tap animation and the glass bottle effects.
* `offer-sabo-silk.webp`, `offer-sabo-silk-phone.webp`: the pop-up pictures.
* `couple-breath.webm`, `couple-breath-mobile.webm`, `couple-still.webp`: the Home hero clip (computer, phone) and its still. `couple-breath-apple.mp4`: the same clip for iPhone and Safari, made by `tools/make_apple_couple.mjs`; a new couple clip needs all of them.

### `tools/`

| File | What it is |
|---|---|
| `priority-list-wrangler.toml` | Worker config: name, assets folder (`../dist`), run-first routes, D1 binding and `migrations_dir` (`../migrations`), rate limit, cron, variables. |
| `staging-wrangler.toml` | Config of the test site `enziwa-staging`. `tests/test_staging_config.mjs` keeps it in step with the live config and away from live data. |
| `local_demo.mjs` | `npm run demo`. |
| `site_check.mjs` | `npm run check:site -- <address>`: a read-only health check of a running site (every page, sitemap, robots, cache header, console errors, `/desk`). |
| `next_release_tag.mjs` | Computes the next dated GitHub Release tag (`vYYYY.MM.DD`, or `.2`, `.3` on same-day repeats) for `.github/workflows/live-release.yml`. |
| `asset_versions.mjs`, `check_sql_sync.mjs`, `check_asset_versions.mjs`, `check_scent_sync.mjs`, `check_pages_sync.mjs` | Automatic content-hash cache tags (`?v=<8-hex>`) and build-time checks: numbered migrations in `migrations/` are valid, `migrations_dir` is set, and the effective `money_off` view matches `site.ts`; source has no manual `?v=` or missing files; scents match across `scenes.js`, `scene-frames.mjs`, the quiz and `tap-flash.mjs`; fixed pages match `src/pages/`; built `dist/` HTML, CSS, and boot manifests carry matching hashes. |
| `optimize_images.py`, `make_sheets.py`, `render_server.py`, `cut_note.py` | **Picture pipeline helpers, not part of the build.** `make_sheets.py` packs animation frames into `sheet-*.webp` (the source frames are not in this repo). `render_server.py` is a Blender render server for a RunPod GPU. `cut_note.py` cuts an ingredient photo out of its background. |

---

## 4. How a change is made and published

### Diagram A: how the pieces connect

```mermaid
flowchart LR
  V["Visitor"] --> DNS["Cloudflare DNS<br/>houseofenziwa.com"]
  NC["Namecheap<br/>registrar only"] -. "nameservers point to Cloudflare" .-> DNS
  subgraph CF["Cloudflare account"]
    DNS --> W["Worker enziwa<br/>dist/ files + API"]
    W --> D1[("D1 database<br/>enziwa-priority-list")]
    ER["Email Routing<br/>contact@ and accounts@"]
    BLD["Workers Builds<br/>npm ci && npm run build<br/>from branch live"]
  end
  DNS -. "mail for the domain" .-> ER
  ER --> GM["TJ's Gmail"]
  W -->|"HTTP API"| RS["Resend<br/>email out"]
  RS --> IN["Customer inbox"]
  subgraph GH["GitHub repo subishop/enziwa-flow"]
    ASTRO["branch astro<br/>Rannie"]
    MAIN["branch main<br/>TJ"]
    LIVE["branch live<br/>production"]
  end
  ASTRO -->|"pull request"| MAIN
  MAIN -->|"a person releases"| LIVE
  LIVE --> BLD
  BLD -->|"deploys files and worker together"| W
  V -->|"wa.me links"| WA["WhatsApp Business<br/>+256 773 344 075"]
  W -. "asleep, no key set" .-> YC["YCloud"]
  YC -.-> WA
```

*Caption: every service the site touches and how they connect. Dashed lines are either DNS wiring or the WhatsApp automation that is built but switched off.*

### The steps

1. **Edit** on your branch: `main` for TJ, `astro` for Rannie. `docs/agents/codebase-map.md` says which files a change touches.
2. **Try it locally:** `npm run demo`, then open `http://localhost:8787`. Sign ups work there and every email prints in the terminal. Add `?popup=1` to any address to see the pop-up at once.
3. **Check it:** `npm run build` (updates and verifies automatic `?v=` cache tags), `node --test tests/*.mjs`, and before a release `npm run test:parity` (about 15 minutes; report in `parity-out/report.md`).
4. **Push your branch.** It deploys nothing; GitHub runs the checks.
5. **Rannie's work goes to `main`** through a pull request from `astro`, merged with **"Create a merge commit"**. Afterwards `astro` is brought level with `git pull origin main`. (Squash or rebase would make `main` and `astro` disagree, and the release would be refused.)
6. **TJ says go.** Only TJ decides when `main` goes live.
7. **Release**, by a person, at a quiet time, not at :00, :15, :30 or :45 (when the email timer runs). First note the active version at the top of Cloudflare → `enziwa` → Deployments: it is the rollback target. Then open a **PR from `main` to `live`** and merge it with **"Create a merge commit"** (never squash or rebase) once `astro checks` is green. Alternatively, use a fast-forward CLI push (`git fetch origin && git push --no-verify origin origin/main:live`), though do not mix merge-commit PRs to `live` with CLI fast-forward pushes unless `live` is synced back into `main`.
8. **Automatic check and release notes:** once `live` updates, `.github/workflows/live-release.yml` waits for Cloudflare Workers Builds, runs `npm run check:site -- https://houseofenziwa.com` (retrying once if needed), and publishes a dated GitHub Release (`vYYYY.MM.DD`) with auto-generated PR notes on **PASS 20/20**. After a change to the quiz or the Worker, also do one real sign up with your own email.

### Rolling back

1. **First, the dashboard:** Cloudflare → `enziwa` → Deployments → `…` on the previous version → Rollback. Instant and needs no build. The database is shared, so no sign ups are lost.
2. **Then fix it in git:** revert the change on `main` and release again. Releasing `main` later would otherwise bring the broken version back.
3. Going back to the **pre-Astro site** permanently (`live` at `24dd9b6`) also needs the build command set back to None at the same time, because that code has no `package.json` and its build would fail.

### Safe order for production changes

* Change Cloudflare settings **before** the push that needs them. Saving a setting starts no build; only a push to `live` does.
* Branches move one way: `astro` → `main` → `live`, always fast-forward on `live`.
* A database change goes in before the code that uses it, and only adds columns or tables, so the previous version still works after a rollback (`docs/agents/codebase-map.md`, "Database").

### Diagram B: publishing flow

```mermaid
flowchart TD
  A["Edit on your branch"] --> D["npm run demo<br/>and the checks"]
  D --> E["Push your branch"]
  E --> F{"Rannie's work?"}
  F -- "yes" --> G["Pull request astro to main<br/>Create a merge commit"]
  F -- "no" --> H{"TJ says go?"}
  G --> H
  H -- "no" --> A
  H -- "yes" --> I["Person releases main to live<br/>PR (merge commit) or CLI fast-forward"]
  I --> J["Workers Builds runs<br/>from branch live"]
  J --> K["live-release.yml runs check:site<br/>20/20 PASS + dated GitHub Release"]
```

*Caption: the path from an edit to the live site, with TJ's approval as the only gate.*

### The cache tag rule

* Cache tags are automatic: `tools/asset_versions.mjs` hashes every runtime file in `public/img/`, `public/assets/`, `src/scripts/` and `src/styles/` into `?v=<8-char sha256>`.
* Astro templates stamp HTML URLs directly, an integration in `astro.config.mjs` rewrites CSS `url(...)` references and cascades image/SVG changes into the stylesheet's own hash, and `BaseLayout.astro` inlines `window.ENZ_ASSETS` so vanilla scripts resolve URLs through `ENZ.url()`.
* Never write `?v=` by hand. `npm run build` fails on manual `?v=` tags, missing referenced files, or stale hashes in `dist/`. SEO and email URLs (`share-*.jpg`, `icon-*.png`, `email-logo-*.png`, JSON-LD bottle) stay untagged.

---

## 5. The customer journeys

### Diagram C: visitor journey

```mermaid
flowchart TD
  A["Visitor arrives<br/>Home, scent page or a friend link"] --> B{"Pop-up shown?"}
  B -- "after 20 s, rules in 5.1" --> C["Pop-up with two choices"]
  B -- "no" --> Q0
  C -- "Join the list" --> J["Form alone<br/>find-your-scent/?join=1"]
  C -- "Take the quiz" --> Q0["Quiz start screen"]
  Q0 --> Q1["Five steps<br/>style, dislikes, presence,<br/>random question, duel"]
  Q1 --> R["Result: matched scent"]
  R -- "Join" --> F["Form<br/>name, WhatsApp, email"]
  J --> F
  F --> P["POST /api/join"]
  P -- "saved" --> T["Thank you screen"]
  P -- "phone already used" --> F
  T --> W["Book on WhatsApp<br/>message written for them"]
  P -. "quiz joiners only" .-> E1["Welcome email at once"]
  E1 -. "24 hours later" .-> E2["Money off email<br/>with their own share link"]
  E2 -. "friend opens the link" .-> A
```

*Caption: what a visitor sees from arrival to booking, and which emails follow. Joiners without the quiz get a welcome email that invites them to the quiz, and no money off email.*

### 5.1 The pop-up (`offerPop` in `src/scripts/site.js`)

* Shows once, after **20 seconds** (`WAIT`) of the visitor looking around, then not again for **14 days** (`REST`). The time of the last showing is kept in `localStorage` under `enziwa-offer`.
* Never shown on `/find-your-scent/`, `/privacy/` or `/terms/`. Never shown if `localStorage` has `enziwa-joined` (set after a successful join).
* The 20 second timer waits (does not count) while the page is still loading, the tab is hidden, the menu is open, or another overlay is open (`busy()` checks the menu, a "popgoal" state, and the `.tale-open`, `.lsn.on` and `#shop button.on` elements).
* `?popup=1` on any address shows it after one second and ignores the 14 day rule, for testing.
* Two choices: **Join the list** goes to `find-your-scent/?join=1` (the form alone, no quiz). **Take the quiz** goes to `CTA.url` (`find-your-scent/`). No "no thanks" button. The X, the dimmed background or Escape closes it. Phones get the `-phone` picture (`max-width: 700px`).
* All the words and timing are in that one function.

### 5.2 The quiz (`src/pages/find-your-scent/index.astro`)

* Every person sees five steps, in the order set by `ORDER` near the top of the script: style photos (sets a "lane" A to D), "Is there a smell you don't like?" (a checklist that takes `DISLIKE_PENALTY`, 2 points, off each scent a ticked box covers), a presence question depending on the lane, one random question (lane scene question or one of two other versions; `?q4=1`, `?q4=2`, `?q4=3` force it for testing), and a final "duel" between the two highest scents (`DUEL_POINTS`, 3).
* The winner is shown as the result, with a turning bottle and the scent's scene.
* `?map=1` renders a read only map of the whole quiz tree, with every answer and its points. Useful for review.
* Quiz data (`QUIZ`, `STATEMENTS`, `TXT`) is plain objects near the top of the script, marked "end of editable data".

### 5.3 The join form

* Fields: first name (required, 60 characters), WhatsApp number (country picker plus number box), email (required, 120 characters). A line says they agree to get messages on WhatsApp and email; that exact line is sent as `agreed`.
* **Phone normalising:** `readPhone` and `tidyPhone` turn whatever was typed into one `+<country code><number>` string. A pasted number with its own code (`+44...`, `0044...`) switches the country by itself; leading zeros are dropped except in the few countries in `KEEP_ZERO`; the length is checked against `PHONE_LEN` where known (Uganda is 9 digits after 256). So `0773...`, `773...` and `+256 773...` all save as the same value. The Worker checks the result again with `^\+[1-9]\d{7,14}$`.
* **Direct join:** `?join=1` makes the form the first screen (`state.step` starts at `"form"` instead of `"start"`) and sends `direct: true`. No scent, no ranking, no dislikes, no Back link.
* **Friend link:** `?from=<SCENT CODE>&by=<CODE>`. `from` (a scent code such as `SS`) shows a line on the start and result screens ("Sabo Silk sent you this"). `by` is cleaned to four characters from the allowed alphabet and sent as `invitedBy`. A direct join ignores `by`.
* **Device mark:** a random 32 hex string stored in `localStorage` as `enziwa-device` and sent with every join. The Worker uses it to allow a person to correct a typo (section 6) and to flag friends who joined from the same phone.
* **On a `github.io` address** `sendLead` returns success without sending anything (left from the old test site). On `localhost` (`npm run demo`) sign ups go to the local Worker.
* A 409 `phone_used` from the Worker is shown as "This WhatsApp number is already on the list. Use the email you joined with." A 409 `other_phone` is shown as "This email is already on the list with another WhatsApp number. To change it, message us on WhatsApp." Any other failure shows "That did not go through...".
* A number typed without `+` or `00` that does not fit the picked country shows "This doesn't look like a {country} number. Pick your country, or start with + and your country code." An empty box, or one typed with its own code, shows "Please check your WhatsApp number."

### 5.4 Thank you screen

"You're on the list, NAME. Now smell all 7 scents for free. Come to us: MoTIV, Bugolobi. Monday to Friday, 9am to 5pm, from Monday 4 January. More Kampala locations will be announced soon." "Or order a scent pack: 7 sample sachets, free. We send it by boda in Kampala and you pay the boda. Buy a bottle from us on WhatsApp and we take the boda fare off the price." One button, **Book on WhatsApp**, opens `wa.me/256773344075` with a message already written. With a quiz match the message names their scent; for a direct join it does not. Everyone also sees "We've also emailed you the details." A small "Wrong number or email? Change it" button goes back to the form (the Worker's typo fix rules apply).

### 5.5 Friend referral and the money off rule

* Each quiz joiner gets a four character share code (alphabet `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`, no 0, O, 1 or I). Their link is `https://houseofenziwa.com/find-your-scent/?from=<their scent code>&by=<their code>`. It is sent in the money off email, a day after joining. There is no share button on the site itself.
* **5K Ush off per friend** who takes the quiz through the link and joins. **At most 20K off one bottle** (so never below 80K). No limit on friends: anything above 20K carries over to the next bottle. It only applies to orders placed directly with TJ on WhatsApp. The friend gets nothing for joining.
* The calculation lives in the SQL view `money_off`. Nothing is taken off automatically: TJ marks a use at the sale on `/desk`.
* Friends are flagged (not blocked) when they joined on the same phone as the sharer, on the same phone as another friend of that sharer, or on the same internet connection. TJ decides on `/desk` whether to count them.

---

## 6. The Worker in detail

All of it is in `src/worker/priority-list-worker.js` (about 400 lines, one file). Config is in `tools/priority-list-wrangler.toml`. Its header comment holds the WhatsApp template wording.

### Routing

`fetch` handles four paths and sends everything else to `env.ASSETS.fetch(req)`, which serves the static files. Any exception is caught: `/api/*` gets `{"error":"server"}` with status 500, other paths get a small "Something went wrong" page. The config's `run_worker_first` means only these paths reach the Worker at all; every other request is served straight from the static assets.

| Route | Method | What it does |
|---|---|---|
| `/api/join` | POST | Saves a person (section 6.1). |
| `/api/wa-status` | POST | YCloud's delivery webhook. Needs a valid signature. Asleep. |
| `/stop?t=<token>` | GET, POST | Unsubscribe page. GET shows a button, POST stops all messages. |
| `/desk`, `/desk/*` | GET, POST | TJ's private point of sale page. |
| anything else | any | Static files. |

### 6.1 `POST /api/join`

**Checks, in order:**

1. `Origin` header must equal the site's own origin, else 403 `origin`. If a privacy tool removed `Origin` (or sent `null`), the browser's `Sec-Fetch-Site: same-origin` is accepted instead (`fromOurPages()`). Only the site's own form can post.
2. Rate limit: `JOIN_LIMIT` allows 10 per 60 seconds per `CF-Connecting-IP`, else 429 `busy`.
3. Body at most 4,000 characters (413 `size`), valid JSON object (400 `data`).
4. Validation, any failure is 400 `data`: name non empty (control characters and `<` `>` replaced by spaces, cut to 60); phone matches `^\+[1-9]\d{7,14}$`; email matches a simple pattern (lower cased, 120 characters); `agreed` text non empty (300 characters); and unless `direct` is true, `resultScent` must be one of the seven codes (`TO`, `VZ`, `RO`, `OP`, `OD`, `TR`, `SS`).
5. `invitedBy` is dropped if empty, if the join is direct, or if no person has that code.
6. Two helper marks: `device` (kept only if 32 hex characters) and `net` (a salted hash of the IP, first 16 characters, the salt is stored in `settings`; the address itself is never stored).
7. `email_key` is the email with Gmail's quirks removed (dots, `+tag`, `googlemail.com` becomes `gmail.com`), so one inbox is one person.

Then it looks up existing rows with `email_key = ? OR phone = ?` and takes one of these cases. In all of them a typo can be fixed only by the same browser (`device` match) within 24 hours of the person's quiz or sign up time (`mine`), so nobody can change someone else's details.

| Case | What happens |
|---|---|
| **A. Known row with no scent, now doing the quiz** (for example the six people copied from the old launch page, or someone added by hand) | If the phone and the email belong to two different rows, 409 `phone_used`. If it was found by email, the phone differs and it is not the same device within a day, 409 `other_phone` and nothing changes. Otherwise that row is filled in: name, phone, country, email, scent, ranking, dislikes, agreement, `quiz_at`, `device`, `net`; `invited_by` is set only if it was empty and is not their own code; `stopped_at`, `welcome_at` and `welcome_tries` are reset. The original `source` is kept. Then the welcome goes out (WhatsApp if configured, and email). |
| **B. Email already on the list** | If they had stopped messages, that is cleared and the new agreement is stored. If the phone differs and it is the same device within a day: 409 if the new phone belongs to someone else, otherwise it is a phone typo fix (name, phone, country updated, WhatsApp send state reset, WhatsApp welcome sent, no new email). If the phone differs and it is not the same device within a day, 409 `other_phone` before anything changes (the form tells them to message us on WhatsApp). If the phone is the same, the welcome email is sent again, but only if the last welcome was at least 2 minutes ago (same device) or 60 minutes ago (otherwise). Otherwise answers `{ok:true}`. |
| **C. Phone already on the list, email is new** | Not the same device within a day: 409 `phone_used` ("one phone, one place": no second sign up to earn money off). Same device: an email typo fix. Name, email, `email_key` and a new stop `token` are saved, send state reset, and the welcome email is sent. |
| **D. New person** | Inserts a row with a random four character `code` and a random 32 hex `token` (`INSERT OR IGNORE`, up to 6 tries if the code is taken). `source` is `friend` if a valid `invitedBy` was given, otherwise `website` for a direct join, otherwise `quiz`. `quiz_at` is empty for a direct join. Then the welcome goes out. If the insert saved nothing because the same person tapped twice, it answers `{ok:true}`. |

A direct join gets an email-only welcome (no WhatsApp: the templates name a scent) that invites the quiz. `offer()` returns at once when the person has no scent.

### 6.2 The timer (cron, every 15 minutes)

`scheduled` calls `sendWaiting`. Each list below handles at most 5 people per run, to stay inside the free plan's limit on calls.

1. Welcome retries (WhatsApp only if `YCLOUD_KEY` is set, email only if `RESEND_KEY` is set): people with a scent (for email also people without one whose first welcome was tried, `welcome_tries>0`, so the old launch page rows stay quiet), not stopped, welcome not yet sent, fewer than 5 tries (`MAX_TRIES`), and for email, an email address.
2. Money off message, only if the variable `OFFER_MESSAGES` is `"on"` (it is): the same people, once `COALESCE(quiz_at, created_at)` is older than `OFFER_AFTER_HOURS` (24), with the offer not yet sent and fewer than 5 tries. Each channel waits until its own welcome has gone out.

Each send updates `*_at` on success and always adds one to `*_tries`. People without a scent never get the money off message or anything on WhatsApp.

### 6.3 The emails

* `send()` wraps `post()`, which calls `https://api.resend.com/emails` (overridable with `RESEND_URL`, for tests). It sets `from` (`MAIL_FROM`), `reply_to` (`MAIL_REPLY`) and `List-Unsubscribe` headers pointing to `/stop?t=<token>`.
* Four emails exist: the **welcome without a scent** for direct joins (same subject and cards, a **Find your scent** button instead of the match, brand blue and cream), the **welcome** (subject "You're on the list. Now smell all 7 for free", two cards: come to MoTIV, or order a scent pack), the **money off** email (subject "Get up to 20K off your bottle", with their share link and a Share on WhatsApp button), and the **desk sign in link** (plain).
* The email builder is `mailHtml(p, site, subject, parts, stop)`. A message is a list of parts, each an array whose first item is the kind: `h` (heading), `h2`, `p`, `b` (solid button), `card` (title, text, button label, link). Each kind has a drawing function with inline styles, so adding a paragraph is one more array line. Colours come from the person's scent (`SCENTS[code]`: name, background, ink), and the logo image is the dark or cream one depending on that ink. `mailText` makes the plain text version from the same parts.
* All text is passed through `esc()` before it goes into HTML.
* If `RESEND_KEY` is missing, `post()` logs a warning and returns false, so tries still count up.

### 6.4 `/stop`

The token (32 hex) identifies the person. A GET only shows a "Stop ENZIWA messages?" page with a button, because mail programs open links to check them. Only the POST sets `stopped_at`. An unknown token shows an expired page with a WhatsApp button. Stopping covers email and WhatsApp.

### 6.5 `/desk` (TJ's sales page)

* **Sign in, no password.** `/desk/login` takes an email. If it is in `desk_people` (and no link was mailed to it in the last minute), a single use link (stored as a SHA-256 hash in `desk_keys`, kind `link`, 20 minutes) is emailed. The page always answers the same, so it never reveals who may sign in. `/desk/in` shows a button (a GET must not use up the link), and the POST swaps the link for a cookie `enziwa_desk` (kind `phone`, 90 days, `HttpOnly`, `SameSite=Lax`, `Path=/desk`, `Secure` on https).
* **Look up** by phone (0773..., +256 773... and 773... all match), name, share code or email. One match shows the person: phone, scent, how they joined, friends who joined, earned, used and left, and the money off for this bottle.
* **Mark as used** (`/desk/use`): one SQL statement inserts into `uses` only if the amount is a whole number from 1 to `MOST` (20,000), is at most what is left over, and no use was recorded for that person in the last 15 seconds (so a double tap cannot take off twice). **Undo** deletes the person's latest use if it is less than 24 hours old. **Don't count / Count** toggles `not_counted` on a friend.
* The home screen of the desk shows the total on the list, the number in the last 7 days, the number that came through a friend, and a count per `source`.
* All POSTs check the `Origin` header.
* `desk_people` has no code that writes to it. Allowed emails are added by hand in the D1 console.

### 6.6 WhatsApp hooks that are asleep

The WhatsApp automation is built but switched off, because the business is not registered yet and connecting the number could get it restricted.

* `sendWA()` posts a template message to YCloud (`/whatsapp/messages/sendDirectly`) using `YCLOUD_KEY`, `WA_FROM`, `WA_LANG` and the template names `WA_WELCOME_TEMPLATE` (`enziwa_welcome`) and `WA_OFFER_TEMPLATE` (`enziwa_money_off`). The message `externalId` is `w<id>` for a welcome and `o<id>` for a money off message. With no `YCLOUD_KEY` it logs a warning and returns `null`, and nothing is counted.
* `/api/wa-status` receives YCloud's delivery updates. It checks the `YCloud-Signature` header (HMAC SHA-256 of `t + "." + body`, with a 300 second clock tolerance) against `YCLOUD_WEBHOOK_SECRET`; with no secret every request gets 401. It then fills `wa_delivered_at`, or `wa_failed_at` and `wa_error`.
* The wording of the two WhatsApp templates is in the big comment at the top of the Worker file. They would need registering with Meta first.

---

### Diagram D: join and the timer

```mermaid
sequenceDiagram
  participant B as Browser form
  participant W as Worker enziwa
  participant D as D1 database
  participant R as Resend
  participant M as Customer inbox
  participant C as Cron every 15 min
  B->>W: POST /api/join with Origin header
  W->>W: check origin, rate limit, size, fields
  W->>D: look up email_key or phone
  alt new person
    W->>D: insert row with code and token
  else already known
    W->>D: update row or fix typo on same device
  end
  alt person has a scent
    W->>R: send welcome email
    R->>M: deliver
    W->>D: set welcome_at, add one to welcome_tries
  else direct join, no scent
    W->>R: send welcome email inviting the quiz
  end
  W-->>B: ok true
  Note over C,D: later, every 15 minutes
  C->>W: scheduled event
  W->>D: find welcomes not yet sent, 5 at most
  W->>R: retry welcome emails
  W->>D: find joins older than 24 hours with no offer
  W->>R: send money off email
  R->>M: deliver
  W->>D: set offer_at, add one to offer_tries
```

*Caption: what happens when the form posts, and what the timer sends afterwards. A direct join gets a welcome email without a scent and never the money off email.*

---

## 7. The database

Cloudflare D1 (SQLite). Numbered migrations live in `migrations/` (baseline `migrations/0001_initial.sql`). One list for everyone: `people.source` says how someone joined. Code sets `quiz`, `friend` and `website`. The other values (`launch page`, `whatsapp`, `in person`, `other`) are for rows added by hand or by Claude through the Cloudflare connector, because no code path writes them.

### Diagram E: tables

```mermaid
erDiagram
  people {
    integer id PK
    text name
    text phone UK
    text country
    text source
    text quiz_at
    text email
    text email_key UK
    text scent
    text ranked
    text dislikes
    text code UK
    text invited_by FK
    text token UK
    text agreed
    text agreed_at
    text created_at
    text stopped_at
    text wa_welcome_at
    integer wa_welcome_tries
    text wa_delivered_at
    text wa_failed_at
    text wa_error
    text wa_offer_at
    integer wa_offer_tries
    text welcome_at
    integer welcome_tries
    text offer_at
    integer offer_tries
    text device
    text net
    integer not_counted
  }
  uses {
    integer id PK
    integer person_id FK
    integer amount
    text used_at
    text by_email
  }
  desk_people {
    text email PK
    text mailed_at
  }
  desk_keys {
    text hash PK
    text kind
    text email
    text expires_at
  }
  settings {
    text k PK
    text v
  }
  people ||--o{ people : "invited_by is the sharer code"
  people ||--o{ uses : "person_id"
  desk_people ||--o{ desk_keys : "email"
```

*Caption: the five tables and how they relate. `invited_by` points at another person's `code`, and `desk_keys.email` matches `desk_people.email`; neither is a declared foreign key in the SQL.*

### `people`

One row per person. `phone`, `email_key`, `code` and `token` are each unique.

| Column | Meaning | Written by |
|---|---|---|
| `id` | Row number. | Database. |
| `name` | First name. | `/api/join`. |
| `phone` | Always `+256773344075` style. | `/api/join`. |
| `country` | Two letter country from the picker. | `/api/join`. |
| `source` | How they joined: `quiz`, `friend`, `website`, `launch page`, `whatsapp`, `in person`, `other`. Default `quiz`. | `/api/join` for the first three; by hand for the rest. |
| `quiz_at` | When they did the quiz; empty for direct joins. | `/api/join`. |
| `email` | As typed, lower cased. | `/api/join`. |
| `email_key` | Normalised inbox (see 6.1). Unique. | `/api/join`. |
| `scent` | Matched scent code (`TO`, `VZ`, `RO`, `OP`, `OD`, `TR`, `SS`), empty if no quiz. | `/api/join`. |
| `ranked` | Comma separated scent codes, best first. | `/api/join`. |
| `dislikes` | Comma separated dislike codes. | `/api/join`. |
| `code` | Their own four character share code. Unique. | `/api/join` (new rows). |
| `invited_by` | The `code` of the friend whose link they used. | `/api/join`. |
| `token` | Secret in the stop link. Unique. | `/api/join`; replaced on an email typo fix. |
| `agreed`, `agreed_at` | The exact consent words and when. | `/api/join`, also on re-joining after stopping. |
| `created_at` | When the row was made. | `/api/join`. |
| `stopped_at` | When they unsubscribed. | `/stop` (POST). Cleared by `/api/join`. |
| `wa_welcome_at`, `wa_welcome_tries` | WhatsApp welcome accepted by YCloud, and tries. | `welcome()`. Asleep. |
| `wa_delivered_at` | YCloud says it reached the phone. | `/api/wa-status`. Asleep. |
| `wa_failed_at`, `wa_error` | YCloud says it failed, and why. | `/api/wa-status`. Asleep. |
| `wa_offer_at`, `wa_offer_tries` | WhatsApp money off message and tries. | `offer()`. Asleep. |
| `welcome_at`, `welcome_tries` | Welcome email sent, and tries. | `welcome()`. |
| `offer_at`, `offer_tries` | Money off email sent, and tries. | `offer()`. |
| `device` | Random mark from the browser. | `/api/join`. |
| `net` | Scrambled mark of the internet connection. | `/api/join`. |
| `not_counted` | 1 means TJ decided this friend does not count for the sharer. | `/desk/friend`. |

### The other tables

| Table | Columns | Written by |
|---|---|---|
| `uses` | `id`, `person_id`, `amount`, `used_at`, `by_email`. One row per bottle sold with money off. | `/desk/use` inserts, `/desk/undo` deletes the latest. |
| `desk_people` | `email` (primary key), `mailed_at`. Who may open `/desk`. | `mailed_at` by `/desk/login`. Rows are added by hand. |
| `desk_keys` | `hash` (primary key), `kind` (`link` or `phone`), `email`, `expires_at`. Stores only hashes. | `/desk/login`, `/desk/in`. Expired rows are deleted when a new link is made. |
| `settings` | `k`, `v`. Holds one row: `salt`, used to scramble IPs. | `netMark()`, created on the first join. |

### Views

* `friends`: every person who came through a link, joined to the sharer, with a `mark` column: same phone as the sharer, same phone as another friend, or same internet connection ("can be innocent").
* `money_off`: per person, `friends` (not counted ones left out), `earned` (5,000 each), `used` (sum of `uses`), `left_over`, and `off_next_bottle` = the larger of 0 and the smaller of 20,000 and (earned minus used).

---

## 8. Delicate and hand placed things

Please do not "clean these up" blindly. Most were tuned by eye against phone and desktop screenshots with TJ, over many rounds. The code comments carry the history; read them first.

* **Scene layers (`src/data/scene-frames.mjs`).** Each scent page is a stack, back to front: a sky picture, the scent name drawn as frosted glass, and a foreground picture. On desktop, `wide` holds `fg` (a cut out of the people, so the name passes behind their heads) and numbers such as `headW`, `keepR`, `midX`, `zoomW`, `headGap`, `fgd`. These say where the heads are, which edge of the picture must stay in frame, and how far the foreground moves. `tall` is the portrait phone version. Where there is no cut out, `fg` is left out. The sky pictures are named in `scents.json`. The numbers match the pictures exactly, so changing a picture's size or crop breaks the framing. Most entries carry a dated comment from TJ explaining the choice.
* **Placing and parallax (`src/scripts/framing.js`).** The one copy of the sums that place a picture and its name on a screen, including the layer depths (`DEPTH = {sky:0.15, word:0.4, fg:1}`) and `NAMEBOX` (where the name sits as a share of the scene). The scent page, the Collection tap reveal and Home's name all use it. `tests/test_framing.mjs` checks the results on many screen sizes.
* **Name outlines (`WORDS` in `src/scripts/scenes/name-outlines.js`).** The scent names are not live text. They are SVG outlines drawn from TJ's own font (made with fontTools, with extra tracking), so no font file loads. Changing a scent's name means producing a new outline. (I also saw an entry for "MAWIMBI NIGHTS" that no current scent uses.)
* **Sprite sheets (`img/sheet-*.webp`).** About 450 single frames were packed into 12 sheets on 15 Nov 2026 because each file from Kampala took around a second to start. On 19 Dec 2026 the 8 old 3D bottle sheets (`sheet-b*`, `sheet-ob*`) were retired to `archive/img` (Home shows only the hero and scent pages draw the WebGL glass bottle), leaving the 4 mist and mask sheets. Their cell sizes (427 x 240 for mist, 214 x 240 for masks), the columns per row and the frame counts (`SQ`) are hard coded and must match how the sheets were cut. `tools/make_sheets.py` makes them, but the single source frames are not in this repo. The mist and reveal sheets are one shared test clip (`CLIPK` is `k8` for every scent).
* **Load queue.** `qload` fetches pictures three at a time, lowest priority number first, with one retry. The numbers are tuned so the first screen arrives before the rest. Do not replace it with plain `<img>` loading without testing on slow mobile data.
* **Hand placed note groups (`NOTE_PLACE`).** In each scent's notes pop-up on desktop, a group of three "resting" notes is placed by hand: `x` (offset from the group centre), `y` (height off the baseline), `s` (size), `z` (stacking) and sometimes `r` (tilt). `NOTE_KIND` sets which notes are plants (they sway) and which rest on the line, and each note's size. Per the git log these positions were matched to TJ's Photoshop layouts.
* **Home hero.** The couple video is fetched whole and turned into a blob so the breath animation can show any frame at once. Apple WebKit (Safari, and every browser on iPhone and iPad) cannot draw the clip's VP9 transparency, so there `hero.js` fetches `couple-breath-apple.mp4` instead: the couple on the left half, their outline on the right, put together on a canvas by `src/scripts/hero/apple-couple.js` (23 Dec 2026). The still stays if that fails, with Reduce Motion, and in Low Power Mode until the first touch. Keep loading it whole: Cloudflare does not send files in pieces, which iPhones need to play a video by its address. Test: `tests/test_apple_couple.mjs`, also with `APPLE_ENGINE=webkit`. The couple box is scaled 1.53 and dropped 29.5 percent of the screen by comment, and the breath timing (`PER`, 9.4 s) drives the spray, the sprayer puff and the couple together.
* **The frame dive (`grid.js`).** The Collection panel rises over the pinned hero as you scroll. Its length `D` is shared with the logo in `site.js` (`ENZ.frameD`), so the logo settling into the header and the panel filling the screen are one move. The track height comes from `grid.css` (`html.frame-on`). Reduced motion turns it off.
* **Glass bottle (WebGL).** The tap and the quiz bottle bend the picture behind through a glass map (`glass-layers.webp`, `glass-bend.webp`). It is the most fragile part and it is untested on old phones.
* **Quiz page.** The questions and form are in `src/scripts/quiz.js`; its pictures are `img/quiz-*.webp`. The pattern is turned into a faint pressed look on a canvas (`makeWall`).
* **Scent numbers.** The scents keep their numbers in the wider catalogue (2, 3, 13, 31, 34, 36, 37). `SLUG` in `site.js` maps number to page, and old links like `/#13` are redirected by a script in `src/pages/index.astro`. **Public addresses are permanent: never rename a folder or slug.** Links with these addresses have been sent in WhatsApp messages and search results.
* **Duplicated numbers.** Scent codes, names and colours have one home, `scents.json`. The price (100,000) is in `PRICE` in `src/data/site.ts`, in the terms page text and in the pop-up and Home copy. The 5K and 20K rules appear in the SQL view, the Worker (`MOST`), the emails, the pop-up and the privacy and terms pages. Change one and check the rest.

---

## 9. Known issues and open items

From the owner's notes:

* ~~**Home page weight** (was about 15 MB).~~ Measured on the live site 23 Dec 2026, first load with no scrolling: about 1.1 MB on a phone, 2.6 MB on a computer (1.7 MB of it `couple-breath.webm`).
* ~~**Scent pages weight** (was about 11 MB each).~~ Sabo Silk, 23 Dec 2026: about 0.8 MB on a phone, 1.3 MB on a computer.
* ~~**Safari and iPhone.** The couple `webm` has no transparency on iPhone and Safari.~~ They get their own clip since 23 Dec 2026 (see Home hero above).
* ~~**Joiners without the quiz get no emails.**~~ Done 20 Dec 2026: they get a welcome email that invites the quiz.
* **WhatsApp automation is asleep** (no `YCLOUD_KEY`), until the business is registered or a spare number is used.
* ~~No end to end test of a real sign up on the live site.~~ Done 20 Dec 2026: Rannie's real quiz sign up got the welcome email in the Gmail Inbox within minutes.
* The first real money off email has only been seen in tests. The welcome email has landed in Gmail's Promotions tab.

My observations from reading the code (not confirmed with TJ, please judge for yourself):

* There were no automated tests and no package manifest. (19 Dec 2026, `astro` branch: `npm run test:parity` serves `main` and `astro` through `wrangler dev --local` and checks screenshots, page weight, SEO, redirects, the Worker with local D1 and an email sink, and the main interactions; the report goes to `parity-out/report.md`. First run: `npx playwright install chromium webkit`. `PARITY_ONLY=worker,interactive` (any of visual, preload, seo, worker, interactive) runs only those groups. GitHub Actions (`.github/workflows/astro-checks.yml`) builds and runs the unit tests on every push to `main` or `astro`; it never deploys. 20 Dec 2026: `npm run check:site -- <address>` checks a running site using reads only (every page and scent page, sitemap, robots, the one-hour cache header, console errors on Home, the Collection and a scent page, and `/desk`), for switch day against houseofenziwa.com or against the local demo at `http://localhost:8787`. `.node-version` pins the build to Node 22, for both Cloudflare and these checks.)
* ~~The quiz page is about 860 KB of mostly base64 images.~~ Done in the Astro rebuild: the page is 81 lines and its pictures are normal files.
* ~~The money off email goes out even if the welcome never succeeded.~~ Done 20 Dec 2026: it waits for the welcome.
* The comment on `wa_delivered_at` in the SQL says it "is what makes a friend count", but the `money_off` view counts every friend that is not marked `not_counted`, with no check on delivery.
* The constant `FRIEND = 5000` in the Worker is never used. The 5,000 is hard coded in the SQL view.
* ~~In case B a new phone from another browser was silently not saved.~~ Done 20 Dec 2026: the form tells them to message us on WhatsApp.
* ~~There is no migration system. The schema file is run with `IF NOT EXISTS`, so a changed column in the file will not change an existing table.~~ Done 21 Dec 2026: D1 migrations in `migrations/` (baseline `migrations/0001_initial.sql`); baseline applied to production on 21 Dec 2026.
* ~~A privacy tool that strips `Origin` got a 403.~~ Done 20 Dec 2026: `Sec-Fetch-Site: same-origin` is accepted instead.
* ~~Fonts load from Google Fonts on every page.~~ Done: Jost is served from `public/assets/`.
* `site.css` gives the round WhatsApp button 13px corners, `grid.js` rounds the top corners of the Collection panel while it is a frame, and `scenes.css` uses circles for dots. These are the only rounded corners I found, against the "square corners everywhere" rule (section 10). The WhatsApp button was an explicit choice in the git log ("rounded square in WhatsApp green"); the frame corners say "(TJ)" in a comment too.
* Some images appear unused. Untracked and not referenced by any file I searched: `img/bottle-*.webp` (seven, plus `bottle-cap.webp`) and `img/pattern-relief.webp` (these look like the sources of `offer-sabo-silk.webp`). Also not found in code: `img/tile-bottle.webp` and `img/bl_00.webp`. Check before deleting, and remember the owner's rule: unused pictures are archived, not deleted.
* `README.md` previously said the working copy lives in Google Drive at `fragrance-project/website/flow-test`. In practice this repo's working folder is `fragrance-project/site-flow` in the owner's Google Drive.

---

## 10. Rules from the owner

The code must respect these. I checked the visible text, and found none broken, except the corner exceptions above.

* Never show source perfume names, "dupe" or "inspired by" anywhere public. (The scents are described only by their own names, notes and stories.)
* No em dashes in visible text. This applies to your commit messages and copy too.
* Square corners everywhere. Titles are Jost Light; buttons and labels are Jost.
* Colours: blue `#116B9E`, cream `#F2EACF`, accent orange `#FF5A1F`. (The Worker's small pages use `#11699D` for the page blue and the quiz and emails use `#173244` for ink.)
* Never claim how long a scent lasts.
* Try it locally first (`npm run demo`). Live only on TJ's word.
* TJ works on `main`, Rannie on `astro`. Only TJ decides when `main` goes to `live`, and a person (never an agent) does the release.
* Talk about a visible change with TJ before building it. His own lesson from this project: do not build something customers will see without agreeing the look.
* Keep the copy short and plain. TJ wants one job per screen.

---

## 11. Other repos you may see

These are separate and are **not** this site:

* `subishop/enziwa`: the public "blend key" site (the older reference of the scents).
* `subishop/houseofenziwa`: the old launch page that used to be at houseofenziwa.com. Retired. Its six sign ups were copied into the new list.
* `subishop/enziwa-lab`: an experiments repo.
