# 04 · The Lookbook

**Idea:** the page opens as a festive-season lookbook, full-bleed and editorial, then reveals that
**no shoot happened**: every look was made from a flat product photo.

> **Revised after review (`11-doc-review.md`):** these points replace any conflicting detail below.
>
> - **Status: parked until real photography exists.** Don't build it with demo art.
> - **Palette:** a **bottle-green** ground between images, `oklch(0.24 0.04 160)`, cream text `oklch(0.95 0.02 85)`, marigold action. It's dark because it frames photographs like a printed lookbook's endpapers.
> - **Headline (for approval):** the cover keeps "Let shoppers see it on before they DM.", and the reveal reads "This lookbook took no photoshoot."
> - **Closing:** back cover, "Make your own lookbook from the photos you already have."

## Why it fits

Boutiques aspire to the campaign images they see from the big labels at Diwali and in wedding
season, but they shoot on a phone, alone. A lookbook shows the seller what *their* shop could look
like, and the reveal is the persuasion.

## Proof (flat → worn → message)

1. **Worn first:** three or four full-bleed chapters, one garment each, worn. Each has a catalogue
   caption: piece name, fabric, ₹ price, sizes and "Message to buy".
2. **Flat, the reveal:** each chapter has a small inset in its corner, the original flat photo,
   labelled "From this photo". After the third chapter, a pause screen: "This lookbook took no
   photoshoot."
3. **Message:** each chapter's "Message to buy" shows the exact pre-written message on hover or
   tap.

**Working interaction:** "Message to buy" expands the message bubble in place (`<details>`). On the
first chapter, a "Show the photo it came from" toggle enlarges the flat inset.

## Structure

1. **Cover:** a full-bleed first look, the wordmark and the line "Let shoppers see it on before
   they DM." set as a cover line, plus the action.
2. **Chapters 1–3:** looks, with captions and flat insets.
3. **The reveal:** one centred statement, then three short lines: add your pieces, pick who wears
   them, share your link.
4. **Behind the lookbook:** the studio crop, with four notes in a caption column like a magazine
   colophon.
5. **Pricing:** set as a "price list" page, two columns of type with hairline rules and no boxes.
6. **Questions:** a two-column editorial Q&A, all open.
7. **Back cover:** the final action and the disclaimer.

## Signature move

**The flat-photo inset on every worn look.** It's quiet, and it's the entire argument.

## Type

- **Fraunces** for display: opsz 144, SOFT 0, WONK 0 (classical, not wonky), 400–600.
- **Inter Tight** for captions and body: 16–17px.
- Prices in tabular lining figures.

## Colour roles (OKLCH)

The imagery carries the colour; the chrome stays neutral.

| Role | Value | Use |
|---|---|---|
| Paper | `oklch(0.975 0.008 80)` | Pages between images |
| Ink | `oklch(0.2 0.01 60)` | Text |
| Muted | `oklch(0.47 0.01 60)` | Captions |
| Accent | `oklch(0.74 0.15 72)` | Marigold, only on prices and the primary action (with ink text) |
| Over-image text | White, on a 40% ink gradient scrim at the image foot | Cover line |

## Imagery

**Hard requirement: real photography.** Three or four garments, each worn (portrait, natural light,
the same model is fine) plus its flat photo. **Do not build this direction with the clip-art
demo.** Without photos it becomes an empty frame. If no photos are available, park it.

## Motion (one moment)

On the cover, the worn image fades in over its flat photo once (700ms). This is the reveal in
miniature. Reduced motion shows the worn image directly.

## Mobile structure

- Full-bleed chapters at 4:5, with captions below the image (never over it).
- The first screen is the cover image with the cover line and the action.

## States

| Element | States |
|---|---|
| "Message to buy" | Closed, open, focus |
| Inset toggle | Small, enlarged |
| Reduced motion | No fade |

## Would feel wrong

- Stock-photo models.
- Invented brand names presented as real.
- Luxury costume (gold foil, black).
- Text over faces.

## Risks

- **Photo dependency:** entirely dependent on photography.
- **Late pitch:** the seller pitch arrives late, so the cover line and action must still be on
  screen one.
