# Critique — the ten landing variants (rounds 1–2)

_30 October 2026 · command: **critique** · target: `public/variants/01…10` (reviewed from screenshots at 390px and 1440px)._

## 1. Authored for OnMe, or generic?

**Generic.** Cover the wordmark and every one of the ten pages could sell any SaaS app. Each one is the
same page in a different costume:

- **Structure:** split hero, 3-step "how it works", studio split, four icon cards, two price cards,
  FAQ accordion, CTA band, in the same order and at the same proportions.
- **Copy:** the same lines everywhere.
- **Imagery:** the same two phone screenshots.

What changed between versions was the surface: font, palette and ornament.

That sameness *is* the "AI sloppy" signal. A real studio's ten directions would differ in **idea**:
what the page is, what it shows first, how it moves. They wouldn't just differ in what it's wearing.

The root cause is my process, not taste:

- **Styles came from a mood-board table**, not from the product or its audience.
- **Agents copied one content deck** into ten skins, each with the same template in its head.
- **Success was judged by audits** (contrast, overflow, orphans). Passing them proves a page isn't
  broken. It doesn't prove the page is good.
- **The "Apple" round polished the costume.** It never questioned the concept.

## 2. Heuristics (Nielsen, 0–4, the set as a whole)

| # | Heuristic | Score | Why |
|---|---|---|---|
| 1 | Visibility of system status | 2 | The product is shown as a static screen. Shoppers never see the flat → worn → message change happen. |
| 2 | Match with the real world | 1 | It speaks SaaS ("Everything you need, nothing you don't", "Good to know") rather than a boutique owner's language: DMs, drops, COD, "price?", size chart. |
| 3 | User control and freedom | 3 | Plain links, nothing traps you. |
| 4 | Consistency and standards | 3 | Each page is internally consistent. Consistency was never the problem. |
| 5 | Error prevention | 2 | Nothing risky on the page. But "Start free" and "Sign in" sit side by side at equal weight, which invites mis-taps. |
| 6 | Recognition rather than recall | 2 | Terms like "try-on look", "reused look" and "new looks a month" appear on the pricing cards without ever being shown. |
| 7 | Flexibility and efficiency | n/a | Marketing page. |
| 8 | Aesthetic and minimalist design | 1 | Decoration stands in for meaning: blobs, tape, sunbursts, glass, torn paper, dotted grids. |
| 9 | Help recognising errors | 2 | No form on the page, so nothing to recover from. The sign-up flow lives elsewhere. |
| 10 | Help and documentation | n/a | The FAQ covers the basics. |

## 3. Overall impression

Competent, accessible and forgettable. The pages pass every measurable check, and none of them
makes a boutique owner feel "this was made for my shop".

## 4. Strengths worth keeping

- **The core line holds up.** "Let shoppers see it on before they DM" is true, specific and in the
  audience's language.
- **The facts are honest:** clear prices, real limits, a privacy promise, no invented customers.
- **The technical base is solid.** Local fonts, a strict CSP, no JavaScript dependency, and
  accessible markup.

## 5. Priority issues

| Pri | Issue | Why it matters | Fix | Command |
|---|---|---|---|---|
| **P0** | All ten share one template structure. | Identical structure is what makes them read as machine-made. A different skin is not a different direction. | Each direction gets its structure from its concept: a chat thread, a profile grid, a before/after spread, a lookbook, a ledger. No shared section order. | shape, layout |
| **P0** | The page never proves the mechanism. | The one thing only OnMe can show is the **same garment going flat → worn → "I'd like size M" landing in the seller's chat**. Every hero shows a static screenshot instead. | Make the change the hero, in working form: a toggle, a slider or a sequence the visitor triggers. Put "claim your shop link" in working form too. | bolder, shape |
| **P1** | The imagery poisons every palette. | Clip-art mannequins and screenshots of the old pink UI clash with all ten colour schemes and say "demo". No layout survives that. | Real garment photography, flat and worn, from you; or, if none exists, a designed demonstration that is honestly labelled. Show crops (the worn image, the chat bubble), not whole app screens. | asset from you, then colorize |
| **P1** | Banned patterns throughout. | Every one of these is an "AI template" tell. | Cut them (details below). | distill, quieter |
| **P2** | The copy is in a generic SaaS voice. | "Why sellers use it", "Good to know" and "Everything you need" could be on any product. | Re-voice the headlines and section copy in the seller's language. Prices, limits and the privacy wording stay exactly as they are. | clarify (needs your approval) |
| **P2** | The styles come from a designer's world, not the audience's. | Swiss grids and 70s sunbursts mean nothing to a Jaipur kurta boutique on Instagram. | Start each direction from things the audience knows by heart: Instagram, WhatsApp, lookbooks, price tags, the trial room, the order book. | shape |

The banned patterns in the P1 row appear here:

| Pattern | Where |
|---|---|
| Eyebrow labels over headings | All ten |
| 01/02/03 numerals | 01, 02, 03, 05, 08 |
| Icon + heading + text card grids | Benefits section in all ten |
| Gradient text | 07, 03 |
| Decorative glass | 07, 03 |
| Hard offset shadows | 02, 09 |
| Monospace as a "tech" costume | 07 |
| Fake torn and cut-out shapes | 08, 10 |
| Sticker rotation | 02, 05, 08 |

## 6. Red flags by persona

- **Distracted mobile user** (a seller packing an order, glancing at their phone):
  - The first screen is about 70% text, and the product starts at about 650px.
  - Nothing tells them in one glance what will happen to *their* catalogue.
- **First-timer:**
  - "Try-on looks", "reused looks" and "trial" are never explained by showing.
  - They can't tell what a shopper actually sees until they open the demo.
- **Accessibility-dependent user:**
  - Contrast is fine.
  - The hero captions are `aria-hidden`, so a screen-reader user misses the "message lands in
    your chat" idea.
  - Decorative layers sit between headings and content in the reading order.

## 7. Cognitive load

The header offers 5 choices at the first decision point: How it works, Pricing, Live demo, Sign
in, Start free. Round 1 heroes then added 2 more CTAs at equal weight, making 7. The page should
lead to one action, claiming a shop link, with "see a live shop" as the only alternative.

## 8. Minor notes and questions

- **Two phones are one too many.** The second one always ends up as clutter.
- **The ₹ glyph** falls back to latin-ext in several fonts, so check its weight matches the digits.
- **The shop link has a random suffix** (`silk-and-story-ab12`). Any "claim your link" preview must
  show that honestly.
- **Is any real garment photography available?** This one answer changes the work more than any
  other.

**What should we improve next?** Re-shape all ten from first principles, in the design docs in
this folder, before any code.
