# OnMe: what's left before launch

_Last updated 20 December 2026._

Everything that can be built has been built and tested. What's left needs **your accounts, your
facts or your decisions**. Work top to bottom. Every setting below is typed into the Render
dashboard (or your local settings file for testing), never into code.

**How to know you're done:** run `npm run check:launch`. It lists every missing item by name and
says "Ready to launch" when nothing blocking is left. It never prints a key or a value.

---

## 1. Put the code somewhere Render can deploy it (~20 min)

Render deploys from a git host, and this folder is deliberately not a git repo.

- [ ] Create a **private** GitHub repository and upload this folder's contents (the export zip).
      `.gitignore` already keeps out `node_modules/`, `data/`, uploaded images and settings files.
- [ ] Create a Render account on a **paid** instance (free instances can't have a disk).
- [ ] In Render: **New → Blueprint**, pick the repository. `render.yaml` sets up one web service,
      a 5 GB disk, Node 22 and the **Singapore** region. A service's region can't be changed later.

## 2. Domain and brand (~1 hour, plus waiting for DNS)

- [ ] **Check the name "OnMe"** before buying anything: a trademark search on IP India, the
      domain, and the Instagram handle. Only a quick web search has been done so far.
- [ ] Buy the domain. In Render, add it to the web service and create the DNS record Render shows.
- [ ] Set **`PUBLIC_BASE_URL`** = `https://yourdomain`. Shop links, QR codes, emails, link
      previews and the sitemap all use it.

## 3. Try-on AI key (~15 min)

- [ ] Pick one: **`AI_PROVIDER`** = `gemini`, `openai` or `fashn`.
- [ ] Add that provider's key: **`GEMINI_API_KEY`**, **`OPENAI_API_KEY`** or **`FASHN_API_KEY`**.
- [ ] Turn on **paid billing** for that key, and set a monthly spending limit in the provider's
      dashboard. Free tiers may use your data (including shoppers' photos) for training.
- [ ] Run **`npm run ai:smoke`** once (one picture). Look at the saved image.
      HTTP 404 means the model name is wrong: set `GEMINI_IMAGE_MODEL` or `OPENAI_IMAGE_MODEL`
      to the name your provider's dashboard shows.
- [ ] **Re-check your plan prices.** Starter (150 looks for ₹999) and Growth (400 for ₹2,499)
      were sized for FASHN at about ₹6.4 a look. Compare with your provider's real price per image.

## 4. Account email (~30 min)

Without this, sellers can't confirm their email or reset a password, so the app won't start in
production.

- [ ] Create a Resend account and verify your domain (it gives you DNS records to add).
- [ ] Set **`EMAIL_TRANSPORT`** = `resend`, **`EMAIL_API_KEY`**, and **`EMAIL_FROM`** =
      `OnMe <hello@yourdomain>`.

## 5. Legal and contact facts (~30 min, plus the lawyer)

The privacy policy and terms are written. These facts fill the blanks on `/privacy`, `/terms` and
`/about`. While one is empty, the page shows it as a `[placeholder]`.

| Setting | What to put |
|---|---|
| `LEGAL_ENTITY_NAME` | Your company or sole-proprietor name |
| `LEGAL_ADDRESS` | Registered address (also shown as the grievance officer's postal address) |
| `LEGAL_CITY` | City whose courts handle disputes |
| `LEGAL_EFFECTIVE_DATE` | The date the policies come into force, e.g. `1 February 2027` |
| `SUPPORT_EMAIL` | Support address (also where people report a misused photo) |
| `GRIEVANCE_OFFICER_NAME` | Name of the grievance officer (DPDP Act) |
| `GRIEVANCE_EMAIL` | Their email (leave empty to use `SUPPORT_EMAIL`) |
| `CONTACT_WHATSAPP` | Optional: a number for "Message us on WhatsApp" on `/about` |

- [ ] **Have a lawyer review `/privacy` and `/terms`**, especially:
  - whether OnMe or each shop is the **Data Fiduciary** for shopper data
  - **parental consent** for under-18 shoppers using their own photo
  - **cross-border transfer** wording: the AI provider and Render's Singapore servers are
    outside India
  - the defaults I chose, so they're yours to confirm: account deletion within **30 days**, a
    grievance reply within **7 days** (resolved within 30), **7** daily backups, a **3-month**
    liability cap, **30 days'** notice to close the service, and "**no refunds for part months**,
    except where the law requires it"
- [ ] After the review, set **`LEGAL_PAGES_APPROVED`** = `true`. This removes the "Draft" line.

## 6. A real showcase shop (~1–2 hours)

`/demo` and every "See a live shop" link need a real shop. Production never seeds the demo one.

- [ ] Sign up on the live site, then add 6–10 real pieces: flat photos on a plain background, the
      same framing each time. Include a saree, a dupatta and a lehenga to see how your AI handles
      them.
- [ ] Set **`DEMO_SHOP_SLUG`** to its link name (the part after `/s/`).
- [ ] Optional: give it a paid allowance with `npm run admin -- set-plan <email> starter`.

## 7. After the first deploy (~30 min)

- [ ] `npm run check:launch` says "Ready to launch" (run it in Render's shell).
- [ ] The startup log shows `onme started` and the right `try-on AI` provider.
- [ ] Open a shop link **inside Instagram's and WhatsApp's browsers on a real Android phone**.
      Try on, pick a size, tap "Message to buy".
- [ ] **Confirm shoppers' real addresses reach the app.** Every abuse limit counts per address.
      If all visitors seem to share one address, adjust `TRUST_PROXY_HOPS` (now `1`).
- [ ] Paste your home page and a shop link into a WhatsApp chat: the preview card should show.
- [ ] Add the domain to **Google Search Console** and submit `https://yourdomain/sitemap.xml`.
- [ ] **Backups:** the app keeps 7 daily copies of the database on the same disk. Also check
      that Render's own disk snapshots are on (they cover the database and the images). Once a
      week, download the newest file from `DATA_DIR/backups` to somewhere off Render. To restore,
      use Render's snapshot restore. Never copy a file over the live `onme.db`.

## 8. Optional, when you're ready

- **Take payments (Razorpay):** complete KYC, create two monthly plans (₹999 and ₹2,499) and a
  webhook to `https://yourdomain/api/billing/razorpay/webhook` with the `subscription.*` events.
  Set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`,
  `RAZORPAY_PLAN_STARTER`, `RAZORPAY_PLAN_GROWTH`, then `RAZORPAY_MOCK=false`. Pay once with a
  test card in test mode first. Until then, payments stay off and everyone is on the free trial,
  which suits a pilot.
- **About page:** it uses the honest, impersonal origin story. If you'd like your own story and a
  photo of you in a real shop, edit `public/about/index.html` (copy notes in
  `docs/website-kit/05-about-page.md`).
- **Pitch deck:** fill the [bracketed] team, traction, ask and contact slides in
  `docs/pitch/OnMe-pitch.pptx` (rebuild steps in `HANDOFF.md` §7).

---

## Decisions already made for you (change any of them if you disagree)

These came out of the 20 December 2026 security and architecture reviews. Each is a deliberate
trade-off, not an oversight.

- **One server, SQLite, one disk.** Right for launch. Each deploy is a short outage (under a
  minute; deploy at a quiet hour), and abuse counters reset on restart; the money caps live in the database and don't.
- **Sign-up says "this email already has an account."** That's kinder to real boutique owners
  and costs little, even though it lets someone check whether an email is registered.
- **A paid plan starts when Razorpay approves the mandate**, before the first charge clears. A
  card that later fails keeps the plan through Razorpay's retry days.
- **Trial accounts don't need a confirmed email to make looks.** This keeps the first try-on
  frictionless. Abuse is bounded instead: 5 new shops per address per day, 60 new looks per
  address per day, and a shared ceiling of 300 looks a day across all trial shops, so paying
  shops are never starved.
- **Uploaded photos up to 40 megapixels are accepted**, so modern phone photos work. At most two
  are processed at once, to keep memory safe.
- **Shop pages stay out of Google** (`noindex`); the home, About and legal pages are indexed.
