# 10 · The Order Book

**Idea:** speak to the seller as a business owner. The page is their **order book**, where every
try-on that turns into a message arrives as a neat, pre-filled row.

> **Revised after review (`11-doc-review.md`):** these points replace any conflicting detail below.
>
> - **Order:** order book (hero) → before and after (DMs against one row) → **the bill (pricing)** → tally (stats) → setting up the book → margin notes (questions) → fresh page.
> - **Palette:** **carbon-copy pink** `oklch(0.94 0.035 10)`, the duplicate bill book sellers actually use, with ballpoint ink `oklch(0.27 0.06 262)` and margin red `oklch(0.52 0.17 25)` deepened for white-text contrast.
> - **Honesty:** the "Example orders, not real customers" label is set at body size above the rows.
> - **Headline (for approval):** "Orders that arrive written." Fallback: the current line.
> - **Closing:** a fresh page, "Start a new page. Your link is ready in 10 minutes."

## Why it fits

Boutique owners keep a notebook or bill book of orders: name, piece, size, price, paid or COD.
The real pain OnMe removes is the chaos *before* a row can be written: thirty DMs to find a
size. This direction sells the outcome, a clean order arriving ready to write down.

## Proof (flat → worn → message)

The hero is an order book page with ruled lines and a margin. A new row writes itself in:
- **Flat → worn:** a small thumbnail pair (flat, then worn), labelled "AI preview".
- **Message:** the row reads "Rose Anarkali Kurta · M · ₹1,899 · via WhatsApp · message ready".

The rows above it are clearly labelled **"Example orders, not real customers"**, using
first-name-free placeholders such as "Shopper 1".

**Working interaction:** an "Add an order" button plays the try-on: the thumbnail flips to worn,
the size fills in and the row ticks. The rows are plain HTML, so without JavaScript the finished
row is shown.

## Structure

1. **Order book (hero):** the headline, the action, and the book page beside it on desktop (under
   it on mobile).
2. **Before and after (benefits):** a left page and a right page of the book:
   - **Left:** a messy column of DM questions ("price?", "size chart?", "how will it look?").
   - **Right:** one clean order row.
3. **Setting up the book (setup):** the three setup lines written as the first three ruled lines of
   a new book.
4. **Tally (stats, honest):** a single example tally column showing try-ons versus "buy" taps per
   piece, labelled "Example". It shows what the stats screen gives you, not a claim.
5. **The bill (pricing):** an itemised bill for each plan:
   - Line items: new looks, reused looks, pieces, models, support.
   - A total, "₹999 / month", with "GST extra" in the footer line.
   - "Cancel any time" as a stamped note, set in type.
6. **Questions:** set like notes in the book's margin, all open.
7. **Final action:** "Your catalogue, worn. Live in 10 minutes." with the form, as a fresh page.

## Signature move

**The row that writes itself:** an order arriving complete.

## Type

- **Lora** for headings: 600, with the italic used once, in the hero.
- **Inter** for rows and body: 16–17px, tabular figures, with columns that align.

## Colour roles (OKLCH)

| Role | Value | Use |
|---|---|---|
| Ruled paper | `oklch(0.975 0.015 95)` | Page |
| Rule blue | `oklch(0.75 0.06 240)` | Ruled lines. Decoration only |
| Margin red | `oklch(0.58 0.16 25)` | The margin line and ticks; also the action (with white text, verify contrast) |
| Ink | `oklch(0.24 0.04 262)` | Text, a ballpoint blue-black |
| Muted | `oklch(0.47 0.03 262)` | Secondary text |

## Imagery

- Thumbnails: one garment, flat plus worn, at small sizes. **The demo kurta works here**, because
  the images are small and the row carries the meaning.
- The studio crop is optional.

## Motion (one moment)

The new row writes in: the thumbnail flips, the fields appear left to right over 600ms, and a tick
draws in 200ms. Reduced motion shows the finished row.

## Mobile structure

- The book page becomes a single column, with each row shown as a two-line entry.
- **First screen:** headline, the action and the newest row, complete.

## States

| Element | States |
|---|---|
| Row | Empty, writing, done |
| Button | Default, pressed, disabled while writing |
| Reduced motion | Done row shown |
| No-JS | Done row shown |
| Form | Empty, typed, submitting |

## Would feel wrong

- Handwriting fonts for data.
- Fake customer names or totals.
- "Revenue up 300%".
- Khatabook's branding.

## Risks

- **Synthetic rows read as fake proof:** the labelling must be visible, not small print.
- **Dull:** it may feel dull to shoppers, but the page is for sellers, which is intended.
