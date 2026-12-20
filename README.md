# OnMe: technical README

> **New here?**
> - **What OnMe is for:** start with [OVERVIEW.md](OVERVIEW.md) (the problem, the users, the business).
> - **Current state and next task:** [HANDOFF.md](HANDOFF.md).
> - **Security controls:** [SECURITY.md](SECURITY.md).
> - **Plain-English tour of how the code works:** [GUIDE.md](GUIDE.md).
>
> This file is the engineering reference.

OnMe gives Instagram and WhatsApp clothing boutiques one shop link (and QR code). A shopper
opens it, taps a piece and sees it **worn**, on the seller's model or on their own photo. A
ready-written order message then opens in the seller's WhatsApp or Instagram DM.

## Stack

- **Server:** one Node.js process. Express 5 + TypeScript, run directly with `tsx` (no build step).
- **Database:** SQLite through `better-sqlite3`, using WAL mode and atomic transactions for every cost cap.
- **Images:** `sharp` re-encodes and strips EXIF from every upload and makes the mock try-ons.
  `multer` handles uploads, with size limits.
- **Validation:** `zod` validates every request body and every third-party response.
- **Security:** `helmet` sets a strict CSP and `express-rate-limit` limits requests.
- **QR codes:** `qrcode`.
- **Front end:** plain HTML, CSS and ES modules. No framework and no bundler; fonts are
  self-hosted.

## Quick start

Requires Node.js **20.12+** (tested on 20.20) and npm.

```bash
npm install
npm run setup        # creates data/onme.db and the demo shop; prints a one-time demo password
npm run dev          # http://localhost:4400 (auto-restarts on change)
```

| Surface | URL | Notes |
|---|---|---|
| Home (landing) | http://localhost:4400/ | "The Showroom" design |
| Live demo link | http://localhost:4400/demo | Redirects to the showcase shop (see `DEMO_SHOP_SLUG`) |
| Demo shop | http://localhost:4400/s/silk-and-story-demo | Seeded by `npm run setup` |
| Seller studio | http://localhost:4400/seller | Demo login: `demo@onme.local` + the printed password |
| Design directions | http://localhost:4400/variants/ | Local design-review pages; **not served in production** |
| About | http://localhost:4400/about | Who OnMe serves; contact line from `SUPPORT_EMAIL` / `CONTACT_WHATSAPP` |

- **Your own demo password:** run `SEED_PASSWORD='your-own-long-password' npm run setup`.
- **Start fresh:** stop the server, delete `data/` and `public/assets/`, then run `npm run setup`.

**Mock mode is the default.** There's no AI key and no cost. Try-ons are local composites
stamped "DEMO PREVIEW".

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` / `npm start` | Start with or without auto-reload |
| `npm run setup` | Create tables and seed the demo shop (safe to re-run; refuses in production) |
| `npm run migrate` | Create or upgrade tables only |
| `npm run typecheck` | TypeScript strict check |
| `npm test` | 156 API, order-message, security, privacy, cost-cap, plan, email-link, billing, AI-provider, launch and operations tests (`node:test`) |
| `npm run check:launch` | **Pre-flight before launch:** lists every missing setting and legal fact (names only, never values) |
| `npm run test:e2e` | 7 UI tests: real pages and front-end modules in jsdom against a real server |
| `npm run check:integrations` | 27-step journey in **real headless Chromium** on an isolated copy of the app (see below) |
| `npm run ai:smoke` | **One live try-on** with the provider `AI_PROVIDER` names (uses 1 picture); saves `data/ai-smoke-<provider>.jpg`. `fashn:smoke` is the old name. |
| `npm run admin -- list` | Operator CLI. Also `set-plan <email> <plan> [new-looks] [own-photo-looks]`, `verify-email <email>`, `reset-password <email>` and `delete-seller <email> --yes` (closes a shop and deletes its pictures) |

Headless Chromium for `check:integrations` and the design tools needs a one-time, root-free
setup. Run `bash tools/browser/setup.sh`, then `cd tools/browser && npm install`.

## Integrations

| Integration | How it works | Where | Verified by |
|---|---|---|---|
| **FASHN try-on AI** | `POST https://api.fashn.ai/v1/run` with `model_name: tryon-v1.6` (inputs: `model_image`, `garment_image` as base64 data URIs, `category`, `mode: balanced`, `output_format: jpeg`, `return_base64: true`). Then polls `GET /v1/status/:id` every 2s until `completed` / `failed`, with a 90s deadline. Bearer auth, sent server-to-server only. | `src/services/imageGen.ts` | Unit tests with a fake FASHN (`tests/fashn.test.ts`): success, failure, malformed responses, SSRF, size limits, billing classification. **Live:** `npm run ai:smoke`. Contract re-checked against docs.fashn.ai on 30 Oct 2026. |
| **FASHN model creation** | Same endpoints, `model_name: model-create`, `prompt`, `aspect_ratio: 3:4`, JPEG, base64 | `src/services/imageGen.ts` | Same tests; mock path is covered in `tests/seller.test.ts` |
| **Gemini try-on (alternative)** | `POST generativelanguage.googleapis.com/v1beta/models/<GEMINI_IMAGE_MODEL>:generateContent` with the prompt, person and garment as inline JPEG; key in `x-goog-api-key`. A general image model driven by `tryOnPrompt()`. | `src/services/imageGen.ts` | `tests/ai-providers.test.ts` (fake API). **Live:** `AI_PROVIDER=gemini npm run ai:smoke`. |
| **OpenAI try-on (alternative)** | `POST api.openai.com/v1/images/edits` (multipart, both images) and `/images/generations` for models; Bearer key. Model from `OPENAI_IMAGE_MODEL`. | `src/services/imageGen.ts` | `tests/ai-providers.test.ts`. **Live:** `AI_PROVIDER=openai npm run ai:smoke`. |
| **Order message** | One module writes the message and the buy links: `composeOrder(shop, piece, size)` returns `{ text, channels }`, where each channel is `{ kind, label, href, carriesMessage }`. It's shared by the shop page and the server, and the home page's sample message is pinned to its output. | `public/shared/order.js` (+ `order.d.ts`) | `tests/order.test.ts` (15 tests) |
| **WhatsApp ordering** | `https://wa.me/<digits>?text=<message>`, built by `composeOrder`. The message names the shop, piece, chosen size and price. | `public/shared/order.js`, rendered by `public/shop/app.js` | `tests/order.test.ts`, the jsdom UI test and `check:integrations` (link, message, hand-off) |
| **WhatsApp number format** | Numbers are stored as `+<country><number>`. A bare 10-digit Indian mobile (optionally with a leading 0) becomes `+91…`, and `00…` becomes `+…`. Anything else must already carry a country code. | `normaliseWhatsappNumber` in `public/shared/order.js`, used by `src/util/validate.ts` | `tests/seller.test.ts` + `check:integrations` |
| **Instagram ordering** | `https://ig.me/m/<handle>` opens a DM. Instagram can't pre-fill text, so the channel says `carriesMessage: false` and the shop page copies the message, with a "paste it in the chat" toast. | `public/shared/order.js`, `public/shop/app.js` | jsdom UI test + `check:integrations` |
| **Share on WhatsApp** | `https://wa.me/?text=<invite + shop link>` from the studio's Share tab | `public/seller/app.js` | `check:integrations` |
| **Shop link + QR** | `PUBLIC_BASE_URL/s/<slug>`. QR as a 1024px PNG and as SVG, from `GET /api/seller/qr.png` and `/api/seller/qr.svg`. | `src/services/qr.ts` | `tests/seller.test.ts` + `check:integrations` |
| **Home → sign-up** | The home page's claim form sends `GET /seller?shop=<name>`. The studio pre-fills the sign-up shop name (as a plain value, max 80 characters) and removes `?shop=` from the URL after sign-up. The link preview mirrors `makeShopSlug` (`…/s/<name>-xxxx`). | `public/landing/claim.js`, `public/seller/app.js`, `src/util/slug.ts` | `check:integrations` |
| **"See a live shop"** | `GET /demo` redirects 302 to `/s/<DEMO_SHOP_SLUG>` if that shop exists. Otherwise it goes to `/#stage` (the home page's try-on demo), so it never dead-ends. Production logs a warning at start if the shop is missing. | `src/server.ts` | `tests/operations.test.ts` + `check:integrations` |
| **Razorpay subscriptions** | `POST /v1/subscriptions` (`plan_id`, `total_count: 120`, `customer_notify`, `notes.seller_id`), Basic auth. The seller is sent to the subscription's hosted `short_url` (host allow-listed: `rzp.io`, `*.razorpay.com`), so no third-party script and the CSP stays `'self'`. Cancel: `POST /v1/subscriptions/:id/cancel` with `cancel_at_cycle_end: true`. Webhook `POST /api/billing/razorpay/webhook`: HMAC-SHA256 of the raw body vs `X-Razorpay-Signature`, idempotent on `x-razorpay-event-id`; the plan comes from our own subscription row. Demo checkout in the studio when `RAZORPAY_MOCK=true` (switched off in production). | `src/services/billing.ts`, `src/routes/billing.ts` | `tests/billing.test.ts`, `tests/billing-webhook.test.ts`. Contract checked against razorpay.com/docs on 2 Nov 2026. **Live:** needs your account (see below). |
| **Account emails** | Verify-email and reset-password links: 256-bit tokens, stored as SHA-256, single use (48 h / 30 min), carried in the URL **fragment** (`/seller#reset=…`) so they never reach server logs or Referer. Sent via `EMAIL_TRANSPORT`: `outbox` (JSON files in `DATA_DIR/outbox`) or `resend` (`POST https://api.resend.com/emails`, Bearer key, `Idempotency-Key`). | `src/services/accountEmails.ts`, `src/services/mailer.ts` | `tests/account-email.test.ts` |
| **Backups** | A consistent SQLite online backup every `BACKUP_INTERVAL_HOURS` into `DATA_DIR/backups`, keeping `BACKUP_KEEP` copies | `src/services/backup.ts` | `tests/operations.test.ts` |

### What `npm run check:integrations` does

It starts a **separate** server on port 4410 with its own temporary database and image folders
and mock AI. It never touches your `data/` or reads your settings file. Then, in real Chromium,
it walks the whole journey:
1. Claims a link on the home page and signs up with the pre-filled name.
2. Uploads a piece and generates an AI model.
3. Saves contact details, typing the number the way sellers do.
4. Checks the share link, "Share on WhatsApp" and both QR formats.
5. As a shopper, tries the piece on a model, picks a size and checks the WhatsApp and Instagram
   links and the hand-off.
6. Tries it on their own photo (consent-gated). Checks the result is private and the photo isn't
   on disk.
7. Checks that stats count the buy tap.
8. Checks `/demo`, every internal link, and that there are no console errors.

External sites (wa.me, ig.me, instagram.com) are intercepted, never contacted. The temporary
data is deleted afterwards (`--keep` leaves it for inspection).

### Not verifiable without your input

- **A live AI call needs your key.** Set `AI_PROVIDER` and that provider's key, then run
  `npm run ai:smoke` once.
- **Live Razorpay:** make two monthly plans (₹999, ₹2,499) and a webhook to
  `https://<domain>/api/billing/razorpay/webhook` with the `subscription.*` events, then set the
  `RAZORPAY_*` settings and pay once with a test card in Razorpay's test mode.
- **Sending email:** verify your domain with Resend and set `EMAIL_TRANSPORT=resend`,
  `EMAIL_API_KEY` and `EMAIL_FROM`.
- **The real WhatsApp and Instagram apps:** links are checked for the documented formats
  (`wa.me`, `ig.me`) and the hand-off. Opening them inside the real apps needs a phone.

## Configuration

Settings come from environment variables. For local use, copy `env.example` to a file named
`.env` in the project root; it's loaded on start, and real environment variables win.

| Variable | Default | Meaning |
|---|---|---|
| `PORT` / `HOST` | `4400` / `127.0.0.1` | Where the server listens (loopback only by default) |
| `PUBLIC_BASE_URL` | `http://localhost:PORT` | Used for shop links and QR codes; must be `https://` in production |
| `AI_PROVIDER` | `mock` | Try-on AI: `mock` (demo, free), `fashn`, `gemini` or `openai`. Without it, the older `FASHN_MOCK=false` means `fashn`. **Must not be `mock` in production.** |
| `FASHN_API_KEY` / `GEMINI_API_KEY` / `OPENAI_API_KEY` | _(empty)_ | Only the chosen provider's key is needed |
| `GEMINI_IMAGE_MODEL` / `OPENAI_IMAGE_MODEL` | `gemini-2.5-flash-image` / `gpt-image-2` | Model names; change them when a provider renames or retires one |
| `AI_TIMEOUT_MS` / `FASHN_POLL_INTERVAL_MS` | `90000` / `2000` | Deadline for one picture (any provider; `FASHN_TIMEOUT_MS` is the old name) and FASHN's status-poll interval |
| `DEMO_SHOP_SLUG` | `silk-and-story-demo` | Shop behind "See a live shop" (`/demo`). **Set it in production** to a real showcase shop. |
| `SESSION_GENERATION_CAP` | `15` | New (paid) try-ons one shopper can trigger per visit |
| `DEFAULT_MONTHLY_GENERATION_CAP` | `150` | Monthly new looks for the demo shop (Starter). Plans live in `src/plans.ts` |
| `DEFAULT_MONTHLY_OWN_PHOTO_CAP` | `50` | The own-photo part of that allowance |
| `NEW_SELLER_MONTHLY_CAP` | `25` | Trial allowance for new sign-ups until you upgrade them |
| `NEW_SELLER_OWN_PHOTO_CAP` | `10` | The own-photo part of the trial allowance |
| `PLATFORM_DAILY_GENERATION_CAP` | `2000` | Circuit breaker: total paid generations per day, all sellers |
| `PERSONAL_GENERATIONS_PER_SHOP_PER_HOUR` | `60` | New own-photo try-ons per shop per hour |
| `RATE_LIMIT_NEW_TRYONS_PER_DAY` | `60` | New (paid) try-ons and AI models per client address per day (cache hits are free) |
| `PERSONAL_GENERATIONS_PER_ADDRESS_PER_SHOP_PER_DAY` | `8` | Own-photo looks one address can make in one shop per day |
| `TRIAL_DAILY_GENERATION_CAP` | `300` | New looks all trial shops together can make per day, so paying shops are never starved |
| `RATE_LIMIT_SIGNUPS_PER_DAY` | `5` | New shops per client address per day |
| `PERSONAL_RESULT_TTL_MINUTES` | `60` | How long own-photo results are kept |
| `SELLER_SESSION_TTL_HOURS` / `SELLER_SESSION_IDLE_HOURS` | `168` / `72` | Absolute and idle login lifetimes |
| `BACKUP_INTERVAL_HOURS` / `BACKUP_KEEP` | `24` / `7` | Automatic backups (0 = off) |
| `MAX_UPLOAD_MB` | `8` | Largest accepted upload |
| `TRUST_PROXY_HOPS` | `0` | Reverse proxies in front (1 on Render). **Required in production.** |
| `DATA_DIR` / `ASSETS_DIR` | `data` / `public/assets` | Where the database and images live |
| `EMAIL_TRANSPORT` | `outbox` | `outbox` writes account emails to `DATA_DIR/outbox`; `resend` sends them |
| `EMAIL_API_KEY` / `EMAIL_FROM` | _(empty)_ / `OnMe <hello@onme.local>` | Resend key (required for `resend`) and sender |
| `RAZORPAY_MOCK` | `true` | Demo checkout locally; **payments off in production** until `false` |
| `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` | _(empty)_ | API keys, required when `RAZORPAY_MOCK=false` |
| `RAZORPAY_WEBHOOK_SECRET` | _(empty)_ | Webhook signing secret, required when `RAZORPAY_MOCK=false` |
| `RAZORPAY_PLAN_STARTER` / `RAZORPAY_PLAN_GROWTH` | _(empty)_ | `plan_…` ids of the ₹999 / ₹2,499 monthly plans |
| `LEGAL_ENTITY_NAME`, `LEGAL_ADDRESS`, `LEGAL_CITY`, `LEGAL_EFFECTIVE_DATE` | _(empty)_ | Business facts filled into `/privacy` and `/terms` (shown as `[placeholders]` while empty) |
| `SUPPORT_EMAIL`, `GRIEVANCE_OFFICER_NAME`, `GRIEVANCE_EMAIL` | _(empty)_ | Contact facts on `/privacy`, `/terms` and `/about`; `GRIEVANCE_EMAIL` defaults to `SUPPORT_EMAIL` |
| `CONTACT_WHATSAPP` | _(empty)_ | Optional "Message us on WhatsApp" link on `/about` |
| `LEGAL_PAGES_APPROVED` | `false` | Set `true` after a lawyer's review: removes the "Draft" line |

The server **refuses to start** on unsafe settings, such as a provider without its key, live
payments with a missing Razorpay setting, production without HTTPS, or production on the demo AI
or the local email outbox, and says what to change.

## Going live

- **Start here:** [LAUNCH-PENDING.md](LAUNCH-PENDING.md) lists only what you have to supply.
- **Hosting:** `render.yaml` is a Render blueprint (one web service and a persistent disk in
  Singapore, Node 22). Type the secrets into the Render dashboard.
- **Step-by-step plan:** see [docs/path-to-production.html](docs/path-to-production.html).

Before launch:
1. Run `npm run check:launch` until it says "Ready to launch", then `npm run ai:smoke`.
2. Create a real showcase shop and set `DEMO_SHOP_SLUG` to its link name.
3. Run `npm run check:integrations` against the release.

## Front end

| Surface | Files | Design |
|---|---|---|
| Home `/` | `public/index.html`, `public/landing/home.css`, `home.js` (scroll stage), `claim.js` (claim form), `fonts.css` (Inter Tight + Inter), `img/home/` | **The Showroom** (round 4, chosen 30 Oct 2026). Graphite stage, soft white, green links. Doc: `docs/design/v4/08-showroom.md`. |
| Shopper page `/s/:slug` | `public/shop/` | The Showroom, light (31 Oct 2026): graphite ink on light surfaces, graphite primary buttons, deep-green accent, Inter Tight headings and Inter text. Dark mode follows the device and uses the home page's graphite. |
| Seller studio `/seller` | `public/seller/` | Same theme. The sign-in panel uses the home page's graphite stage. |
| Shared | `public/shared/tokens.css` (design tokens: colour roles, type, space, light + dark), `app.css` (components), `order.js` (order message), `util.js` (icons, helpers), `api.js` | Contrast of every text pair measured (AA; most AAA) |
| Shop not-found, 404 | `public/shop/not-found.html`, `public/not-found.html` (use `shop/styles.css`) | Same theme. |
| About `/about` | `public/about/index.html` (uses `legal/legal.css`) | Copy from `docs/website-kit/05-about-page.md`, "honest version" of the origin. |
| Link previews | `{{SHARE_TAGS}}` in each page, filled by `src/services/sitePages.ts`; image `public/landing/img/share.jpg` (rebuild: `node tools/build-share-image.mjs`) | Canonical, Open Graph and Twitter tags. |

**CSP:** `default-src 'self'`, with no inline style or script. Style through CSS files, set
dynamic sizes through `element.style` (CSSOM), and self-host every font under `public/fonts/`.
Never use `res.sendFile` with an absolute path; send relative to `{ root: config.publicDir }`.

**Theme rules:**
- Selected states are graphite.
- Green is for links, progress, success and "you are here" in the studio nav.
- Inter Tight only at 22px and up, with `word-spacing: 0.04em`.
- No small labels above headings.

Review screens with `node tools/browser/app-shots.mjs <dir> [--dark]` (shop and studio states, phone + desktop) and `node tools/browser/audit-ui.mjs`.

## Project layout

```
src/
  server.ts       app, routes for pages, static files, CSP, /demo
  config.ts       every setting, with safe defaults and production guards
  routes/         auth, seller (studio API), shop (public shop + try-on API)
  services/       tryon (cache-first pipeline), imageGen (FASHN, Gemini, OpenAI + mock), sitePages, caps, ipBudget,
                  qr, stats, backup, cleanup, bgremove
  repositories/   the only code that touches SQLite
  middleware/     security headers, sessions, visitor cookie, uploads, errors
  util/           validation (zod), slugs, crypto, images, cookies, logger
  db/             schema.sql, migrate, seed (demo shop)
public/           index.html + landing/ (home), about/, legal/, shop/, seller/, shared/, fonts/, variants/ (design review, dev only)
scripts/          admin.ts (operator CLI incl. delete-seller), fashn-smoke.ts (live AI check), launch-check.ts
tests/            *.test.ts (node:test), e2e/ (jsdom UI), helpers.ts
tools/browser/    Chromium tools: integration-check, shoot, shoot-el, audit-ui, audit-variant,
                  capture-screens, variant-thumbs, export-demo-images
docs/             path-to-production, how-it-works, design-review, design/ (v1–v4 history + docs)
```

## Known limits

- **Mock try-ons** are simple composites for demos, not realistic renders.
- **Garment clean-up** only trims plain borders. To add real background removal, replace
  `prepareGarment` in `src/services/bgremove.ts`.
- **The per-visit cap** is tied to an anonymous cookie. The daily per-address cap and the
  monthly per-seller cap still bound spend.
- **Billing policy:** a failed try-on is refunded only if FASHN never accepted the job or
  reported it failed. Once a picture may have been paid for, it stays counted.
- **Single process:** SQLite plus in-memory rate limits. Unfinished reservations are released on
  start-up. Running several processes needs a shared rate-limit store.
- **Not built yet:** password reset by email (the admin CLI covers it), email verification,
  online payments, multiple photos per piece, responsive image sizes, privacy and terms pages.
