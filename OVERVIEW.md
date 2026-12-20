# OnMe: the big picture

_What OnMe is, who it's for, why it exists and where it's heading. For how to run and change
the code, see [README.md](README.md)._

---

## In one sentence

OnMe lets a small clothing boutique put **one link** in its Instagram bio. Its shoppers can
**see any piece worn before they ask**, and the order arrives in the seller's WhatsApp or DMs
already written.

## The problem

Thousands of Indian boutiques sell kurtas, co-ords, sarees and Indo-western wear entirely through
Instagram and WhatsApp. They're usually one to five people. They shoot on a phone, take cash on
delivery and run drops around festivals and the wedding season.

Their selling day is a stream of the same messages:
- "How will it look on me?"
- "Price?"
- "Size chart?"
- "Is M available?"

A flat product photo can't answer the first question, so shoppers hesitate. Sellers spend
evenings in DMs. Some orders come back because "it looked different".

Big fashion sites solve this with model shoots and virtual try-on. A boutique can't afford
either, and has no website to put them on.

## What OnMe does

Three moments, one piece of clothing:

1. **Flat:** the seller uploads the product photo they already have. No photoshoot.
2. **Worn:** the shopper taps the piece and sees it worn, on the boutique's model or on their
   own photo. It's made by a specialist fashion AI (FASHN) and always labelled "AI preview".
3. **Message:** the shopper picks a size and taps "Message to buy". The seller's WhatsApp or
   Instagram DM opens with the piece, size and price already written, for example:
   _"Hi Silk & Story! I'd like to buy "Rose Anarkali Kurta" in size M (₹1,899). Is it available?"_

The seller then takes payment and arranges delivery in the chat, exactly as they do today.
**OnMe doesn't replace how boutiques sell. It removes the back-and-forth before the sale.**

## Who it serves

| Person | What they need | What OnMe gives them |
|---|---|---|
| **The seller** (boutique owner) | Fewer repetitive DMs, more confident buyers, no new tools to learn | A studio to add pieces in bulk and set up models. One link, a bio line and a QR code to share. Stats on which pieces get tried on and tapped to buy. |
| **The shopper** (the boutique's customer) | To know how it will look, without signing up or installing anything | A page that opens inside Instagram or WhatsApp: tap, see it worn, pick a size, message the shop |

## Why this approach

- **It lives where the selling already happens.** The link goes in the bio, stories and
  WhatsApp. There's no app to download and no account for shoppers.
- **The order comes back to the seller's chat.** OnMe never takes over payment or delivery.
  That keeps trust with sellers who know their customers personally.
- **Each look is made once.** The first time a piece is tried on a model, the AI image is made
  and paid for. Every shopper after that sees the saved image for free. This is what makes the
  pricing work for small shops.
- **Spending is capped at every level:** per visit, per address per day, per shop per hour
  (own photos), per seller per month, and a platform-wide daily circuit breaker. A viral post
  can't produce a surprise bill.
- **Privacy is built in, not bolted on.** Shoppers must give explicit consent before uploading
  a photo. Their photo is never stored, and their result is deleted within the hour.
- **Honesty about AI.** Every preview is labelled "AI preview". Colour and fit can vary slightly
  from the real garment.

## How it makes money

Monthly subscriptions for sellers (prices exclude GST; cancel any time):

| Plan | Price | Includes |
|---|---|---|
| **Free trial** | ₹0 | 25 try-on looks to test with real shoppers |
| **Starter** | ₹999 / month | 150 new try-on looks a month (up to 50 on shoppers’ own photos), unlimited reused looks, up to 500 pieces and 12 models, shop link, QR code and stats |
| **Growth** | ₹2,499 / month | 400 new looks a month (up to 150 on shoppers’ own photos), everything in Starter, priority support on WhatsApp |

The main running cost is the AI, paid per new image. Reused looks cost nothing, which is why
the caps count only new ones. Plans are changed by the operator for now
(`npm run admin -- set-plan`); online payments aren't built yet.

## Where things stand (30 October 2026)

**Built and working locally:**
- **The product:** the shopper page, the seller studio and the AI integration. Mock mode is the
  default, so nothing costs money until a key is added.
- **Controls:** every cost cap, the privacy controls and security hardening (two independent
  reviews, all findings fixed).
- **Operations:** daily backups, the admin tool and a production blueprint for Render.
- **Tests:** 104 API and module tests, 7 UI tests, and a 27-step real-browser integration check of the whole
  journey.
- **The new home page:** "The Showroom", chosen from nine directions after a design process
  documented in `docs/design/v4/`.

**Not yet:**
- **The home page uses demo artwork.** The garments are code-drawn and labelled "Demo", because
  no real photos exist yet.
- **Live AI:** never run against the real FASHN service. That needs a key; `npm run fashn:smoke`
  proves it in one call.
- **Missing features:** online payments, email verification and password reset by email,
  several photos per piece, and privacy and terms pages.

## Design journey (why the site looks the way it does)

Three full designs were rejected, and so were ten skinned variants. They were well built, but
they looked like generic templates: "AI slop".

The fix was to start from first principles: what's unique about OnMe (flat → worn → message)
and what boutique owners know by heart (chats, Instagram profiles, swing tags, trial rooms,
order books). Each of nine new directions was designed in a written doc, reviewed as a set,
then built.

The owner chose **08 The Showroom**: one calm stage where the same kurta becomes worn and then
becomes a message, with the facts following quietly. The full critique, docs and review are in
`docs/design/v4/`.

## What success looks like

- **For a seller:** "Shoppers send me sizes, not questions." Fewer "how will it look?" messages
  and more ready-to-confirm orders.
- **For a shopper:** they decide faster and return less, because they saw it worn first.
- **For the business:** sellers stay past the trial because the reused-look model keeps their
  bill predictable.

The studio already measures this: visits, try-ons, reused looks and "buy" taps per piece.

## Next steps, in order

1. **Real garment photography:** four to six pieces, each shot flat and worn, on the same
   framing. Use them on the home page and as the showcase shop.
2. **Done 31 Oct:** shop and studio re-skinned to the light Showroom look (behaviour unchanged).
3. **Live AI check:** add the FASHN key and run `npm run fashn:smoke`.
4. **Go live on Render:** set `PUBLIC_BASE_URL`, `DEMO_SHOP_SLUG` and `TRUST_PROXY_HOPS`, run
   `npm run check:integrations`, and follow `docs/path-to-production.html`.
5. **Fill the gaps before charging at scale:** privacy policy and terms, online payments
   (Razorpay) and password reset by email.

## Open questions for the owner

- Which boutique will be the first real showcase shop behind "See a live shop"?
- When payments arrive, should upgrades stay manual for a while, or be self-serve from day one?

## Where to read more

| Document | For |
|---|---|
| [README.md](README.md) | Engineers: setup, integrations, configuration, layout |
| [GUIDE.md](GUIDE.md) | A plain-English tour of how every part works |
| [SECURITY.md](SECURITY.md) | Security and privacy controls |
| [HANDOFF.md](HANDOFF.md) | Current state and the next task, for whoever picks this up |
| `docs/path-to-production.html` | Step-by-step launch plan |
| `docs/design/v4/` | The design critique, the ten direction docs and their review |
