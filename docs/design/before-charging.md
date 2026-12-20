# Before charging: design

_2 Nov 2026. Covers HANDOFF §8 item 3: payments, legal pages, password reset and email
verification. Written before code, then reviewed (see "Review" at the end)._

## Goal

A seller can sign up, prove their email, upgrade to Starter or Growth and pay by card or UPI. Their
allowances then change by themselves, and they can cancel. Shoppers and sellers can read a privacy
policy and terms, and know who to complain to. A seller who forgets their password can reset it
without the operator.

Everything works locally with no accounts (mock email, mock payments), like FASHN does today. Going
live means adding keys, not code.

## What stays out

- Plan changes in the middle of a cycle. To change plan, cancel at the end of the cycle, then
  subscribe again.
- GST invoices. Razorpay sends payment receipts; tax invoices need a GSTIN and are an ops decision.
- Changing the account email, and 2FA. Both are useful later and neither blocks charging.

## 1. Legal pages

- **Pages:** `/privacy` and `/terms`, plain HTML in `public/legal/` using the light Showroom
  tokens. The page is one readable column (about 68ch) with headings and no decoration. The grievance
  contact is a section of the privacy page (`/privacy#grievance`), because the DPDP Act expects it
  next to the notice.
- **Facts come from the code, not boilerplate:**
  - The shopper's own photo is processed in memory, sent to FASHN, never written to disk, and the
    result is deleted after 60 minutes.
  - Cookies: `onme_sid` (seller session), `onme_vid` (anonymous shopper visit).
  - Events store a random visitor id, never a name or phone number.
  - Sellers' data: email, business name, handles, uploads.
  - Processors: FASHN (AI), the host, Razorpay (payments) and the email provider.
- **Anything only the business can supply goes in [square brackets]:** legal entity, address,
  grievance officer name and email, the city for jurisdiction.
- **Each page starts with one line:** "Draft for legal review: not yet in force." Delete that line
  once a lawyer has approved the page.
- **Links:**
  - the footer of the home page, shop and studio
  - the shop's photo-consent line ("See how we handle your photo")
  - the studio sign-up ("By creating an account you agree to the Terms and Privacy Policy")

## 2. Email: verification and password reset

**Mailer** (`src/services/mailer.ts`) has one interface and two transports:

- **`outbox`** (default): writes each message as a JSON file to `data/outbox/` and logs that one
  was written. Links are never logged. The local developer opens the file. Production warns at
  startup if this transport is still in use.
- **`resend`:** an HTTPS POST to `api.resend.com/emails` with `EMAIL_API_KEY`. It sends an
  `Idempotency-Key` header and a 10-second timeout, and needs no new npm package.

**Tokens** (`email_tokens` table):

- **Value:** 32 random bytes (`randomToken()`). Only the SHA-256 is stored, as with sessions.
- **Purpose:** each token is for either `verify` or `reset`. It's single use (`used_at`), with an
  expiry of 48 hours for `verify` and 30 minutes for `reset`.
- **One live token per seller per purpose:** issuing a new one deletes the older ones.
- **The link carries the token in the URL fragment** (`/seller#reset=…`). A fragment is never sent
  to the server, never written to access logs and never sent in a Referer. The studio reads it,
  POSTs it, then strips it from the address bar.

**Flows:**

- **Sign-up:** sends a verification email. The studio shows one quiet line under the header:
  "Confirm your email: we sent a link to x@y. Send again". The line stays until the email is
  confirmed.
- **Verify:** `POST /api/auth/verify-email {token}` sets `sellers.email_verified_at`.
- **Forgot password:** this is a link on the sign-in form, which opens an email field.
  - `POST /api/auth/password-reset {email}` always replies 202 with the same message, whether or
    not the account exists (no enumeration).
  - It's rate-limited by `authLimiter`, and to 3 reset emails per seller per hour.
  - The whole send (rate check, token write, email) runs after the response, via `setImmediate`, so
    response timing is the same for known and unknown emails.
- **Reset:** `POST /api/auth/password-reset/confirm {token, password}`.
  - It checks the new password against the existing password rules.
  - It sets the new hash, clears failed logins and any lock, and signs out every session.
  - It marks the email as verified, because the seller has just proved they can read that inbox.
  - The seller then signs in.
- **Verification gate:** a seller must have a verified email before starting a paid subscription.
  Nothing else is gated, so the trial stays frictionless. The demo seller is seeded as verified.

## 3. Payments: Razorpay subscriptions

**Why hosted checkout:**

- A subscription's `short_url` is a hosted Razorpay payment page. Redirecting to it means no
  third-party script, so the CSP stays `default-src 'self'`.
- OnMe never sees card or UPI details (PCI scope stays with Razorpay).

**Config:**
- **Settings:** `RAZORPAY_MOCK` (default `true`), `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`,
  `RAZORPAY_WEBHOOK_SECRET`, `RAZORPAY_PLAN_STARTER` and `RAZORPAY_PLAN_GROWTH` (plan ids made in
  the Razorpay dashboard, at ₹999 and ₹2,499 monthly).
- **Live mode requires all of them.** Startup refuses if any is missing, the same pattern as
  FASHN.
- **Mock mode only works on a developer's machine:** not production, *and* `PUBLIC_BASE_URL` is a
  local `http://` address. Anywhere else, billing is `off`: the upgrade button says "Online
  payments aren't switched on yet", and the mock routes return 404, so nobody can upgrade for free.

**Data:**
- `subscriptions (id, seller_id, plan, status, short_url, current_end, cancel_at_cycle_end,
  created_at, updated_at)`. `id` is Razorpay's `sub_…`.
- `billing_events (event_id PRIMARY KEY, received_at)`: Razorpay retries webhooks, so a duplicate
  `x-razorpay-event-id` is skipped.

**Endpoints:**

- `GET /api/seller/billing` returns:
  - mode (`live`, `mock` or `off`) and whether the email is verified
  - the plans from `src/plans.ts`
  - the current subscription (plan, status, renewal date, cancelling or not)
- `POST /api/seller/billing/subscribe {plan}`:
  - **Checks:** the seller is signed in, the request has the CSRF token, the email is verified, and
    the seller isn't already active.
  - **Creates the subscription** with `total_count: 120`, `customer_notify: true` and
    `notes.seller_id`.
  - **Stores the row and returns `{ checkoutUrl }`.** The server checks the host is `rzp.io` or
    `*.razorpay.com` before returning it, so it can't become an open redirect.
- `POST /api/seller/billing/cancel` calls Razorpay's cancel with `cancel_at_cycle_end: true`. The
  plan stays until the cycle ends, then the `subscription.cancelled` webhook downgrades it.
- `POST /api/billing/razorpay/webhook` handles Razorpay's events:
  - **Signature:** it reads the raw body (`express.raw`, 64 KB cap) and checks the HMAC-SHA256
    against `X-Razorpay-Signature`, comparing in constant time. A mismatch returns 400.
  - **No session or CSRF:** the signature is the authentication, so the route is mounted before
    the JSON parser and the same-origin check.
  - **The plan comes from our own `subscriptions` row,** found by subscription id. It's never
    taken from `notes` or the amount in the payload. The payload's `plan_id` must match the
    configured id for that plan.
  - **`authenticated`, `activated`, `charged` and `resumed`:** the subscription becomes active,
    and the seller gets the plan and its allowances from `PLANS`.
  - **`pending`:** the seller keeps the plan while Razorpay retries (grace).
  - **`halted`, `cancelled`, `completed`, `expired` and `paused`:** the seller goes back to the
    trial allowance. The plan name becomes `trial` and their data is kept.
  - **Events for an old subscription** (one that isn't the seller's latest) are recorded but don't
    change the plan.
- **Mock mode** (`RAZORPAY_MOCK=true`, not production):
  - `subscribe` returns `checkoutUrl: /seller#checkout=<sub_mock_…>`. The studio shows a clearly
    labelled demo payment screen with "Pay ₹999 (demo)" and "Cancel".
  - "Pay" calls `POST /api/seller/billing/mock/complete`, which goes through the same event
    handler as a real `subscription.activated`. Mock cancel goes through the same `cancelled`
    path, at once.

**Studio UI:**
- **Settings gets a "Plan" section,** in the existing `settingsSection` pattern rather than a new
  tab.
- **It shows the current plan:** name, this month's new looks and own-photo looks, and the renewal
  date.
- **Then the other plans as two plain rows:** name, price, allowance and a button. No cards in a
  grid and no badges.
- **If the email isn't verified,** the button is replaced by the line "Confirm your email first",
  with "Send again".
- **When cancelling,** the section shows "Cancels on 2 Dec 2026", with the cancel button hidden.

## 4. Threats and how each is handled

| Threat | Control |
|---|---|
| Forged webhook gives a free plan | HMAC on the raw body, constant-time compare, plan from our DB, plan_id cross-check |
| Replayed webhook | `billing_events` idempotency, status transitions are idempotent |
| Upgrading another seller | Seller id from the session only; subscription rows scoped by seller_id |
| CSRF on subscribe/cancel | Existing `requireCsrf` on all seller POSTs |
| Mock upgrade in production | Mock needs non-production **and** a local http `PUBLIC_BASE_URL`; otherwise `off`, mock routes 404 |
| Late or out-of-order webhooks | Decisions follow `entity.status`; events older than `last_event_at` are ignored; cancelled, completed or expired never revive |
| Event marked handled but lost | Event id recorded and applied in one transaction |
| Missed webhooks | The cleanup job re-fetches live subscriptions more than 2 days past `current_end` |
| Double checkout | One subscribe per seller at a time; only another *live* subscription counts as newer |
| Changed plan ids block downgrades | `plan_id` checked only when granting, against the id stored on our row |
| Webhook overrides a hand-set plan | Ending only downgrades if the seller is still on that subscription's plan |
| Open redirect via checkoutUrl | Host allow-list on the server before returning |
| Reset token theft | Fragment-only links, hashed at rest, 30-minute single use, sessions revoked on reset |
| Account enumeration via reset | Same 202 response and timing for any email |
| Email bombing | authLimiter + 3 reset emails per seller per hour + 1 live token per purpose |
| Secrets in logs | Tokens and links never logged; outbox is under `data/` (0700) |
| Payment details | Never touch OnMe: hosted Razorpay page |

## 5. What you'll need to supply to go live

1. **A Razorpay account** with Subscriptions enabled, and two monthly plans (₹999 and ₹2,499). Put
   their ids in `RAZORPAY_PLAN_*`.
2. **A Razorpay webhook** pointing at `https://<domain>/api/billing/razorpay/webhook`, with the
   subscription events above and a secret in `RAZORPAY_WEBHOOK_SECRET`.
3. **A Resend account** (or another provider: the mailer has one seam) with your sending domain
   verified. Set `EMAIL_TRANSPORT=resend`, `EMAIL_API_KEY` and `EMAIL_FROM`.
4. **The bracketed details** in `/privacy` and `/terms`, then a lawyer's review.

## Review (before building)

- **Hosted page vs embedded Checkout:** I checked whether to embed Razorpay's Checkout script
  instead. It would need `script-src` and `frame-src` for `checkout.razorpay.com`, which weakens
  the strictest part of our security. The hosted page costs one redirect, so the hosted page it is.
- **Downgrading to the trial allowance on cancel:** a former payer gets 25 looks, the same as a
  newcomer. That's the honest default, and the seller's data is kept. If you want a grace month,
  it's one line in the handler.
- **`total_count: 120`:** Razorpay needs a finite count. 120 monthly cycles is 10 years; a
  subscription that runs out sends `completed` and downgrades cleanly.
- **Sending the verification email at sign-up while the trial stays open:** this keeps the first
  try-on frictionless, which is the product's whole pitch. Only money needs the proof.
- **Scope check:** no new npm packages. Everything uses `node:crypto`, `fetch` and Express's
  built-in `express.raw`.

## Review (after building)

An independent review of the code found no way to forge a webhook and no way to reach another
seller's subscription. It did find nine issues, all now fixed and covered by tests in
`tests/billing-webhook.test.ts` and `tests/billing-off.test.ts`:

1. **A changed plan id blocked downgrades.** The `plan_id` check ran on downgrades too.
2. **Late webhooks could re-grant a cancelled plan.** Decisions followed the event name, not the
   status.
3. **Mock mode relied on `NODE_ENV` alone.**
4. **An event could be marked handled, then lost** if applying it failed.
5. **Nothing caught missed webhooks.**
6. **Double or abandoned checkouts could charge without granting a plan.**
7. **Webhooks overrode plans the operator set by hand.**
8. **A small timing difference** in reset requests could reveal which emails have accounts.
9. **The demo checkout could show the wrong plan's price.**

Known and accepted: if a seller pays two checkout links, both subscriptions bill. The operator
cancels one in the Razorpay dashboard.
