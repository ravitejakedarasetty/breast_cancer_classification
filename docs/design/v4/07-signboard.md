# 07 · The Signboard

**Idea:** the page is a shopfront: a painted signboard, a display window, a rate list and a notice
board. It's local, loud and confident, the way neighbourhood shops sell.

> **Revised after review (`11-doc-review.md`):** these points replace any conflicting detail below.
>
> - **Order:** signboard → display window → rate list → notice board (privacy + questions) → inside the shop (studio, plus **one** painted board with three setup lines, replacing three equal panels) → shutter.
> - **Palette:** unchanged.
> - **Headline (for approval, painted on the board):** "See it on. Then message the shop." Fallback: the current line.
> - **Closing:** the shutter rolls up on "Open your shop's try-on window."
> - **Optional:** the Devanagari line needs the font subset and approved wording from the owner. It's English-only until then.

## Why it fits

Before Instagram, every boutique had a board out front and a rate list on the wall. Hand-painted
lettering is one of India's richest visual traditions, and it says "shop", not "software". This is
the boldest, most local direction.

## Proof (flat → worn → message)

The display window is the hero:
- **On the counter:** the flat garment, small.
- **In the window:** the same piece, worn, large, with a hanging card reading "AI preview".
- **The window card:** "Ask for size M" becomes the pre-written message when tapped ("Message to
  buy").

**Working interaction:** a "Try it on" switch on the window toggles between the flat and worn
views of the piece. It's a native checkbox driving CSS.

## Structure

1. **Signboard (header + hero):** a full-width painted board: "OnMe · Try-on for boutiques". The
   headline sits on the board, and the window sits below it.
2. **Display window (proof):** described above.
3. **How the shop works:** three short painted panels in a row, like the boards over a shop's
   counters: "Add your pieces", "Pick who wears them", "Share your link". No numbers.
4. **Inside the shop (studio):** the studio crop with four notes.
5. **Rate list (pricing):** a painted rate board. The plan names are set left, a dotted leader runs
   across, and the price is set right in large figures. The "what's included" lines are smaller
   below. GST and cancel-any-time are the board's footer. The 25 free looks are painted as a "Free
   trial" strip.
6. **Notice board (privacy + FAQ):** notices pinned in a tidy grid: the privacy rules, then the
   five questions with their answers.
7. **Shutter (final action):** the closing board, "Your catalogue, worn. Live in 10 minutes.", with
   the claim-your-link form.

## Signature move

**Real sign-painter lettering:** shaded letters (a drop-line in a second colour, not a shadow),
pinstripe borders and the rate list's dotted leaders.

## Type

- **Yeseva One** for the signboards: large, with a painted 2px inline outline in the second colour,
  done with layered text only where readable.
- **Anton** for the rate-list figures.
- **Mukta** for body: 17px.
- **Needed from the owner:** Mukta's Devanagari subset, for an optional bilingual line on the
  signboard ("आज़माइए, फिर ख़रीदिए" or similar, wording to be approved by a native speaker). Without
  it, the page is English-only.

## Colour roles (OKLCH)

| Role | Value | Use |
|---|---|---|
| Board red | `oklch(0.47 0.17 27)` | Signboard ground (cream text) |
| Board cream | `oklch(0.95 0.04 90)` | Lettering and page ground |
| Painted yellow | `oklch(0.86 0.16 92)` | Rate-list board, with ink text |
| Painted green | `oklch(0.42 0.1 155)` | The second board colour and the action |
| Ink | `oklch(0.2 0.01 40)` | Text, pinstripes |

## Imagery

- The window needs one garment, flat plus worn.
- Boards are typographic, with no illustrations of rickshaws, trucks or deities.

## Motion (one moment)

On first view the closing board's shutter rolls up (600ms, ease-out) to reveal the form. Without
JavaScript, or with reduced motion, it's simply open.

## Mobile structure

- The boards stack and keep their full-bleed width.
- The signboard compresses to two lines.
- **First screen:** board, headline, the window (worn, large) and the action.
- The rate list keeps its dotted leaders, which scale down neatly.

## States

| Element | States |
|---|---|
| Window switch | Flat, worn, focus |
| Form | Empty, typed, submitting |
| Reduced motion | Shutter open |

## Would feel wrong

- Kitsch: truck-art clip-art, "Horn OK Please".
- Fake distressed textures.
- Stereotypes.
- Hindi used as decoration without proper wording.

## Risks

- **Cheapness:** this lives or dies on lettering craft. It must look like a skilled painter made it.
- **Readability:** shaded painted type is hard to read small, so use it only above 32px.
