# Step 1: Website blueprint

_9 Nov 2026. Steps 1–7 of the website kit live in this folder (`docs/website-kit/`). The live home
page (`public/index.html`, "The Showroom") is not changed by this kit._

## 1. The business

**OnMe** gives Indian clothing boutiques that sell on Instagram and WhatsApp one link for their bio.
A shopper taps a piece, sees it **worn** (an AI preview on the shop's model or on their own photo),
picks a size, and a ready-written order opens in the seller's chat.

The mechanism is the whole pitch: **flat photo → worn → message.**

- **Price:** free to start (25 try-on looks), then Starter ₹999 a month or Growth ₹2,499 a month,
  excluding GST.
- **Status:**
  - The product is built and works end to end (a live demo shop is at `/demo`).
  - There are no paying customers yet, so the site must not imply any.

## 2. The ideal visitor

A boutique owner, often a one- to three-person business making kurtas, co-ords, dresses or ethnic
wear. They sell through an Instagram profile and a WhatsApp number, and their customers are mostly
women aged 22–45 across Indian cities.

- **Where they meet the site:** on a phone, inside Instagram's in-app browser, often late at night
  after answering DMs.
- **What their day looks like:** dozens of "how will this look on me?", "size?" and "price?"
  messages. Flat or mannequin photos, because a model shoot for every drop costs too much.
- **What they fear most:** that an AI image will **misrepresent their piece**, leading to returns
  and a damaged reputation. Behind that: hidden costs, and technology that's fiddly to set up.
- **What wins them:**
  - seeing their *own kind* of piece shown worn, honestly labelled
  - orders arriving in the chat they already use
  - a free start with no card

## 3. The one action

**Create a free shop link.** The visitor types their shop name and lands in sign-up with it
pre-filled. Everything on the site leads to this.

- **The repeating call to action:** **"Create your free shop link"**, always the same words and
  always the same filled button, in the hero, after the proof, after pricing and in the closing
  section.
- **The secondary action:** "See a live shop" (text link only, never a second button). It lets a
  sceptic check the product before signing up.

## 4. Three competitor sites, and what to take from each

These were read on 9 Nov 2026. You didn't name three, so I chose sites that bracket OnMe: the
bio-link habit, the Indian small-seller store and the try-on technology.

| Site | What it does well | What to avoid | Borrow |
|---|---|---|---|
| **Linktree** (linktr.ee) | Owns the bio-link idea. Navigation is short: features, pricing, templates, "for creators", "for business". | Its only proof is an unsourced scale claim ("tens of millions"). We can't, and shouldn't, copy that. | **Short navigation and a free-first offer.** The site only needs to sell one thing. |
| **Dukaan** (mydukaan.io) | A plain promise ("Launch Your Online Store"), a free start, and testimonials that each carry a concrete result. | **Clutter:** festive offers stacked above the fold, 6–8 call-to-action variants with different wording, and 14 sections. | **Proof tied to an outcome,** once real boutiques exist. Until then, leave that slot empty rather than fill it with fiction. |
| **FASHN** (fashn.ai) | Shows the product happening: a flat garment becoming a model image in one strip. A frank FAQ (accuracy, AI labelling, likeness, data use). "No credit card required" beside the button. | A logo wall we don't have, and four button wordings. | **The flat-to-worn strip as the hero idea, an honest FAQ, and "no card" next to the button.** |

The common lesson: **show the transformation, say one thing, and ask for one action in one wording.**

## 5. Sitemap

```
/                    Home            (sell: the one action)
/about               About           (trust: who's behind it and why)
/demo                Live shop       (proof: a real, working shop with demo pieces)
/seller              Studio          (sign up / sign in; the action lands here)
/privacy             Privacy policy  (exists, draft)
/terms               Terms           (exists, draft)
/blog                Guides          (later: Step 6 topics, one post at a time)
```

- **Pricing lives on the home page** (`/#pricing`), not on its own page. With two plans, a separate
  page adds a click and no clarity.
- **Navigation, sticky on every marketing page:** OnMe · How it works · Pricing · About · Sign in,
  then the filled button "Create your free shop link". On phones the button stays and the links
  collapse to "Sign in".

## 6. Section order and headlines

### Home (`/`)

| # | Section | Headline | Job |
|---|---|---|---|
| 1 | Hero | **Let shoppers see it on before they DM.** | Say what it is in one line; take the shop name |
| 2 | The mechanism | **Your photo. Worn. In their chat.** | Show flat → worn → message as three frames, using one real demo piece |
| 3 | Benefits | **Fewer "how will it look?" messages. More orders.** | Three benefits, ordered by the visitor's fears (looks honest, costs predictable, photos private) |
| 4 | Proof | **Don't take our word for it. Try the shop.** | The live demo, the exact order message, the privacy promises. There's a clearly marked slot for pilot boutiques, empty until they exist. |
| 5 | Pricing | **Start free. Upgrade when it's working.** | Free, Starter and Growth on one line each; "no card to start" |
| 6 | FAQ | **Before you start.** | Answer the five questions that stop a sign-up |
| 7 | Closing | **Your catalogue, worn.** | The one action, one last time |
| 8 | Footer | _(no headline)_ | AI-preview note, Privacy, Terms, About, Sign in |

### About (`/about`)

| # | Section | Headline |
|---|---|---|
| 1 | Opening | **Every boutique deserves a fitting room.** |
| 2 | Origin | **It started with a DM.** |
| 3 | Who we're for | **Built for shops that sell in the chat.** |
| 4 | Proof points | **What you can check today.** |
| 5 | Values | **What we won't compromise on.** |
| 6 | Invitation | **Bring your next drop.** |

### Live shop (`/demo`), studio (`/seller`), privacy and terms

These exist and keep their structure. The marketing pages link to them; they aren't redesigned here.

### Blog (`/blog`, later)

| Part | Content |
|---|---|
| Index | A list of guides (title, one line, date). No cards in a grid. |
| Post | Title, a one-line answer, the guide, and the one call to action at the end. |

## 7. Colour palette

This is the Showroom palette already in use. The kit adds nothing.

| Role | Colour | Use | Contrast |
|---|---|---|---|
| Ground | `#0e0f12` graphite | page background | |
| Stage | `#17181b` | the band behind the mechanism and proof | |
| Panel | `#ebe7e2` warm grey | the lit panel a garment sits on (matches the photo backdrop) | |
| Text | `#f2f2f2` | headings and body | 16.9 : 1 |
| Soft | `#ababab` | secondary text | 8.5 : 1 |
| Quiet | `#8e9094` | tertiary text, only at 15 px and up | 5.9 : 1 |
| Hairline | `#313336` | dividers | |
| Green | `#57bc8a` | links, focus ring, the "sent" tick in the chat | 8.4 : 1 |
| Button | `#f2f2f2` on graphite, ink `#0e0f12` | the one filled call to action | 16.9 : 1 |

One accent colour. No gradients, no glass. The garment photos carry the colour.

## 8. Font pairing

- **Inter Tight, 600 weight:** headings, tight tracking (−0.03em), balanced wrapping.
- **Inter, 400 weight (600 for emphasis):** body text, 17–18 px on phones, 1.6 line height.

The two share one skeleton, so the page reads as one voice: the display face is narrower, not
louder. Both are already self-hosted in the app, with Latin and Latin-extended subsets for ₹.

## 9. Rules the build must keep

- **Banned:** no eyebrow labels above headings, no 01/02/03 section numbers, no icon-card grids,
  no emoji, no gradient text, no hard offset shadows.
- **One motion per page:** a single, gentle reveal as sections enter, switched off for
  "reduce motion".
- **Honesty:**
  - no invented testimonials, customer counts or results
  - demo images labelled "Demo" and "AI preview"
  - the proof section uses only what a visitor can check themselves
- **Australian English;** phone first (390 px), then desktop (1440 px).
