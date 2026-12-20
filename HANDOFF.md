# OnMe: handoff for the next chat

_Last updated: 20 December 2026. Read this first; it's the single source of truth for where we left
off. The older, longer history is in `docs/history/HANDOFF-2026-10-31.md`._

---

## 1. Where we are

**OnMe** (renamed from "Vitrya" on 31 Oct 2026) gives Indian Instagram and WhatsApp clothing
boutiques one link for their bio. Shoppers tap a piece, see it **worn** (AI try-on via FASHN, on the
boutique's model or their own photo), pick a size, and a ready-written order opens in the seller's
WhatsApp or Instagram DM. In short: **flat → worn → message**.

**Status:**
- **Built and tested locally:** the product works end to end.
- **The whole site uses one design, "The Showroom":** a dark home page, with a light shop and studio.
- **Pitch materials exist** for a pre-seed round.
- **Ready to charge, in mock mode (2 Nov 2026):**
  - plans re-set to Starter 150 and Growth 400 new looks, with own-photo looks metered
  - Razorpay subscriptions with a demo checkout
  - email verification and password reset
  - draft privacy policy and terms
- **Launch-ready except what only the owner can supply** (20 Dec 2026): see `LAUNCH-PENDING.md` and `npm run check:launch`.
- **Missing:** real users, real garment photos, and live keys (AI provider, Razorpay, Resend). Mock AI,
  mock payments and a local email outbox are on by default, with no cost.

## 2. Ground rules (from the user; follow them)

- **Keep everything local** in `/workspace/Personal/Hustle`. No `git init`, commits, pushes, PRs, Artifacts
  or publishing. The folder isn't a git repo; keep it that way.
- **Decide autonomously,** iterate, test, then report. Ask only when truly blocked.
- **Always screenshot and inspect UI changes** at 390px and 1440px (tools in §6). The user has
  rejected many designs, and visual quality matters most.
- **Design rules** (the user's pasted "Impeccable" design skill):
  - **Bans:**
    - eyebrow labels above headings, 01/02/03 section numbers and icon-card grids
    - gradient text, decorative glass, hard offset shadows and emoji icons
    - template section order
  - **One motion per page.**
  - **Design from first principles:** design docs before code, and review the docs before building.
- **Language:** human, crisp, Australian English (colour, organised). No invented testimonials,
  metrics or customers; label synthetic data.
- **Global instructions** (`~/.claude/CLAUDE.md`):
  - Use the security skills (`secure-code-typescript`, `web-security`, `api-security`,
    `dependency-security`, …).
  - Verify packages before adding them.
  - End code work with a "🔐 Security Standards Applied" summary and recommend `/security-review`.
- **Org policy:** never read or output `.env`, `.env.*`, keys or secrets. A shell hook blocks commands
  that contain the literal text `.env` or the environment-variable access pattern; avoid them.

## 3. Run it

```bash
cd /workspace/Personal/Hustle
npm install                                        # if node_modules is missing
SEED_PASSWORD='demo-password-123' npm run setup    # only on a fresh data/ (creates data/onme.db + demo shop)
npm run dev                                        # http://localhost:4400
```

| Page | URL |
|---|---|
| Home (The Showroom) | http://localhost:4400/ |
| Live demo link | http://localhost:4400/demo (→ `/s/silk-and-story-demo`) |
| Shop | http://localhost:4400/s/silk-and-story-demo |
| Studio | http://localhost:4400/seller · `demo@onme.local` / `demo-password-123` (local demo data only) |
| Design directions (history) | http://localhost:4400/variants/ |

**Stopping the server:** put the kill logic in a script, because `pkill -f "src/server.ts"` kills
your own shell. Or match with `pgrep -f "src/serve[r].ts"`.

## 4. Checks (all passing on 2 Nov 2026)

| Command | Result |
|---|---|
| `npm run typecheck` | clean |
| `npm test` | 156/156 (20 Dec, incl. `tests/ai-providers.test.ts`, `tests/launch-ready.test.ts`) (API, security, privacy, caps, plans, email links, billing, order message, operations) |
| `npm run test:e2e` | 7/7 (jsdom UI) |
| `npm run check:integrations` | 27/27, real Chromium on an isolated copy (port 4410, temp data) |
| `node tools/browser/audit-variant.mjs http://localhost:4400/` | All clear (axe, overflow, CSP) |
| `npm run ai:smoke` | **Not run yet:** needs `AI_PROVIDER` + that provider's key. Uses 1 picture. |
| Live Razorpay / Resend | **Not run yet:** need the user's accounts (see `docs/design/before-charging.md` §5) |

## 5. What happened, in order (so you don't redo it)

1. **Product built:** shop, studio, FASHN client with mock mode, caps, privacy, security reviews.
2. **Design rounds:**
   - **v1–v3 rejected.**
   - **10 skinned landing variants rejected** as "AI sloppy", along with an "Apple polish" pass on
     them.
   - **Round 4:** a critique, then one design doc per direction, then a review of the docs, then
     building (docs in `docs/design/v4/`). Nine directions were built at `/variants/`.
   - **The user picked 08 "The Showroom"**, which is now the home page.
3. **Integrations audit and fixes:**
   - WhatsApp numbers are normalised to `+91…`.
   - The `/demo` route plus a `DEMO_SHOP_SLUG` setting (production has no demo shop).
   - The real order message is shown on the home page.
   - Added `npm run check:integrations` and `npm run fashn:smoke`.
4. **Order-message module:** `public/shared/order.js` (`composeOrder`, `normaliseWhatsappNumber`).
   It's shared by the shop page and the server, and tested in `tests/order.test.ts`.
5. **Shop and studio re-skin:** the light Showroom theme in `public/shared/tokens.css` and `app.css`.
   Graphite ink, graphite primary buttons, deep green `#1d6b4c` accent, Inter Tight headings and Inter
   text. Dark mode is the home page's graphite. Panel titles are plain; there are no eyebrow labels.
6. **Docs:** `README.md` (technical) and `OVERVIEW.md` (purpose and big picture).
7. **Pitch:** see §7.
8. **Rename Vitrya → OnMe everywhere:** 266 references in 76 files.
   - **Renamed:** the cookies (`onme_sid`, `onme_vid`), the environment flags (`ONME_*`), the
     database (`data/onme.db`), backups, the demo email `demo@onme.local`, package names and the
     browser cache `~/.cache/onme-browser-libs`.
   - **Re-captured:** the screenshots and the deck.
   - **Untouched:** the old name remains only inside old backup copies in `data/backups/`.

9. **The 2 Nov 2026 session (open items 1–3):**
   - **Allowances:** one catalogue in `src/plans.ts`.
     - Trial is 25 new looks (10 on own photos), Starter 150 (50) and Growth 400 (150).
     - Own-photo looks come out of the pool but have their own ceiling. That's
       `usage_monthly.own_photo_generations` and `sellers.monthly_own_photo_cap`.
     - The ceiling is enforced in `reserveGeneration` (`own_photo_cap`, shown to shoppers with a
       "See it on the model" button).
     - The home page, OVERVIEW, README, GUIDE, docs and deck are updated.
     - Run `admin set-plan <email> starter` for the catalogue values.
   - **Competition:** Google (India, 3 Dec 2025) and Aza Fashions ("The Look. On You.", May 2026)
     were verified on the web and added to slide 10, the notes, the Q&A and the sources.
   - **Before charging:** see `docs/design/before-charging.md` for the design, threat model and
     review.
     - **Email:** `src/services/mailer.ts` (`outbox` or `resend`) and `accountEmails.ts`. Links
       carry the token in the URL fragment.
     - **Routes:** `/api/auth/verify-email`, `/verify-email/resend`, `/password-reset` and
       `/password-reset/confirm`.
     - **Billing:** `src/services/billing.ts` and `src/routes/billing.ts`. The webhook is mounted
       before the JSON parser. Mock checkout lives in the studio (`#checkout=`). Billing is off in
       production while mock.
     - **Legal:** `public/legal/` (`/privacy`, `/terms`). These are drafts with [bracketed] details
       and need a lawyer's review.
     - **Studio:** "Forgot your password?", the reset form, the confirm-email line, the Plan section
       in Settings and the demo payment drawer.
   - **Deck rebuilt** (slides 7, 8, 10, 12, 13) and validated. Screenshots of every new state were
     checked at 390 and 1440 px.

10. **The 9 Nov 2026 session: website kit** (`docs/website-kit/`, seven steps the user asked for in
    order). The project had moved to `/workspace/Personal/Hustle`, and the paths here are updated.
    - `01-blueprint.md`: business, visitor, the one action, three competitor sites (Linktree,
      Dukaan, FASHN, read 9 Nov), sitemap, section order and headlines, palette, fonts.
    - `02-homepage-copy.md`: every word of the home page. The proof is "check it yourself", with a
      hidden slot for real pilot quotes only.
    - `03-onme-home.html`: a single-file page (sticky nav, responsive grid, one reveal motion).
    - `04-art-direction.md` and `04-onme-home.html`: measured contrast, a modular type scale, a
      12-column grid, one image frame, and the palette only.
    - `05-about-page.md`: About copy with [brackets] for the founder's own facts (none invented).
    - `06-seo.md`: titles and descriptions (lengths checked), heading structure, alt text, technical
      basics, ten blog topics. The keyword ideas are unverified.
    - `07-launch-checklist.md`: from measured checks. Open items: build `/about`, fix the shop
      footer tap targets, add `robots.txt`, `sitemap.xml` and Open Graph tags.
    - The live home page (`public/index.html`) is unchanged; the kit pages open from file with their
      own `assets/`.

11. **The 20 Dec 2026 session: launch readiness.**
    - **AI provider switch:** `AI_PROVIDER` = `mock|fashn|gemini|openai`. All clients live in
      `src/services/imageGen.ts` (renamed from `fashn.ts`). Shared timeout is `config.ai.timeoutMs`.
    - **Fresh-eyes reviews** (security + architecture, independent agents). Fixed:
      - sign-up farming: `RATE_LIMIT_SIGNUPS_PER_DAY` (5), AI models now count against the
        per-address budget, and a shared trial ceiling `TRIAL_DAILY_GENERATION_CAP` (300)
      - per address per shop own-photo limit (8/day); in-memory maps hard-capped
      - account emails no longer include the business name (phishing via sign-up)
      - sign-in lock is per (account, address); the account-wide lock is at 50 failures
      - at most 2 image decodes at once (memory); production refuses mock AI and outbox email
      - Node 22, `region: singapore`, 28 s shutdown grace (`maxShutdownDelaySeconds: 30`),
        DB health check, HTML 404, `unhandledRejection` log, schema plan default `trial`
      - `/variants` not served in production; `public/landing/landing.css` deleted
      - `npm run admin -- delete-seller <email> --yes`
    - **Launch gaps closed:** `/about`, `robots.txt`, `sitemap.xml`, canonical + Open Graph tags
      (`{{SHARE_TAGS}}`, image `public/landing/img/share.jpg`), shop pages' cards show the shop
      name, shop footer tap targets 44 px.
    - **Legal facts are settings** (`LEGAL_*`, `SUPPORT_EMAIL`, `GRIEVANCE_*`, `CONTACT_WHATSAPP`,
      `LEGAL_PAGES_APPROVED`), filled by `src/services/sitePages.ts`. Raw `/legal/*.html` and
      `/shop/*.html` are not served (their tokens would show).
    - **`npm run check:launch`** lists what's missing; **`LAUNCH-PENDING.md`** is the owner's list.
    - Accepted trade-offs are listed at the end of `LAUNCH-PENDING.md`.

## 6. Tools (in `tools/browser/`, headless Chromium, already set up)

| Tool | Use |
|---|---|
| `shoot.mjs <url> <prefix> --sizes=390,1440` | Full-page screenshots + overflow/console report |
| `shoot-el.mjs <url> <selector\|viewport> <out.png> [width] [--nojs] [--motion]` | One element or the first screen |
| `audit-variant.mjs <url>` | axe (WCAG AA incl. contrast), overflow, CSP errors |
| `audit-ui.mjs [base] [out.json]` | Whole-app audit incl. LCP/CLS |
| `app-shots.mjs <dir> [--dark]` | 22 key shop and studio states, phone + desktop |
| `integration-check.mjs` | The 27-step journey (`npm run check:integrations`) |
| `capture-screens.mjs [--hd --out=…]` | Re-capture product screenshots after UI changes |
| `variant-thumbs.mjs` | Picker thumbnails for `/variants/` |
| `export-demo-images.mjs` | Demo garments (flat + worn) → `public/variants/shared/img/demo/` |

**Viewing screenshots:** open the PNGs with the Read tool. Save scratch files in the job's tmp
folder, not in the repo.

## 7. Pitch materials (`docs/pitch/`)

| File | What it is |
|---|---|
| `01-is-this-all-we-need.md` | An honest gap analysis. **Key finding:** the plan allowances (1,000 / 3,000 new looks) lose money at full use. FASHN costs about ₹6.4 per new look (US$0.075, ₹85/US$). Re-set them to about 150 / 400 and meter own-photo try-ons. |
| `02-story.md` | The narrative ("Riya", an illustrative composite, not a customer), plus elevator pitches |
| `OnMe-pitch.pptx` | 17 slides, with speaker notes and **[bracketed placeholders]** for team, traction, the ask and contact details |
| `03-speaker-script.md` | A timed ~10-minute script plus investor Q&A |
| `source/build.cjs` | Regenerates the deck (pptxgenjs + `img/`) |

**Rebuilding the deck:**
1. Install pptxgenjs@3 in a scratch folder.
2. Run `NODE_PATH=<scratch>/node_modules node docs/pitch/source/build.cjs docs/pitch/OnMe-pitch.pptx`.
3. Validate with the pptx skill's `scripts/office/validate.py`.

LibreOffice isn't available here, so render the slides to HTML for visual QA.

**Competition (done 2 Nov):** Google (India launch, 3 Dec 2025) and Aza Fashions (May 2026) are on
slide 10, in its notes, in the script's Q&A and in the sources slide.

## 8. Open items and likely next tasks

1. **Go live with payments and email (needs the user):**
   - a Razorpay account with two monthly plans (₹999 and ₹2,499) and a webhook (`RAZORPAY_*`)
   - a Resend account with a verified domain (`EMAIL_*`)
   - one test-mode payment end to end
2. **Fill the [brackets] in `/privacy` and `/terms`** (entity, address, grievance officer, refund
   policy, city), get a lawyer's review, then delete the "Draft" line on each page.
3. **Run `/security-review`** on the 2 Nov code (billing, webhook, email links). An independent
   review already ran; its nine findings are fixed (see `docs/design/before-charging.md`).
4. **Real garment photos** (flat + worn, same framing): replace the demo kurta in
   `public/landing/img/home/`, and test sarees, dupattas and lehengas with FASHN.
5. **Live AI check:** pick a provider with `AI_PROVIDER=fashn|gemini|openai` (20 Dec 2026), add
   that provider's key (`FASHN_API_KEY`, `GEMINI_API_KEY` or `OPENAI_API_KEY`), restart, then run
   `npm run ai:smoke` (1 picture). Model names are settings: `GEMINI_IMAGE_MODEL` (default
   `gemini-2.5-flash-image`, reportedly retiring 15 Mar 2027) and `OPENAI_IMAGE_MODEL` (default
   `gpt-image-2`; OpenAI's naming is in flux, so check it). Gemini and OpenAI are general image
   editors driven by a prompt in `tryOnPrompt()` in `src/services/fashn.ts`; plan prices assume
   ~₹6.4 per look (FASHN), so re-check them against the chosen provider.
6. **Brand check for "OnMe":** run trademark (IP India), domain and Instagram handle checks. Only a
   quick web search was done.
7. **Decide on `public/landing/landing.css`:** the old v3 home page stylesheet is unused (backup in
   `docs/design/v3/landing-backup/`). Delete it if the user agrees.
8. **Possibly retire `/variants/`:** the design-direction pages are kept for reference.
9. **Design suggestion (not done):** one shared shop-link naming module for server and browser. It's
   currently duplicated in `src/util/slug.ts` and `public/landing/claim.js`.
10. **Later:** change of account email, 2FA, GST invoices, and plan changes in the middle of a cycle
    (cancel, then resubscribe, works today).

## 9. Gotchas

- **CSP:** `default-src 'self'`, with no inline `<style>`, `style=""` or `<script>`. Style through
  CSS files; dynamic sizes via `element.style`. Fonts are self-hosted (`public/fonts/`, Fontsource,
  latin + latin-ext for ₹).
- **`res.sendFile`:** always send relative to `{ root: config.publicDir }`, because absolute paths
  under dot-folders 404.
- **The Write tool** refuses to overwrite a file you haven't Read in this session.
- **zsh:** quote globs (`--include='*.ts'`). `grep` here is ugrep, which rejects long `.{0,N}`
  context patterns; use Python for those searches.
- **jsdom UI tests** rely on IDs such as `#shop-name`, `#mode-switch`, `#tryon-sheet`,
  `#result-actions a`, `#add-piece`, `#garment-form`, `#model-form`, `#signup-business` and
  `#login-email`. Keep them.
- **`package.json` sets `"type": "module"`,** so CommonJS scripts in the repo need `.cjs`.
- **Chromium was missing on 20 Dec** (container rebuilt): `check:integrations` needs
  `npx playwright-core@1.47.2 install chromium`, then `bash tools/browser/setup.sh`.
- **The auth rate limit** (20 per 15 minutes) trips quickly when you script sign-ins against
  port 4400. Run UI scripts against an isolated copy (own `DATA_DIR`, `RATE_LIMIT_AUTH=1000`).
- **The studio's hash links** (`#verify=`, `#reset=`, `#checkout=`) are read at load *and* on
  `hashchange`. `#signup` is read only at load.
- **The existing local `data/onme.db`** was migrated in place. The demo shop was moved to Starter
  and marked verified with the admin tool.

## 10. File map

```
src/            server.ts (routes, static, CSP, /demo, /variants, /privacy, /terms, webhook) · config.ts
                plans.ts (plan catalogue) · routes/ (auth, seller, shop, billing) · services/ (tryon,
                fashn, caps, ipBudget, qr, stats, backup, cleanup, bgremove, billing, mailer,
                accountEmails) · repositories/ (… emailTokens, billing)
                middleware/ · util/ (validate, slug, …) · db/ (schema, migrate, seed)
public/         index.html + landing/ (home: home.css, home.js, claim.js, fonts.css, img/home/)
                shop/ · seller/ · shared/ (tokens.css, app.css, order.js, util.js, api.js) · fonts/
                variants/ (design directions + picker) · legal/ (privacy.html, terms.html, legal.css)
scripts/        admin.ts · fashn-smoke.ts
tests/          *.test.ts (node:test) · e2e/ (jsdom UI) · helpers.ts
tools/browser/  see §6
docs/           pitch/ · design/ (v1–v4, variants-review.md, before-charging.md) · history/
                path-to-production.html
                how-it-works.html · design-review.html
README.md (technical) · OVERVIEW.md (big picture) · SECURITY.md · GUIDE.md · render.yaml · env.example
```
