# Step 4: Art-direction review

_Reviewing `03-onme-home.html` from full-page screenshots at 390 px and 1440 px (and with
JavaScript off), plus measured contrast. The upgraded page is `04-onme-home.html`. Step 3 is kept
for comparison._

## What works, and stays

- **One filled button, one wording:** "Create your free shop link". At 17.1 : 1 it's the brightest
  thing on every screen, which is right.
- **The palette:** graphite, warm panel and one green. The garment is the only saturated colour, so
  the eye goes to the product.
- **The mechanism:** flat → worn → chat is the strongest idea on the page and sits second, where it
  belongs.

## Contrast, measured (WCAG 2.2)

| Pair | Ratio | Verdict |
|---|---|---|
| Button text on button (`#0e0f12` on `#f2f2f2`) | 17.12 : 1 | Pass AAA |
| Button on its background (ground / stage) | 17.12 / 15.86 : 1 | Pass (non-text 3 : 1) |
| Green links on ground / stage | 8.18 / 7.58 : 1 | Pass AAA |
| Soft text on ground / stage | 8.35 / 7.73 : 1 | Pass AAA |
| Quiet text on ground / stage | 5.99 / 5.55 : 1 | Pass AA (kept at 15 px and up) |
| Input border on ground | 3.70 : 1 | Pass (non-text 3 : 1) |
| Chat bubble text (`#e9edef` on `#005c4b`) | 6.77 : 1 | Passes, but **off-palette** |
| Error text (`#ff8f8f`) | 8.74 : 1 | Passes, but **not in the palette** |
| Hairline on ground / stage | 1.51 / 1.40 : 1 | **Too faint on stage:** dividers disappear |

## Problems, and the fix for each

| Area | What the screenshots show | Fix in Step 4 |
|---|---|---|
| **Rhythm** | Bands alternate dark/darker on all seven sections, each with the same padding. It reads as stripes, not a story. | Only the mechanism, proof and closing sit on the stage band. Everything else shares the ground, divided by hairlines. Padding varies with the section's job: generous around the mechanism and closing, tighter for FAQ. |
| **Type scale** | Sizes were picked one by one (72 / 44 / 22 / 17 px). Benefit headings at 22 px sit too close to 17 px body, so the blocks look flat. | One modular scale, ratio 1.25 from 18 px: 14 · 16 · 18 · 22 · 28 · 35 · 44 · 55 · 69 · 86. Each level skips at least one step from the next. |
| **Headings** | Good face, but loose: 1.1 line height on two-line titles, tracking the same at every size. | Display sizes get tighter leading (1.0–1.05) and tracking (−0.035em). Section titles cap at 18 characters a line, so they break into deliberate pairs. Body text widens to 18 px on desktop. |
| **Breathing room** | Headline-to-content gaps of 48 px; long paragraphs up to 64 characters. | 64 px after section titles on desktop (40 px on phones), paragraphs capped at 56 characters, 1.65 line height for body. |
| **Image grid** | The flat photo fills its panel, the worn photo floats smaller on its own backdrop, the chat frame is a different colour, and the studio screenshot uses yet another ratio and radius. | **One frame component:** a 4 : 5 ratio, one radius, the warm panel behind it, and the garment centred with an even 6 % inset. The hero, both garment frames and the chat all use it. The studio screenshot sits on the same column grid with the same radius. |
| **Grid** | Columns are set per section (1.1fr / 0.9fr, 1fr 1fr, 3 columns), so edges don't line up down the page. | **One 12-column grid:** hero 7 + 5, mechanism and benefits 4 + 4 + 4, proof 6 + 6, pricing 6 + 6. Every left edge lines up with the one above it. |
| **Palette discipline** | WhatsApp greens in the chat; an ad-hoc red for errors. | The chat is redrawn in palette: a stage-coloured frame, with the bubble in the brand green and ink text (8.2 : 1). The error colour becomes a named state token (`--alert`), used only for form errors. |
| **Dividers** | Hairlines vanish on the stage band. | `--hair-stage: #3a3d42` (1.63 : 1, up from 1.40) for dividers on stage. They're decorative, so they don't need 3 : 1. |
| **Phones** | The hero image is a full-width 3 : 4 block, about 470 px tall, before the mechanism even starts. The three frames stack into roughly 1,500 px of scrolling. | The hero image is capped at 55 % of the screen height. Flat and worn sit side by side as a pair, with the chat full width below, so the transformation reads at a glance. |
| **Buttons** | Fine, but only 40 px tall in the nav, and the hover lift jitters the layout. | 52 px tall (48 px on phones; nav 44 px). Hover brightens the fill and underlines nothing. Press darkens it a little. One visible focus ring everywhere. |
| **Motion** | One reveal, but it moves 16 px on every block, which feels busy on long pages. | Still one motion: a 12 px rise and fade, applied to section groups rather than every child, over 520 ms. It's switched off for "reduce motion". |

## Out of scope

The copy is unchanged from Step 2: the words are signed off, and this pass is visual only.
