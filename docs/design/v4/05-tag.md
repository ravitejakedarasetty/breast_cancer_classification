# 05 · The Tag

**Idea:** OnMe explained through the paper that comes with every garment: the **swing tag**
(what it is), the **care label** (how photos are treated) and the **price ticket** (what it costs).

> **Revised after review (`11-doc-review.md`):** these points replace any conflicting detail below.
>
> - **Order:** tag (hero) → care label (privacy) → price tickets → studio → the journey line → questions → tag strip. The trust and price objects come first.
> - **Care label container rule:** one bordered label, the symbols in a single row and the rules as plain lines beneath. No per-item boxes, so it never becomes an icon-card grid.
> - **Palette:** kraft deepened to `oklch(0.86 0.045 72)` so it reads as brown paper, distinct from the light grounds.
> - **Headline (for approval):** "Turn the tag. See it worn." Fallback: the current line.
> - **Closing:** tag strip, "Tag your whole catalogue. Live in 10 minutes."

## Why it fits

A tag is the most trusted small object in clothing retail. It is honest, specific and carries
exactly the facts a buyer needs. OnMe's facts (sizes, price, privacy rules) map onto it one to
one, which makes the page factual rather than decorative.

## Proof (flat → worn → message)

The hero is **a large swing tag on a thread**.
- **Front:** the garment's flat photo, the name, ₹1,899 and the sizes.
- **Back:** "Turn the tag" flips it to show the worn AI preview and the line "Size M, sent to your
  WhatsApp".

**Working interaction:** the flip. It's a button toggling a CSS 3D rotation. Without JavaScript,
and with reduced motion, the front and back sit side by side.

## Structure

1. **Tag (hero):** the headline sits left in large type, with the tag hanging on the right. On
   mobile the tag sits under the headline. The action is "Create your free shop link".
2. **How it gets to your shopper:** one horizontal line of the journey, written as tag-style lines
   rather than steps: "Your photo → their preview → your chat".
3. **Care label (privacy):** a real care-label layout. Square symbols redrawn as meaningful glyphs,
   each with its rule:
   - Consent required
   - Never stored
   - Deleted within 60 minutes
   - Labelled "AI preview"

   This is the page's most original section.
4. **The studio:** the studio crop, with the four studio notes as tag-print lines.
5. **Price tickets:** two tickets, Starter and Growth. Each shows the price as "MRP" style
   (₹999 / month, excl. GST), with a list of included items and a perforated edge drawn as a single
   dashed rule. Not offset shadows.
6. **Questions:** a plain, well-set list, with answers open.
7. **Final action:** a long tag strip with "Your catalogue, worn. Live in 10 minutes." and the
   claim-your-link field.

## Signature move

**The care label for privacy.** It turns the most important trust message into an object everyone
recognises.

## Type

- **Space Grotesk** for all tag print: 500–700, tabular figures.
- **Caveat**, used once only: the handwritten "M" circled on the hero tag, as a sales assistant
  would mark it.
- Body: Space Grotesk 17px.

## Colour roles (OKLCH)

| Role | Value | Use |
|---|---|---|
| Ground | `oklch(0.94 0.02 75)` | Light kraft (flat colour, no texture) |
| Tag | `oklch(0.995 0.003 90)` | Tag paper |
| Ink | `oklch(0.2 0.01 60)` | Text |
| Thread / action | `oklch(0.53 0.19 27)` | Thread red: the string, the primary button (white text) and the circled "M" |
| Muted | `oklch(0.46 0.02 60)` | Secondary text |

## Imagery

- The hero tag needs one garment, flat plus worn.
- The care-label glyphs are drawn as SVG in our single icon style: 2px stroke, square caps.

## Motion (one moment)

On load the tag swings once, a 4° pendulum settling over 900ms with ease-out (not a bounce).
Reduced motion keeps it still.

## Mobile structure

- The tag is the first-screen hero under a short headline, and the flip button sits under the tag.
- The care label becomes a 2×2 grid of rules.

## States

| Element | States |
|---|---|
| Tag | Front, back, focus (on the flip button), reduced motion (side by side), no-JS (side by side) |
| Form | Empty, typed, submitting |

## Would feel wrong

- Paper textures, tape, torn edges or stitching. Those make it a craft costume.
- Fake barcodes carrying invented numbers.

A barcode can appear only as a plain decorative rule set, with no digits.

## Risks

**Novelty vs clarity:** the flip must be obvious. It needs a labelled button ("Turn the tag"), not
just an affordance.
