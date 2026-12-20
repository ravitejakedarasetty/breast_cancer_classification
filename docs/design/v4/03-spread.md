# 03 · The Spread

**Idea:** the page is a two-page spread split by one seam. The left side is always **what you
have** and the right side is always **what your shopper sees**.

> **Revised after review (`11-doc-review.md`):** these points replace any conflicting detail below.
>
> - **Order:** hero pair → cost pair → privacy pair → setup pair → studio pair → plans → questions → seam close. This order puts the reasons before the mechanics.
> - **Palette:** unchanged. It is now the only vermilion in the set.
> - **Headline (for approval):** "What you shot. What they see." Fallback: the current line.
> - **Closing:** the seam opens into the claim-your-link form: "Your catalogue on the left. Worn on the right."

## Why it fits

Sellers already think in before and after: the hanger shot versus the model shot, the reel
"transition". The spread turns the whole page into that comparison, so every section shows the
seller's side and the shopper's side of the same fact.

## Proof (flat → worn → message)

**Hero:** one garment, full height, with a **comparison slider** on the seam.
- **Flat:** the hanger or flat photo on the left.
- **Worn:** the same piece, worn, on the right.
- **Message:** the handle is labelled "Drag", and at the right end the message bubble ("I'd like
  size M") docks under the worn side.

**Working interaction:** a range input moves the seam. JavaScript maps it to a CSS custom
property. Without JavaScript the view rests at 50/50 with both labels visible.

## Structure (every section is a left/right pair)

| Section | Left: what you have | Right: what they see |
|---|---|---|
| Hero | Flat photo, plus the headline and action | Worn preview, plus the message |
| Setup | "Upload the photos you already shoot" | "They tap any piece and see it worn" |
| Studio | The studio catalogue crop | The shop page crop |
| Cost | "Each look is made once" | "…and reused for every shopper, free" |
| Privacy | "Shopper photos are never stored" | "Results deleted within the hour" |
| Pricing | Starter | Growth (the spread fits two plans naturally) |
| Questions | The question | The answer, in a two-column FAQ, all open |
| Final action | "Your catalogue" | "…worn. Live in 10 minutes." Claim-your-link form on the seam |

## Signature move

**The seam.** A 2px vertical line in the accent runs from the hero slider handle down through every
section. It's the page's spine, and it dissolves into the final call to action.

## Type

- **Archivo** for headlines: 700, set large and tight, but no tighter than −0.03em.
- **Inter Tight** for body: 17px.
- The left/right column labels ("You have" / "They see") are plain 15px Archivo 600. They are
  column headers, not eyebrows.

## Colour roles (OKLCH)

| Role | Value | Use |
|---|---|---|
| Paper | `oklch(0.985 0.003 90)` | Page |
| Ink | `oklch(0.18 0.01 90)` | Text |
| Muted | `oklch(0.45 0.01 90)` | Secondary text |
| Seam / action | `oklch(0.6 0.2 32)` | Signal vermilion: the seam, slider handle and primary button |
| Shopper side tint | `oklch(0.965 0.01 32)` | The right column surface is very faintly warm |

## Imagery

- The hero needs one garment shot both flat and worn, on the **same framing**. This is critical
  for the slider.
- The studio and shop crops come from the retina screenshots.

## Motion (one moment)

On load, the slider eases from 15% to 50% once (600ms, ease-out) to show that it moves. Reduced
motion starts it at 50%.

## Mobile structure

The spread becomes a **stack with a horizontal seam**: "You have" on top, "They see" below, and
the slider becomes vertical (drag up and down).
- **First screen:** the headline, then the slider with the flat image on top and the worn image
  revealed below, then the action.

## States

| Element | States |
|---|---|
| Slider | Rest, dragging, focus (keyboard arrows move it in 5% steps, with a visible ring), no-JS (50/50) |
| Form | Empty, typed, submitting |

## Would feel wrong

- Greyscaling the flat side, which would be dishonest.
- More than one slider.
- Decorative grids.

## Risks

- **Weak demo match:** with the demo clip-art the slider looks like a toy, so real photos are
  strongly needed.
- **Trivial sections:** forcing every section into a pair may feel mechanical. Allow full-width
  rests (the final action) where pairing adds nothing.
