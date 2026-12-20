# 08 · The Showroom

**Idea:** a calm, scroll-told product story. One stage, one garment and three moments: this is
your photo, this is what your shopper sees, this lands in your chat. The facts follow quietly.

> **Revised after review (`11-doc-review.md`):** these points replace any conflicting detail below.
>
> - **Role in the set:** the restrained **control**. It keeps the classic linear order on purpose, so the other nine can be judged against it.
> - **Palette:** a **graphite stage**, `oklch(0.17 0.005 260)`, text `oklch(0.96 0 0)`, soft-white primary button, deep-green links `oklch(0.72 0.12 160)`. It's dark because the garment should be the only light on the stage (was near-white, which duplicated four others).
> - **Container fix:** "four reasons" is one column of four sentences with a weight contrast, not a 2×2 grid.
> - **Headline:** the current line, which suits this direction best.
> - **Closing:** a quiet line, "Your catalogue, worn.", with the form.

## Why it fits

Some sellers want the product made obvious with no metaphor at all. This is the direction that
trusts the mechanism and the imagery completely, with the most restraint of the ten. It's the
benchmark the others are measured against.

## Proof (flat → worn → message)

A **pinned stage** in the hero (sticky, about 2.5 screen heights of scroll):
1. "This is your photo." The flat garment, centred, large.
2. "This is what your shopper sees." The same position cross-fades to the worn preview, labelled
   "AI preview".
3. "And this lands in your chat." The message bubble rises beside the worn image.

**Working interaction:**
- **Scroll** drives the change, using a CSS scroll-driven animation, with a JavaScript
  IntersectionObserver fallback.
- **No support, or reduced motion:** the three frames simply stack as three panels with their
  captions.
- **Tap control:** three small dots under the stage also switch frames on tap, for people who don't
  scroll.

## Structure

1. **Opening:** the headline "Let shoppers see it on before they DM.", one sentence, the action
   "Create your free shop link" and the link "See a live shop".
2. **Stage:** the three moments above.
3. **Ten minutes:** one statement, "Set up in ten minutes. Share one link.", with three short lines
   under it.
4. **Studio:** a wide studio crop with four quiet notes in two columns.
5. **Four reasons:** four statements in a 2×2 grid of type. No icons, no boxes.
6. **Pricing:** two plans side by side as typographic columns, divided by a single hairline. No
   cards. The 25 free looks line sits above.
7. **Questions:** a single column, all open, 65ch.
8. **Close:** "Your catalogue, worn. Live in 10 minutes." with the claim-your-link form.

## Signature move

**The single stage.** The garment stays in one place while its state changes, so the eye never
has to move to understand the product.

## Type

- **Inter Tight** for display: 600, tracking −0.03em, sizes up to 5.5rem.
- **Inter** for body: 17–19px.
- **Scale:** 5.5rem, 3.5rem, 2rem, 1.25rem, 1.0625rem.

## Colour roles (OKLCH)

| Role | Value | Use |
|---|---|---|
| Surface | `oklch(0.985 0.002 90)` | Page |
| Stage | `oklch(0.955 0.004 90)` | Stage backdrop, very slightly darker |
| Ink | `oklch(0.17 0 0)` | Text |
| Secondary | `oklch(0.46 0 0)` | Secondary text |
| Action | `oklch(0.42 0.1 160)` | Deep green: the primary button (white text) and links |

## Imagery

- **Essential:** one garment, flat plus worn, photographed on the same framing. Real photography
  makes this direction. With the clip-art demo it is honest but sparse.
- The message bubble is built in HTML, not a screenshot.

## Motion (one moment)

The stage cross-fade, tied to scroll: opacity and a 0.98 to 1 scale only. Nothing else on the page
animates.

## Mobile structure

- The stage pins at full width.
- The captions sit above the image, one line each.
- **First screen:** headline, sentence, action, and the top of the stage with frame 1.

## States

| Element | States |
|---|---|
| Stage | Frames 1, 2 and 3; reduced motion and no-support (stacked); tap control (current dot) |
| Form | Empty, typed, submitting |

## Would feel wrong

- Imitating Apple's typography or blue.
- Product shots floating on gradients.
- Any second animation.

## Risks

- **Generic:** "clean" can read as generic. It must be carried by imagery quality and copy
  precision.
- **Empty without photos:** without real photos it may feel empty.
