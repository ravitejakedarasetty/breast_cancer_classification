# 06 · The Fitting

**Idea:** OnMe is a fitting before the purchase. The page is built around the decision every
shopper actually makes, **which size**, and shows how that choice becomes the order.

> **Revised after review (`11-doc-review.md`):** these points replace any conflicting detail below.
>
> - **Order:** fitting (hero) → **size chart (pricing)**, moved up straight after the fitting → measured-in-minutes tape (setup) → cutting table (studio) → fit for your shop → alterations (questions) → fitting ticket.
> - **Palette:** unchanged (chalk white, chalk blue, tape yellow).
> - **Headline (for approval):** "Pick a size. See it on. Send the order." Fallback: the current line.
> - **Closing:** a "Ready to wear" fitting ticket: "Your shop, fitted in 10 minutes."
> - **Support:** the `:has()` message update gets a small JavaScript fallback for older in-app WebViews.

## Why it fits

"Size chart?" is the most common DM a boutique gets, after "price?". Tailors' counters, size
charts and measuring tape are universal in Indian clothing retail. This direction leads with the
shopper's real decision and the seller's real time-sink.

## Proof (flat → worn → message)

The hero is a fitting panel:
- **Left:** the flat photo with a small "Product photo" label, and the worn preview, large,
  labelled "AI preview".
- **Right:** a size picker (S M L XL), with a short size-chart table under it, and the message
  preview.

Choosing a size updates the message: "Hi! I'd like the Rose Anarkali Kurta, size **L**, ₹1,899."
This is the real shopper action in working form.

**Working interaction:** the size picker is a radio group, which is accessible natively. The
message line updates through CSS `:has()` with no JavaScript. With JavaScript it can also update
the WhatsApp link preview text.

## Structure

1. **Fitting (hero):** the headline above, the fitting panel, then the action.
2. **Measured in minutes (setup):** the measuring tape *is* the timeline. The 10-minute setup is
   marked along a horizontal tape (0, 3, 7, 10 min): "add pieces", "pick who wears them", "share".
   The tape is a real scale, not decoration.
3. **The cutting table (studio):** the studio crop, laid on the page grid with the four studio
   notes as pinned labels aligned to it.
4. **Fit for your shop (benefits):** four statements, each beside a measured value that is true
   and taken from the product itself, never a made-up stat:
   - Previews: "made once, reused free"
   - Photos: "kept 0 minutes, results 60 minutes"
   - Costs: "a fixed monthly cap"
   - Stats: "per piece"
5. **Size chart (pricing):** an honest **table**. Its rows are new looks a month, reused looks,
   pieces, models, support and price. Its columns are Starter and Growth. It's the format sellers
   use every day.
6. **Alterations (FAQ):** the five questions, all open, set as a two-column definition list.
7. **Final action:** "Your catalogue, worn. Live in 10 minutes." with the claim-your-link form.

## Signature move

**The measuring tape.** It's a fine tape rule (cm ticks) used as the setup timeline. On wide
screens it's also a scroll-progress line at the top of the viewport, a CSS scroll-driven animation
with no fallback needed (it's simply absent).

## Type

- **Archivo** for headlines and figures: 600–800.
- **Inter Tight** for body: 17px.
- Tabular, lining figures everywhere numbers appear: sizes, prices, tape marks.

## Colour roles (OKLCH)

| Role | Value | Use |
|---|---|---|
| Chalk paper | `oklch(0.975 0.006 95)` | Page |
| Chalk ink | `oklch(0.36 0.1 255)` | Tailor's-chalk blue for headings and actions (white text on it) |
| Ink | `oklch(0.2 0.01 255)` | Body |
| Tape | `oklch(0.87 0.14 95)` | Tape yellow: the tape rule and selected-size background, with ink text |
| Rule | `oklch(0.86 0.01 255)` | Table lines |

## Imagery

- One garment, flat plus worn, for the hero.
- The studio crop.
- Fallback: the demo kurta works acceptably here because the size interaction carries the proof.

## Motion (one moment)

Choosing a size: the tape-yellow selection slides to the chosen chip (160ms) and the size in the
message changes with a 120ms cross-fade. Reduced motion uses instant changes.

## Mobile structure

- **First screen:** headline, the worn image (cropped to 4:5) and the size chips.
- The message preview sits directly under the chips, so the cause and effect are visible
  together.
- The size-chart table scrolls horizontally inside its own container if needed. Its first column
  sticks.

## States

| Element | States |
|---|---|
| Size chips | Default, hover, focus, checked |
| Message line | One state per size |
| Table | Hover row |
| Reduced motion | Instant changes |

## Would feel wrong

- Fake measurements for the model.
- Tape textures.
- Retro tailoring clip-art (scissors, pins).

## Risks

- **Dry:** this can feel clinical. Answer: warm chalk paper, the worn image large, and tight,
  human copy.
- **Overlap with 05 (paper ephemera):** keep it *interaction-led* (sizes) rather than object-led.
