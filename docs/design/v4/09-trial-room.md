# 09 · The Trial Room

**Idea:** the shopper's side of OnMe as a **trial room**: the mirror where the piece appears on
you, the curtain that keeps it private, and the counter where you say "I'll take it in M".

> **Revised after review (`11-doc-review.md`):** these points replace any conflicting detail below.
>
> - **Order:** mirror (hero) → curtain (privacy) → rail (setup) → counter (pricing) → back room (studio) → questions → curtain close.
> - **Palette:** unchanged. It stays bright and warm to keep away from the rejected dark-luxury mood.
> - **Headline (for approval):** "The trial room, on their phone." Fallback: the current line.
> - **Closing:** "Open your trial room. Live in 10 minutes."
> - **Asset:** the "on me" sample photo needs the owner's input, with consent. Until then, the "on me" state shows the consent step only.

## Why it fits

The trial room is the moment online shopping lacks, and it's exactly what OnMe replaces. It also
gives the privacy promise a physical, emotional form: the curtain closes, and nothing is kept.

## Proof (flat → worn → message)

The hero is an **arched mirror** with a hook beside it:
- **On the hook:** the flat garment, on a hanger.
- **In the mirror:** the same piece, worn. A switch under the mirror reads "On a model / On me".
  "On me" shows the photo-consent step as the real product shows it ("Your photo is never stored").
- **The counter:** "I'll take it in M" becomes the message bubble.

**Working interaction:** the "On a model / On me" switch is a radio pair driving CSS. "On me"
displays the consent note and a second demo image.

## Structure

1. **Mirror (hero):** the headline sits left, with the mirror and hook on the right. On mobile the
   mirror comes first, under a one-line headline.
2. **Behind the curtain (privacy, promoted to second):** the four privacy rules on a deep curtain
   panel:
   - Consent
   - Never stored
   - Deleted within the hour
   - Labelled AI preview
3. **The rail (setup):** three garments hang on a rail (flat), each with a tag carrying one setup
   line.
4. **The back room (studio):** the studio crop with four notes.
5. **At the counter (pricing):** two plans written like a shop's counter card, set in type with a
   hairline divider.
6. **Questions:** a single column, all open.
7. **Final action:** "Your catalogue, worn. Live in 10 minutes." with the form.

## Signature move

**The curtain:** the privacy section's panel and the first-view reveal of the mirror.

## Type

- **Cormorant Garamond** for display: 500–600, large. Used only above 28px, never for small
  labels. This avoids the rejected "tiny luxury caps" problem.
- **DM Sans** for body: 18px.

## Colour roles (OKLCH)

A warm, bright shop trial room, **not** a black couture night.

| Role | Value | Use |
|---|---|---|
| Wall | `oklch(0.96 0.02 70)` | Warm plaster, the page ground |
| Curtain | `oklch(0.36 0.09 355)` | Deep berry: the privacy panel (cream text) and the primary button |
| Brass | `oklch(0.7 0.1 78)` | Mirror frame, the hook, rules. Never used for text |
| Mirror | `oklch(0.94 0.012 230)` | Cool glass behind the image |
| Ink | `oklch(0.22 0.02 350)` | Text |

## Imagery

- The mirror needs one garment worn, plus a second "on me" image. That could be a model photo
  labelled "Example shopper photo (synthetic)", and needs the owner's input.
- The rail needs three flat garments.

## Motion (one moment)

On first view the curtain beside the mirror draws back about 60% (700ms, ease-out). Reduced motion
leaves it already open.

## Mobile structure

- **First screen:** headline line, the mirror (worn, 4:5), the switch and the action.
- The curtain section is full-bleed berry.
- The rail scrolls horizontally with snap, keeping three tags visible.

## States

| Element | States |
|---|---|
| Switch | Model, on me (with the consent note), focus |
| Reduced motion | No curtain draw |
| Form | Empty, typed, submitting |

## Would feel wrong

- A dark luxury palette.
- Velvet textures.
- Gold gradients.
- A mannequin in the mirror (it must be a person or an honest demo).

## Risks

- **Close to rejected work:** it's nearest in mood to the rejected v2 and round-1 03. Keep it
  bright, warm and literal.
- **No "on me" image yet:** the "on me" demo image needs care to stay honest.
