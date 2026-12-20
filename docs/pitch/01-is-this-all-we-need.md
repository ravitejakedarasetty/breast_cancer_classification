# Is this all we need?

_31 October 2026. A zoom-out on OnMe as a business, not just a product._

## Short answer

**No. What we have is a strong product core. A fundable company needs three more things: proof,
working economics, and a way to reach sellers.**

Investors at this stage don't fund software that works. They fund evidence that a specific group
of people wants it badly, will pay, and can be reached cheaply. Today we have the software and no
evidence.

## What's genuinely strong

- **The mechanism is clear and demonstrable.** Flat photo → worn preview → a ready-written order in
  the seller's WhatsApp. It's one sentence and one gesture.
- **It fits how boutiques already sell.** No website, no checkout, no app for shoppers. The order
  arrives in the chat the seller already lives in.
- **Cost control is designed in.** Each look is made once and reused for every shopper, and there
  are five spending caps. This is rare in early AI products.
- **Privacy is designed in.** Explicit consent, shopper photos never stored, results deleted within
  the hour. That matters under India's Digital Personal Data Protection Act.
- **It's production-grade, not a prototype:**
  - two security reviews
  - 104 automated tests, 7 UI tests and a 27-step real-browser journey check
  - backups, an admin tool and a hosting blueprint

## The gaps, in order of importance

### 1. No evidence yet (the big one)

There are zero real sellers, zero real shoppers and no real garment photos. Every number an
investor will ask about is unknown today:
- Do shoppers use try-on?
- Does it turn into "buy" taps?
- Does it cut "how will it look?" DMs?
- Do returns fall?
- Will a boutique pay ₹999 a month after the free trial?

**What closes it:** a 4–6 week pilot with 15–20 real boutiques, using their own photos. Measure:
- try-ons per visit
- buy taps per try-on
- DMs per order (seller-reported, before vs after)
- returns over 60 days
- trial → paid conversion

### 2. The plans lose money at full use

Costs, from FASHN's pricing page:
- **On demand:** one `tryon-v1.6` image is 1 credit at **US$0.075**, about **₹6.4** at ~₹85/US$.
- **Top commitment tier:** US$0.0488, about ₹4.1.

Plan allowances against those costs:

| Plan | Price | Allowance | AI cost if fully used | Break-even new looks |
|---|---|---|---|---|
| Starter | ₹999 | 1,000 new looks | ≈ ₹6,400 | ≈ 157 |
| Growth | ₹2,499 | 3,000 new looks | ≈ ₹19,100 | ≈ 392 |

The model works because **a look is made once per piece and model, then reused free**. Cost
follows new stock, not traffic. A shop adding about 50 pieces a month on 2 models makes about 100
new looks, costing about ₹640 against ₹999. That's an AI-only gross margin of about 36%, and
about 58% at the volume tier.

**The risk is own-photo try-ons.** These are always new and paid, because shopper photos are never
kept.

**What closes it:**
- Cut the allowances to a level that's profitable (Starter about 150 new looks, Growth about 400),
  keeping reused looks unlimited.
- Or meter own-photo try-ons separately.
- Then confirm with pilot data.

**Done (2 Nov 2026):** both. The plans in `src/plans.ts` are now:

| Plan | Price | New looks | Of which own photos | AI cost at full use (on demand / volume) |
|---|---|---|---|---|
| Trial | ₹0 | 25 | 10 | ≈ ₹160 / ₹105 |
| Starter | ₹999 | 150 | 50 | ≈ ₹956 / ₹622 |
| Growth | ₹2,499 | 400 | 150 | ≈ ₹2,550 / ₹1,659 |

Growth at full use is about 2% over its price at on-demand rates. It's profitable at volume
pricing, and few shops will use every look. Lower it to 390 if you want it strictly break-even.
Own-photo looks come out of the same pool but stop at their own ceiling, so shoppers' photos can
never use up the looks a shop needs for new stock. Still to do: confirm with pilot data.

### 3. No distribution plan

The product spreads only if sellers find it. Cheap channels that fit this audience:
- **The product itself:** every shop link is seen by that seller's followers. A quiet "Try-on by
  OnMe" on the shop page reaches other boutique owners who shop at boutiques.
- **Concentrated hubs:** boutique ecosystems in Jaipur, Surat, Kolkata and Lucknow. Wholesalers and
  fabric suppliers serve hundreds of small labels each.
- **Instagram:** before/after reels made from sellers' own pieces. The product is the content.

**What closes it:** test two channels in the pilot and measure cost per activated seller.

### 4. Product gaps that block charging

- **No online payments:** Razorpay subscriptions are needed. Upgrades are manual today.
- **No privacy policy, terms or grievance contact:** these are legally required before real shopper
  photos are processed.
- **No password reset by email, and no email verification.**
- **Indian ethnic wear coverage:** FASHN's categories are tops, bottoms and one-pieces. Sarees,
  dupattas and lehengas must be tested. This could be a quality ceiling or a reason to work with
  FASHN on it.

### 5. Defensibility

On its own the AI is rented: competitors can call the same API. The moat has to come from:
- **Distribution:** being the default link in bios.
- **Workflow:** the catalogue, models and stats that live in OnMe.
- **Cost:** the reuse cache makes us cheaper per shopper than naive try-on.
- **Data:** which pieces get tried on and bought.
- **Provider independence:** the AI sits behind one interface, so we can switch providers or blend
  them.

## What it takes before a pitch is credible (90 days)

| Weeks | Do | Evidence it produces |
|---|---|---|
| 1–2 | Re-set allowances. Add privacy policy, terms and Razorpay. Add saree and dupatta tests with FASHN. | A plan that's profitable on paper; legal readiness |
| 2–8 | Pilot with 15–20 boutiques on real photos (free) | Try-on rate, buy-tap rate, DMs per order, early returns |
| 6–10 | Switch the pilot to paid (₹999 Starter) | Trial → paid conversion, real willingness to pay |
| 8–12 | Two acquisition experiments (seller-to-seller links, a hub partner) | Cost per activated seller |

At the end of that, the deck's "traction" slide stops being a placeholder. That single slide
decides most early rounds.

## Sources

- **FASHN API pricing:** 1 credit per `tryon-v1.6` output; US$0.075 per credit on demand, falling
  to $0.0488 at Tier III. FASHN help centre, "API pricing", checked 31 Oct 2026.
- **Exchange rate:** ~₹85/US$ is a planning assumption. Check the current rate.
