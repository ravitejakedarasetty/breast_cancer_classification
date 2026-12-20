# Step 7: Launch checklist

_Built from checks run on 9 Nov 2026 against the app (`npm run dev`, port 4400) and the kit pages.
Results are measured unless marked "you"._

## What the checks found

| Area | Result | Status |
|---|---|---|
| **Pages** | Home, live demo shop, shop not-found, studio, `/privacy` and `/terms` all load. The kit's home pages (Steps 3–4) open from file with no console errors. | ✅ |
| **Forms** | The 27-step real-browser check passes: shop-name form → sign-up pre-filled, add piece, AI model, contact details, try-on (model and own photo, consent-gated), size, "Message to buy". 136/136 server tests pass, including sign-up, sign-in, password reset, email confirmation and billing. | ✅ |
| **Links** | Every internal link in the app resolves (integration check). **The kit pages link to `about.html`, which doesn't exist yet:** Step 5 wrote the copy, not the page. | ⚠ Build `/about` before launch, or remove the link |
| **Speed** (throttled mid-range phone) | Largest paint: home 0.8 s, shop 1.8 s, sign-in 1.6 s; Google's "good" limit is 2.5 s. Layout shift: 0.07 or less; the limit is 0.1. Home page 457 KB in 12 requests. | ✅ |
| **Phones (390 px)** | No sideways scrolling on any page. Accessibility checks (axe): no violations on home, shop, studio, privacy or terms. | ✅ |
| **Tap targets** | On the shop page, the footer links "OnMe", "Privacy" and "Terms" are 17 px tall (minimum 24 px). | ⚠ Fix: give `.shop-footer a` `display: inline-flex; min-height: 24px` |
| **Privacy page** | `/privacy` exists, with a grievance-officer section, but it's a **draft** with [bracketed] details. | ⚠ You: fill in the details, get a lawyer's review |

## The checklist

Work top to bottom. Each line is done when its check passes.

### 1. Domain

- [ ] **Buy the domain** and matching handles: run the trademark (IP India), domain and Instagram
  handle checks for "OnMe" first (HANDOFF §8, item 6).
- [ ] **Point the domain at Render:** add the custom domain to the web service, then create the DNS
  record Render shows (CNAME for `www`; ALIAS/ANAME or A for the apex).
- [ ] **Wait for HTTPS:** Render issues the certificate itself. Check it: `https://yourdomain`
  shows a padlock, and `http://` redirects to it.
- [ ] **Set `PUBLIC_BASE_URL=https://yourdomain`.** Shop links, QR codes and email links are built
  from it, and the app refuses to start in production without `https://`.

### 2. Hosting (`render.yaml`)

- [ ] **Deploy the blueprint:** one web service plus a 5 GB disk. `NODE_ENV=production` and
  `TRUST_PROXY_HOPS=1` are already set in the file.
- [ ] **Type the secrets into the Render dashboard** (never into files):
  - `AI_PROVIDER` (`fashn`, `gemini` or `openai`) and that provider's key: `FASHN_API_KEY`,
    `GEMINI_API_KEY` or `OPENAI_API_KEY`
  - `EMAIL_TRANSPORT=resend`, `EMAIL_API_KEY`, `EMAIL_FROM`
  - `RAZORPAY_*` (or leave `RAZORPAY_MOCK=true` to launch with payments off)
- [ ] **Check startup:** the log shows `onme started` and **no** warnings about outbox email, mock
  FASHN or a missing showcase shop.
- [ ] **Create a real showcase shop** and set `DEMO_SHOP_SLUG` to its link name. `/demo` must open
  it.
- [ ] **Run `npm run ai:smoke`** once with the production key (1 picture). Check the saved image.
- [ ] **Check backups:** after 24 hours, `DATA_DIR/backups` holds a dated `.db` file.

### 3. Forms and journeys (test on the live domain, on a phone)

There's no contact form on the site. Contact is "Message us on WhatsApp" (About page) and the
grievance email (privacy page), so test those links instead.

- [ ] **Shop-name form:** type a name, then submit. Sign-up opens with the name filled in.
- [ ] **Sign-up:** the confirmation email arrives (check spam too) and its link confirms the email.
- [ ] **Forgot password:** the email arrives, the link works once, and old sessions are signed out.
- [ ] **Payment:** in Razorpay **test mode**, subscribe to Starter with a test card. The plan
  changes to 150 looks. Cancel, then check the plan ends at the period's end.
- [ ] **Shopper:** open the showcase shop from an Instagram bio link (inside Instagram's browser).
  Try on, pick a size, tap "Message to buy", and WhatsApp opens with the message.
- [ ] **Own photo:** the consent box is required, and the preview disappears after 60 minutes.
- [ ] **"Message us on WhatsApp"** and the grievance email open the right number and address.

### 4. Broken links

- [ ] **Run `npm run check:integrations`** against the release. It must say "27/27 checks passed".
- [ ] **Build `/about`** from `05-about-page.md`, or remove the About links from the marketing
  pages.
- [ ] **Change `APP_URL`** in the kit page's script from `http://localhost:4400` to the live
  domain, if you use that page.
- [ ] **Click every footer link** on the home, shop and legal pages on the live domain.

### 5. Privacy page and legal

- [ ] **Fill every [bracket]** in `/privacy` and `/terms`: legal entity, address, grievance
  officer, refund policy and city.
- [ ] **Get a lawyer's review** for the DPDP Act, including who is the Data Fiduciary for shopper
  data, then delete the "Draft" line on both pages.
- [ ] **Check the links:** privacy and terms are linked from the home footer, the shop footer, the
  photo-consent line and sign-up. They already are; confirm them on the live domain.

### 6. Search and sharing (from `06-seo.md`)

- [ ] **Add `robots.txt`** (block `/seller` and `/api/`) and `sitemap.xml`.
- [ ] **Add canonical links** and Open Graph tags with a 1200×630 flat → worn image. Paste the
  link into a WhatsApp chat to see the preview card.
- [ ] **Verify the domain in Google Search Console** and submit the sitemap.

### 7. Speed and phones (re-check on the live domain)

- [ ] **Run the speed audit:** `node tools/browser/audit-ui.mjs https://yourdomain`. Largest paint
  must stay under 2.5 s and layout shift under 0.1 on every page.
- [ ] **Test on one real Android phone** (mid-range, mobile data), on WhatsApp's and Instagram's
  in-app browsers.
- [ ] **Fix the shop footer tap targets** (above).

## Launch day: the first three things to share

None of these claim customers or results you don't have. Each points at the live demo, so people
see the product rather than hear about it.

1. **A 15-second reel on OnMe's Instagram:** the flat kurta photo, the worn preview, then the
   WhatsApp order message appearing. Caption: "Let shoppers see it on before they DM. Free for your
   first 25 looks." The bio link goes to the home page.
2. **A personal message to 15–20 boutiques you know** (the pilot list): one line on what it is, the
   link to the demo shop, and an offer to set up their shop link with them on a call. Ask for honest
   feedback, not a testimonial.
3. **The demo-shop link in two boutique-owner communities you already belong to** (for example a
   Jaipur or Surat seller WhatsApp group). Ask to try it, posted once and following each group's
   rules on promotion.

After launch: watch the sign-up-to-first-try-on rate in the studio stats. When the first pilot
boutique agrees, fill the hidden "What boutiques say" slot with their real words.
