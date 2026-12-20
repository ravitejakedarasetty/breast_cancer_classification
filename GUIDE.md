# OnMe — a plain-English guide to how it works

This guide explains the whole project in everyday language, assuming you're newer to web
apps. Read it top to bottom and you'll understand what every part does and why it's there.
There's a glossary at the end — if a word looks unfamiliar, it's probably defined there.

---

## 1. The idea in one paragraph

Instagram clothing sellers photograph their stock and sell over DMs. Shoppers hesitate
because they can't tell how a kurta or dress will actually look worn. **OnMe** gives each
seller a single web link (and a matching QR code) they can put in their bio or send on
WhatsApp. A shopper opens it, taps an item, and sees it worn — either on a model the seller
set up, or on the shopper's own uploaded photo. The "worn" image is created by an outside AI
service (FASHN) that we rent; we don't build the AI ourselves. We charge sellers a monthly
subscription. The clever, valuable part isn't the AI — it's making it effortless for a
non-technical seller to set up, and keeping our AI costs under tight control.

Think of it as a **magic mirror you can hand to a customer as a link**.

---

## 2. The two people the app serves

Everything in the app exists for one of two users:

- **The seller** (the boutique owner). They log in to a private dashboard, upload their
  clothes, set up one or more "models," and get their shareable link + QR. They can see
  simple stats.
- **The shopper** (the seller's customer). They never log in. They just open the seller's
  link on their phone, browse the clothes, and try things on.

There's also a third page — a **landing page** (the marketing home page at `/`) whose only
job is to explain the product to new sellers and send them to sign up.

So there are three "faces" (we call them *surfaces*):

| Surface          | Web address     | Who uses it | What it's for                         |
| ---------------- | --------------- | ----------- | ------------------------------------- |
| Landing page     | `/`             | New sellers | Explain the product, link to sign-up  |
| Seller dashboard | `/seller`       | Sellers     | Manage catalogue, models, link, stats |
| Shopper page     | `/s/<shop-name>`| Shoppers    | Browse + try on clothes               |

---

## 3. How the pieces fit together (the big picture)

A web app has two halves that talk to each other:

- **The front end** — the pages that run *in the shopper's or seller's browser* (HTML for
  structure, CSS for looks, JavaScript for behaviour).
- **The back end** — a program running *on a server* that holds the data, does the real
  work, and talks to the AI. The browser can't be trusted (anyone can tinker with it), so
  all the important decisions and secrets live here.

They talk over the internet using an **API**: the front end sends a request like
"try garment X on model Y," and the back end sends back an answer (an image, or an error).

```
   BROWSER (front end)                    SERVER (back end)                 OUTSIDE
 ┌─────────────────────┐   request   ┌────────────────────────┐        ┌──────────┐
 │  Landing / Seller /  │ ─────────►  │  Express web server     │        │  FASHN   │
 │  Shopper pages       │            │   ├─ checks who you are  │ ─────► │  AI API  │
 │  (HTML/CSS/JS)       │ ◄───────── │   ├─ validates input     │ ◄───── │ (rented) │
 └─────────────────────┘   answer    │   ├─ enforces cost caps  │        └──────────┘
                                      │   ├─ caches results      │
                                      │   └─ reads/writes the DB │
                                      │            │             │
                                      │      ┌─────▼─────┐       │
                                      │      │  SQLite   │       │  (one local file:
                                      │      │  database │       │   data/onme.db)
                                      │      └───────────┘       │
                                      └────────────────────────┘
```

**The technology, and why each was chosen:**

| Part            | What we used            | Why (in plain terms)                                        |
| --------------- | ----------------------- | ----------------------------------------------------------- |
| Server language | Node.js + TypeScript    | Popular, one language (JavaScript) front and back; TypeScript catches mistakes before running. |
| Web framework   | Express                 | The standard, boring, well-understood way to build a web server in Node. |
| Database        | SQLite (`better-sqlite3`)| A whole database that's just **one file** — nothing to install or run separately. Perfect for a small app. |
| Images          | `sharp`                 | Fast, safe image processing (resize, clean up, strip hidden data). |
| AI try-on       | FASHN API               | We rent the AI. Our code just sends it images and gets one back. |
| Front end       | Plain HTML/CSS/JS       | No heavy framework — smaller, simpler, loads fast on phones. |

---

## 4. The shopper's journey, step by step

This is the heart of the app. Here's exactly what happens when a shopper taps an item.

1. The shopper opens `https://yourshop.com/s/silk-and-story-ab12`. The server sends back the
   shopper page (`public/shop/index.html`).
2. That page's JavaScript (`public/shop/app.js`) reads the shop name from the address and
   asks the back end: `GET /api/shop/silk-and-story-ab12`. The back end replies with the
   shop's name, its models, and its list of clothes.
3. The page shows a grid of garments. The shopper taps "Rose Anarkali Kurta."
4. The page sends `POST /api/shop/silk-and-story-ab12/tryon` with the garment's id and the
   chosen model's id.
5. The back end now does the important sequence (this all lives in
   `src/services/tryon.ts`):
   - **Have we made this exact image before?** It builds a "cache key" — a fingerprint of
     *this model + this garment* — and checks the database. If a finished image already
     exists, it returns it instantly. **No AI is called, nothing is charged.** This is the
     single most important cost-saving idea in the app.
   - **If not, can we afford it?** It checks two limits (explained in section 6). If either
     is hit, it politely refuses.
   - **Reserve, then generate.** In one quick, all-or-nothing database step it "claims" the
     job and counts the cost, so two shoppers can't accidentally both pay for the same
     picture. Then it sends the model image + garment image to FASHN (or, in demo mode,
     makes a placeholder preview itself), waits a few seconds, saves the result, and
     remembers it in the cache.
6. The page shows the finished try-on image, the price, and a "Message to buy" button that
   opens the seller's Instagram.

If the shopper taps the *same* item again, step 5 finds it in the cache and returns it
immediately — free.

---

## 5. The seller's journey, step by step

1. The seller goes to `/seller` and signs up (business name, email, password). The back end
   safely scrambles their password (never stores the real one) and creates their account
   with a unique shop link like `silk-and-story-ab12`.
2. In **Catalogue**, they add items: upload a photo, type a name, pick a category and price.
   When they upload, the server cleans the image (trims plain backgrounds, strips hidden
   data) and stores it.
3. In **Models**, they either upload a photo of a model, or type a description and let the AI
   generate one. They pick a default model.
4. In **Share**, they copy their link and download their QR code to put in their Instagram
   bio.
5. In **Stats**, they see how many people viewed the shop, how many try-ons happened, and
   which items are most popular.
6. In **Settings**, they choose their **promise mode** (next section) and edit their profile.

---

## 6. The five ideas that make this app what it is

### a. Mock mode vs. real mode
The app can run **without any AI key at all**. In "mock mode" (the default), when a try-on is
requested the server just composites the garment over the model and stamps a "DEMO" label —
a stand-in image, made locally, costing nothing. This lets you show the whole product to
sellers and test everything before spending a rupee. When you're ready, you put a real FASHN
key in the config and flip `FASHN_MOCK=false`, and now real AI try-ons happen. *The rest of
the app doesn't change* — only the one function that makes the image is different.
(See `src/services/fashn.ts`.)

### b. Caching (make each picture once)
Every AI try-on costs money. If 50 shoppers all try the same dress on the same model, we
should pay for that image **once** and reuse it 49 times. That's caching: after we make an
image, we store it under a fingerprint of "(model + garment)", and future requests for the
same pair get the stored copy instantly. This is why the app "generates on demand and
caches."

### c. The two cost caps (the "money gate")
Because we pay per AI image, we must stop costs from running away. There are two limits, and
they only ever count *real* generations (cache reuse is always free):
- **Per-session cap:** a single shopper can only trigger so many new try-ons per visit
  (default 15). Stops one person burning through a seller's budget.
- **Per-seller monthly cap:** each seller's plan includes a monthly number of generations
  (Starter 150, Growth 400; see `src/plans.ts`). Shoppers' own-photo try-ons have their own
  ceiling inside that number (Starter 50, Growth 150), because they can never be reused.
  Once a limit is hit, those new generations pause until next month.

These are enforced *atomically* — in one indivisible database step that checks the limit and
counts the cost together — so even if many shoppers tap at the exact same moment, the caps
can't be overshot. (See `reserveGeneration` in `src/repositories/cache.ts`, called from
`src/services/tryon.ts`.) If the AI call then fails, the reservation is released and both
counters are refunded — nobody is charged for a picture that was never made.

### d. Promise mode (on a model, or on themselves)
There are two different ways to "try on," and they're genuinely different products, so each
seller chooses per shop:
- **model** — shoppers see clothes on the seller's chosen model.
- **personal** — shoppers upload their own photo and see clothes on *themselves*.
- **both** — the shopper picks which they want.

The app supports all three via a single setting, so real sellers can decide what works.

### e. Privacy (we don't keep shopper photos)
When a shopper uploads their own photo, that photo is used **only in the computer's memory to
make the try-on, and is never saved to disk**. The resulting image is kept briefly (so tapping
the same item again is free) and then automatically deleted by a background cleanup job; FASHN
also deletes everything on its side after 72 hours. The shopper page says this clearly. This
matters both ethically and legally (India's data-protection rules).

---

## 7. A tour of the folders

```
Project/
├─ src/                  ← the back end (server code, TypeScript)
│  ├─ server.ts          ← starts everything, decides the order things run in
│  ├─ config.ts          ← reads settings (from environment / .env), refuses unsafe setups
│  ├─ types.ts           ← the shared "shapes" of our data (what a Seller/Garment looks like)
│  │
│  ├─ routes/            ← the API endpoints: what to do for each web address
│  │   ├─ auth.ts        ←   sign up / log in / log out
│  │   ├─ seller.ts      ←   everything the dashboard needs (needs login)
│  │   └─ shop.ts        ←   the public shopper endpoints (catalogue + try-on)
│  │
│  ├─ services/          ← the "business logic" — the real thinking
│  │   ├─ tryon.ts       ←   the core try-on flow (cache → caps → generate)
│  │   ├─ fashn.ts       ←   talks to the AI (and the demo/mock version)
│  │   ├─ caps.ts        ←   the cost-limit helper
│  │   ├─ bgremove.ts    ←   cleans up garment photos
│  │   ├─ cleanup.ts     ←   background job: delete old sessions/photos
│  │   ├─ stats.ts       ←   builds the seller's numbers
│  │   └─ qr.ts          ←   makes the QR code
│  │
│  ├─ repositories/      ← the only code that reads/writes the database (one file per thing)
│  │   ├─ sellers.ts  models.ts  garments.ts  cache.ts  events.ts  sessions.ts
│  │
│  ├─ middleware/        ← code that runs on EVERY request, before the routes
│  │   ├─ security.ts    ←   security headers + rate limiting
│  │   ├─ session.ts     ←   "who is logged in?" + CSRF protection
│  │   ├─ visitor.ts     ←   gives each shopper an anonymous id (for caps/stats)
│  │   ├─ upload.ts      ←   handles file uploads safely
│  │   └─ errors.ts      ←   turns any failure into a safe, generic response
│  │
│  ├─ util/              ← small reusable helpers
│  │   ├─ crypto.ts      ←   passwords, random ids, fingerprints
│  │   ├─ images.ts      ←   validate + clean + save images
│  │   ├─ validate.ts    ←   check that incoming data is the right shape
│  │   ├─ slug.ts        ←   makes the shop link name
│  │   └─ logger.ts      ←   writes log lines (never secrets)
│  │
│  └─ db/                ← the database itself
│      ├─ schema.sql     ←   the table definitions (the "shape" of the database)
│      ├─ index.ts       ←   opens the database file
│      ├─ migrate.ts     ←   creates the tables
│      └─ seed.ts        ←   fills a demo shop with sample data
│
├─ public/               ← the front end (what the browser downloads)
│  ├─ index.html + landing/  ← the marketing landing page
│  ├─ seller/            ← the seller dashboard (index.html + app.js + styles.css)
│  ├─ shop/              ← the shopper page (index.html + app.js + styles.css)
│  ├─ shared/            ← design system + helpers used by all pages
│  │   ├─ tokens.css     ←   colours, fonts, spacing (one source of truth)
│  │   ├─ app.css        ←   reusable buttons/cards/forms
│  │   ├─ api.js         ←   the helper that calls the back end
│  │   └─ util.js        ←   safe helpers (build HTML, format prices, show messages)
│  └─ assets/            ← uploaded + generated images live here (not in git)
│
├─ data/                 ← the SQLite database file lives here (not in git)
├─ README.md             ← how to install and run
├─ SECURITY.md           ← the full list of security protections
└─ GUIDE.md              ← this file
```

---

## 8. How a request travels through the back end (the "layers")

We keep the back end in **layers**, each with one job, so the code stays tidy and safe. A
request passes through them in order:

```
Browser
  │  POST /api/shop/silk-and-story-ab12/tryon   {garmentId, modelId}
  ▼
[middleware]   security headers → who is this? → anonymous visitor id → rate limit
  ▼
[route]        shop.ts: "this is a try-on request"
  ▼
[validate]     validate.ts: is garmentId a real-looking id? is the shop real?
  ▼
[service]      tryon.ts: cache? caps? reserve? call fashn.ts? save?
  ▼
[repository]   cache.ts / sessions.ts: the actual database reads and writes
  ▼
[database]     SQLite (data/onme.db)
```

Why bother with layers? Two reasons a beginner will appreciate:
- **Safety by funnelling.** *All* database access goes through the repository layer, and it
  only ever uses "parameterised queries" (a technique that makes a whole class of hacking —
  SQL injection — impossible). Because there's exactly one door to the database, we can be
  sure it's locked.
- **Each file is small and understandable.** A route says *what* to do; a service says *how*;
  a repository says *where the data lives*. You can read any one of them without holding the
  whole app in your head.

---

## 9. A few security ideas, explained simply

You don't need to be a security expert, but here's the intuition behind the main protections
(the full list is in `SECURITY.md`):

- **Passwords are never stored.** We store a scrambled fingerprint (a "hash") that can check a
  password but can't be reversed back into it.
- **The AI key stays on the server.** It's a paid secret. If it were ever sent to the browser,
  anyone could steal it and spend your money. Only the back end ever touches it.
- **"Are you allowed to do this?" is always checked on the server.** A seller can only ever
  see or change *their own* items, because every database query is filtered by their account
  id. You can't peek at someone else's shop by guessing an id.
- **Uploads are re-processed, not trusted.** Every uploaded image is decoded and re-saved by
  `sharp`. If a file isn't really an image (a disguised virus, say), it's rejected. This also
  strips hidden data like GPS location from photos.
- **CSRF + login cookies.** When you log in you get a cookie that proves it's you. To stop a
  malicious website from silently using that cookie, sensitive actions also require a secret
  token that only our own pages know. (This is the "CSRF token" in the code.)
- **Rate limiting.** Each address can only make so many requests per minute, which blunts
  brute-force password guessing and abuse.

---

## 10. Common things you might want to change

- **Change a cost cap:** edit `SESSION_GENERATION_CAP` or `DEFAULT_MONTHLY_GENERATION_CAP` in
  your `.env` (copy `env.example` first).
- **Turn on the real AI:** put `FASHN_API_KEY=...` in `.env` and set `FASHN_MOCK=false`.
- **Change the look:** colours, fonts and spacing all live in `public/shared/tokens.css`.
  Change them there and every page updates.
- **Add a real background remover:** the current garment cleanup is light (it trims plain
  borders). To plug in a proper AI background remover, replace the body of `prepareGarment`
  in `src/services/bgremove.ts` — nothing else needs to change.
- **Change what a page shows:** the seller dashboard is `public/seller/app.js`; the shopper
  page is `public/shop/app.js`. They talk to the back end through the helper in
  `public/shared/api.js`.
- **Reset the demo data:** stop the server, delete the `data/` and `public/assets/` folders, and
  run `npm run setup` again.

---

## 11. Glossary

- **Front end / back end:** the part running in the browser vs. the part running on the server.
- **API:** the set of messages the front end and back end use to talk (requests and answers).
- **Endpoint / route:** one specific API address, e.g. `POST /api/shop/:slug/tryon`.
- **Request / response:** a message asking for something, and the answer that comes back.
- **HTTP methods:** `GET` = fetch data, `POST` = create/do something, `PATCH` = update,
  `DELETE` = remove.
- **Middleware:** code that runs on every request before the main handler (security, login
  check, etc.).
- **Service:** a file holding the real logic/decisions for a feature.
- **Repository:** the only code allowed to read/write the database for one kind of data.
- **Database / SQLite / table:** where data is stored permanently; SQLite keeps it all in one
  file; a "table" is like one spreadsheet (sellers, garments, …).
- **Cache:** a saved copy of a result so we don't have to compute it again.
- **Session:** the server's memory that "this browser is logged in as this seller."
- **Cookie:** a small piece of data the browser stores and sends back, used to remember your
  session.
- **CSRF:** an attack where another site abuses your login cookie; we block it with a secret
  token.
- **Hash:** a one-way scramble; used for passwords and for the cache "fingerprint."
- **Slug:** the readable name in a link, e.g. `silk-and-story-ab12`.
- **Environment variable / `.env`:** settings and secrets kept outside the code.
- **Mock mode:** running with a fake AI so you can test without cost.
- **FASHN:** the outside AI service we rent to actually create the try-on images.

---

*Want the technical, security-focused version? See `SECURITY.md`. Want to just run it? See
`README.md`.*
