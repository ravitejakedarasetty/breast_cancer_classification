# Foundation — what every direction starts from

_30 October 2026. Read this before any of the ten direction docs. It holds the shared truths. The
directions differ only in how they express them._

## Mode

**Persuade** (landing page). The opening has three jobs:
1. Make the offer clear and desirable.
2. Put the real action in working form.
3. Prove something only this product can.

## The product in one sentence

A boutique owner puts one link in their Instagram bio. A shopper taps a kurta, sees it **worn**
(on the boutique's model or on their own photo), picks a size, and a ready-written message
("Hi! I'd like the Rose Anarkali Kurta, size M, ₹1,899") opens in the seller's WhatsApp or DM.

## The unique mechanism (the proof)

**Flat → Worn → Message.** Three states of the same garment:

| State | What it is | Who it's for |
|---|---|---|
| **Flat** | The product photo the seller already has | Seller: "I don't need a photoshoot" |
| **Worn** | The AI preview, labelled "AI preview" | Shopper: "now I can picture it" |
| **Message** | Piece, size and price pre-written into the seller's chat | Seller: "the order comes to me, the way I already sell" |

Every direction must show **all three, connected, near the top**, and let the visitor trigger at
least one change themselves (toggle, slider, tap or scroll). A static screenshot is not proof.

## Who must act

- **Primary:** owner-operators of Indian Instagram/WhatsApp clothing boutiques: ethnicwear,
  kurtas, co-ords, sarees, Indo-western. One to five people, selling through DMs. They do the
  photos on a phone, take COD and run drops around festivals and the wedding season.
- **Their pain, in their words:**
  - "How will it look on me?"
  - "Price?"
  - "Size chart?"
  - Thirty DMs for one sale.
  - Returns because "it looked different".
- **Action:** create a free shop link (`/seller#signup`).
- **Secondary action:** see a live shop (`/s/silk-and-story-demo`).
- Every other link is support.

## Their world (references the audience knows by heart)

1. An Instagram profile: bio, link-in-bio, story highlights, the 3-column grid.
2. A WhatsApp chat: bubbles, a catalogue card, "typing…", blue ticks, voice notes.
3. A garment swing tag: brand, size, MRP, barcode, a handwritten alteration.
4. The trial room: curtain, mirror, the hook, "how does it look?".
5. A festive lookbook or campaign: wedding season, Diwali drop, a model in natural light.
6. The order notebook, khata or bill book: rows of names, sizes, "paid", "COD", ticks.
7. A tailor's counter: measuring tape, size chart, chalk.
8. A bazaar signboard and rate card: big painted letters, a price list.

## The rut to avoid (what this category always ships)

A split hero with a phone mock-up, then three numbered steps, then four icon cards, then two price
cards, then an FAQ accordion, then a CTA band. **No direction may use this order or these
containers as its skeleton.** Each picks its structure from its concept.

## Facts that cannot change (verbatim, wherever they appear)

**Pricing:**
- Starter ₹999/month: 1,000 new try-on looks a month, unlimited reused looks, up to 500 pieces and
  12 models, shop link, QR code and stats.
- Growth ₹2,499/month: 3,000 new looks a month, everything in Starter, priority support on
  WhatsApp.
- Every new shop gets 25 free try-on looks. Prices exclude GST. Cancel any time.

**Privacy:** shopper photos need clear consent, are never stored, and results are deleted within
the hour (60 minutes).

**AI honesty:** every preview is labelled "AI preview". Colour and fit may vary slightly.

**FAQ answers:** the five answers keep their meaning exactly. The questions may be re-voiced.

**Never:** invented testimonials, customer logos, "trusted by", metrics or press.

## Copy that may be re-voiced (needs the owner's OK)

Headlines, section intros and button labels may be rewritten in each direction's voice, using the
seller's language. The hero line "Let shoppers see it on before they DM." stays available to
every direction as the default.

## Imagery: what exists and what's honest

| Asset | State | Use |
|---|---|---|
| Real garment photos (flat + worn) | **Not available yet.** Needs the owner. | The single biggest lever. 4–6 garments, each shot flat or on a hanger plus worn by a model, natural light, ideally portrait 4:5. |
| Demo garments and mannequin (`public/assets`) | Code-drawn clip-art | Usable only as clearly labelled "Demo" content, cropped small. Never as the hero image. |
| App screenshots (`variants/shared/img`) | Retina, but in the old pink v3 UI | Crop to *parts* (the worn image, the size chips, the message) and re-colour the UI after a direction is chosen. Not whole phones. |
| Designed demonstration | Can be built | A garment drawn as flat vector art, the "worn" state as a silhouette. Honest about being illustration. |

## Fonts available locally (no downloads)

The local fonts are:
- Inter Tight, Inter, Archivo, Space Grotesk, Bricolage Grotesque, DM Sans, Sora
- Anton, Yeseva One
- Cormorant Garamond, Fraunces, Lora, Jost
- Mukta (Latin only)
- Caveat

Devanagari would need the Mukta Devanagari subset, which the owner must supply. Font files are
already self-hosted under the app's strict CSP.

## Quality floor (every direction)

- **Contrast:** at least 4.5:1 for body text, 3:1 for large text, icons and focus rings. Never grey
  text on colour; tint it from the surface colour.
- **Type:**
  - Body text 16px or larger, with a 60–75ch measure.
  - Display type at most ~6rem, with tracking no tighter than −0.04em.
  - Headings use `balance` wrapping and paragraphs use `pretty`.
  - Tabular figures for prices.
- **Spacing:** a 4-unit scale. Tight inside groups, generous between them, more space above a
  heading than below it.
- **Motion:** one authored moment per page, ease-out, with content visible by default and a
  reduced-motion path.
- **States:** hover, focus, active and visited, plus the states of any interactive demo (default,
  changed, reduced motion, no-JS).
- **Browser surfaces themed:** selection, caret, focus rings, underline offset, scrollbars.
- **Mobile is a structure, not a squeeze.** On 390×844 the first screen shows the offer, the
  proof and the action.
- **Banned:**
  - Eyebrow labels, 01/02/03 section numbers, icon-card grids, nested cards.
  - Gradient text, decorative glass, hard offset shadows, monospace as a costume, fake
    cut-outs, emoji icons.
  - System fonts as the display voice, and two-phone hero collages.
- **Self-check:** with the name covered, does it read as a real fashion-commerce tool, made for
  Indian boutiques, cleaner than the category's best and unmistakably *this* direction?

## Technical constraints

- Served by the app under the existing CSP: no inline style or script, no external resources.
- Any JavaScript lives in an external file, enhances only, and the page works without it.
- One folder per direction under `public/variants/NN-name/`, plus the shared picker.
- A working "claim your link" form needs a one-line change to `public/seller/app.js` so it reads a
  `?shop=` value into the sign-up form's shop-name field. That's out of the variants' scope, so it
  needs the owner's OK. Without it, the form simply links to `/seller#signup`.
- The link preview must show the real format, `onme…/s/your-shop-name-xxxx`, because the app adds
  a random 4-character suffix.
