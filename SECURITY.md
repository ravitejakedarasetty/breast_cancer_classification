# Security

This is the technical list of protections in OnMe, and where each lives. The plain-English
version is in [GUIDE.md §9](GUIDE.md).

## Authentication & sessions — `src/routes/auth.ts`, `src/middleware/session.ts`, `src/util/crypto.ts`

- Passwords hashed with **scrypt** (N=2¹⁵, r=8, p=1, 16-byte random salt; OWASP minimum). Hash
  parameters are stored per hash and old hashes are upgraded on login.
- Passwords: 10–128 characters (length over complexity, NIST SP 800-63B).
- Login runs a full hash for every attempt — unknown email, wrong password or locked account —
  and returns the same 401 message in all three cases (no timing oracle, no account enumeration
  via lockout). Sign-up does reveal an email is taken (usability trade-off, rate limited).
- Account lockout: 15 minutes after 10 consecutive failures, plus an IP rate limit
  (20 auth requests / 15 min by default). An expired lock resets the counter, so an attacker
  can't keep a seller locked out with one guess every 15 minutes.
- Sessions also expire after 72 hours idle; operators can reset a password with
  `npm run admin -- reset-password <email>`, which signs the seller out everywhere.
- Session token: 256-bit CSPRNG value in an `HttpOnly`, `SameSite=Lax` cookie; `Secure` and the
  `__Host-` prefix whenever the site is served over HTTPS. Only the token's SHA-256 is stored.
- A fresh token on every login (no session fixation); absolute expiry (default 7 days); logout
  deletes the session server-side.

## CSRF & cross-origin — `src/middleware/session.ts`, `src/middleware/security.ts`

- Every state-changing seller request must send the session's CSRF token in `X-CSRF-Token`
  (synchroniser-token pattern, constant-time comparison).
- Defence in depth: any non-GET API request a browser marks as cross-site (`Origin` mismatch or
  `Sec-Fetch-Site: cross-site`) is refused, including the public try-on endpoint.

## Access control — `src/routes/seller.ts`, `src/repositories/*`

- Deny by default: all `/api/seller/*` routes require a live session.
- Every seller query is scoped by `seller_id` in SQL (no IDOR); foreign ids return 404.
- Random 128-bit ids (not sequential), validated by pattern before use.
- Responses use explicit DTOs (`src/types.ts`); the public shop DTO excludes email, plan, caps
  and the seller's AI model prompts.

## Input validation & injection — `src/util/validate.ts`, `src/repositories/*`

- zod strict schemas: unknown fields are rejected (no mass assignment), with length, format and
  range limits; control characters are blocked.
- All SQL is parameterised; dynamic UPDATEs only use allow-listed column names.
- JSON bodies are capped at 32 KB.

## Uploads & images — `src/middleware/upload.ts`, `src/util/images.ts`

- Memory-only uploads (multer), 8 MB, one file, limited fields/parts.
- Every image is decoded and re-encoded by sharp: non-images (including SVG) are rejected, EXIF/GPS
  metadata is stripped, pixel count is limited (decompression bombs).
- Stored names are server-generated (`<random id>-<content hash>.jpg`); paths are resolved with a
  traversal guard. AI output is re-encoded before storage too.

## Shopper privacy — `src/services/tryon.ts`, `src/services/cleanup.ts`, `src/routes/shop.ts`

- The shopper's own photo is processed **in memory only** and never written to disk or logs
  (asserted by `tests/privacy.test.ts`, which scans the disk after a personal try-on).
- Personal results are stored outside the public folder, served only to the visitor who created
  them (`Cache-Control: no-store`), and deleted exactly at `PERSONAL_RESULT_TTL_MINUTES` by a
  timer, with the cleanup job and an orphan-file sweep as safety nets.
- Visitor ids are random and carry no personal data.

## Cost controls (abuse of a paid API) — `src/repositories/cache.ts`, `src/services/tryon.ts`

- Cache-first: a (model + garment) look is generated once and reused for free.
- Per-visit and per-seller monthly caps are checked and charged in **one immediate SQLite
  transaction**, so concurrent requests cannot overshoot them (tested with bursts).
- Concurrent requests for the same look share one generation (only successes are shared — one
  shopper's error is never handed to another).
- Refunds only when nothing was billed (FASHN never accepted the job, or reported it failed);
  anything after that stays counted, so real spend cannot exceed the caps through retries.
- If a seller changes or deletes an item mid-generation, the result is discarded (no orphan file).
- Reservations cut off by a crash are released and refunded at start-up and by the cleanup job.
- Per-address limits: 30 try-on requests/min, and 60 **new** generations/day (cache hits are
  free) so clearing cookies cannot drain a seller's monthly budget. IPv6 clients are grouped
  by /56 so rotating addresses doesn't help; own-photo looks are also capped per shop per hour.
- **Abuse of free sign-ups:** new accounts start on a 25-look trial allowance; the operator
  upgrades real sellers. A platform-wide daily cap (`PLATFORM_DAILY_GENERATION_CAP`) is a
  circuit breaker on total AI spend, checked in the same atomic transaction.
- Catalogue and model limits are checked inside the insert transaction (no parallel overshoot);
  images more than 4:1 long/thin are rejected before any paid call.

## Third-party API (FASHN) — `src/services/fashn.ts`

- API key only from the environment, only sent server-to-server over TLS, never to browsers or logs.
- Responses are schema-validated; redirects are refused; requests time out.
- **SSRF guard:** results are only downloaded from `https://*.fashn.ai` (no credentials, no
  custom ports) — or decoded directly when FASHN returns base64.
- Response bodies are read as streams with hard byte caps (24 MB JSON, 15 MB images), so a
  missing or false `Content-Length` cannot make the server buffer unbounded data.

## Headers & errors — `src/middleware/security.ts`, `src/middleware/errors.ts`

- helmet: strict CSP (`script-src 'self'`, no inline script/style, `frame-ancestors 'none'`),
  `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Cross-Origin-Resource-Policy`, HSTS in
  production; `Permissions-Policy` disables camera/mic/geolocation; `X-Powered-By` removed.
- Generic error responses; details (never secrets) are logged as JSON with secret-looking keys
  redacted (`src/util/logger.ts`). Seller and auth API responses are `Cache-Control: no-store`.
- In production the origin check accepts only `PUBLIC_BASE_URL` (the Host header is not
  trusted), `/api/health` reveals nothing but status, and the server refuses to start unless
  `TRUST_PROXY_HOPS` is set explicitly.
- Shop stats can't be inflated: views are de-duplicated per visitor and per address, buy taps
  per shopper and piece, and buy-tap events have their own rate limit.
- Server timeouts bound slow clients; the server binds to loopback unless `HOST` is set.

## Front end — `public/shared/util.js`

- All dynamic content is inserted with `textContent`/attributes (no `innerHTML`); URLs pass an
  allow-list (`safeUrl`). Hostile shop/garment names are covered by an XSS UI test.

## Data at rest & operations

- The database file is owner-only (0600) in an owner-only folder; daily consistent backups use
  SQLite's online backup API (`src/services/backup.ts`) and are owner-only too.
- `npm start` runs with production dependencies only (verified with a clean `npm ci` install).

## Configuration — `src/config.ts`

- Fails fast on unsafe settings: real mode without a key, non-HTTPS `PUBLIC_BASE_URL` in
  production, or a seed password in production.

## Dependencies

- Few, widely used packages (express, helmet, express-rate-limit, multer, better-sqlite3, sharp,
  qrcode, zod); versions pinned by `package-lock.json`. Run `npm audit` regularly
  (0 known vulnerabilities at build time).

## Before going live

- Serve over HTTPS behind a reverse proxy and set `TRUST_PROXY_HOPS`.
- Back up `data/onme.db`; restrict file permissions on `data/`.
- Run `/security-review` (or an equivalent review) on any further changes.
