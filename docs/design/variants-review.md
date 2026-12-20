# Landing-page variants — design review (round 2)

_30 October 2026 · reviewed at 390px and 1440px, every section, all ten designs._

The ten directions are genuinely different and each one commits to its style, so the concepts
hold up. What separates them from gold-standard work is **craft and restraint**, not concept.
Every design has the same handful of problems, then a few of its own.

## What every design gets wrong

1. **The product is undersold.** The whole pitch is "see it on", yet the try-on screen is small,
   often tilted, half-hidden behind a second phone, and covered by floating labels. Gold-standard
   pages make the product the largest, sharpest, calmest thing on the screen.
   - The try-on phone is the hero image: about 30% larger, upright (at most one gentle angle
     where the style demands it), and never covered.
   - The shop phone plays a clear supporting role, or goes.
   - The "Seen it on" and "I'd like size M" notes sit **beside** the device as captions, never
     over the screen.
   - The screenshots are now retina-sharp (`/variants/shared/img/`, 3× phones, 2× studio).
2. **The hero has too many voices.** Badge, headline, paragraph, two equal buttons, three
   ticks, two notes and two phones add up to eleven things shouting at once. Aim for one
   headline, one sentence, one primary action.
   - "See a live shop" becomes a quiet text link with a chevron, not a second button.
   - The badge becomes a simple eyebrow line, not a boxed chip.
   - The three ticks become one calm line of small text.
   - The copy stays word-for-word the same.
3. **Phones see no product on the first screen.** At 390×844, the hero fills the whole first
   screen with text. The top of the try-on device should start to show above the fold.
4. **The typography isn't finished.**
   - Headings break badly: "DM." alone on a line, "Live in 10 / minutes.", "Everything you
     need, / nothing you / don't.".
   - Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs.
   - Tune tracking by size: tight on display type, neutral for body, slightly open below 15px.
   - Keep body measure at 60–70ch.
   - Use lining figures for prices.
5. **Spacing has no system.** Section padding and inner gaps change from section to section.
   - Pick one scale (4/8-based) and one section rhythm per design.
   - Align everything to the same column edges.
   - No orphaned decoration filling empty corners (the "?" blocks, stray scribbles).
6. **Details drift.** Mixed icon stroke weights, mixed corner radii, mismatched button heights,
   and too many rotated elements. Pick one radius, one stroke weight and one button height per
   design, and limit rotation to one or two deliberate moments.
7. **Hover and press states** should feel physical but fast: 150–200ms, ease-out, nothing that
   shifts layout. Respect reduced motion.

## Design by design

| # | Keep | Fix |
|---|------|-----|
| 01 Swiss | Strongest system; the red block and captions | Enlarge Fig. 2 (try-on) into the dominant image. The steps staircase leaves dead white space, so tighten it. Snap every edge to the 12-column grid. |
| 02 Brutalist | Energy, colour blocking, pressable buttons | The hero has six overlapping pieces; cut it to the device plus one sticker. Remove the strike-through on "how will it look?", which reads as a correction. Fix the floating header in the benefits section. Drop the "?" filler block. The ticker repeats the hero; keep it only if it earns its place. |
| 03 Luxury | The mood, type scale and gold restraint | The bright white screen glares on black, so give it a deep mat and a softer glow. Move both notes clear of the screen, including on mobile, where a note covers the product name. Give the studio list more air. |
| 04 Festive | Pattern, arches, colour | Lower the pattern contrast behind text. Yeseva everywhere is monotonous, so give subheads and step titles a Mukta weight. Make the benefit icons larger. Calm the pricing card borders. |
| 05 Pastel | Palette, sticker idea | The black outlines and hard ink shadows make it a second neo-brutalist. Make it genuinely soft: coloured soft shadows, no heavy black outlines, fewer rotations. Drop the "?" bubble. Fix the "minutes." widow. |
| 06 Scandi | Closest to the standard already | Body text is small and pale; raise its size and contrast. Make the hero device larger and give it one clear focal point. The dangling "AI preview in seconds" caption needs a home. |
| 07 Tech | Precision, glow used sparingly | It's the closest to a SaaS template. Give it one signature idea, the scan over the try-on, and make that big. Clear the notes off the screens. The mono labels are tiny. Fix the bad heading breaks. |
| 08 Magazine | Cover energy, footer wordmark | The headline runs over the try-on product; let it overlap only the shop phone. There are two tickers, so keep one. The A/B/C/D markers are noise. |
| 09 Retro | Personality, the TV | The hero rainbow is hidden behind the phones; show it. Fix the "DM." orphan. The benefits rainbow looks stuck in a corner; integrate it or drop it. |
| 10 Craft | Warmth and material honesty | The section annotations are tiny. The taped prints in the hero are small; make the try-on print the hero. Some greys on paper are weak; deepen the ink. |

## Bar for "done"

- At 1440px the try-on device is the largest object above the fold. At 390px its top shows
  inside the first 844px.
- No heading orphans or widows at 390, 768 or 1440.
- Nothing covers a product screenshot.
- `audit-variant.mjs` is all clear and there's no overflow at 320–1920.

## Outcome (30 October 2026)

All ten were refined against this review and re-checked by eye at 390 and 1440, plus 768 and 1024:
- **Hero:** every hero now leads with one upright, retina-sharp try-on device, with nothing over
  its screen. The second phone was removed or made clearly secondary.
- **Hero copy:** "See a live shop" is a text link, the badge is an eyebrow line, and the ticks are
  one quiet line.
- **Phones:** the try-on device starts on the first 390×844 screen.
- **Headings:** balanced, with no orphans.
- **System:** each design now has one spacing scale, one radius, one icon stroke and one button
  height, and the filler decoration is gone.

Specific fixes:
- **05:** no more black outlines.
- **02:** strike-through and ticker removed.
- **08:** the headline no longer collides with screenshot text.
- **09:** the rainbow now shows.
- **07:** the scan reticle is the signature idea.

`audit-variant.mjs` gives "All clear" for all ten and the picker.
