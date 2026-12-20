# Review of the ten direction docs (before any build)

_30 October 2026. A reviewer's pass over `01`–`10`, against `00-foundation.md` and the quality
floor. The verdict comes first; the revisions are applied to the docs themselves (see the end)._

## Verdict

The concepts are genuinely different now. Each starts from something the audience knows (chat,
profile, tag, trial room, order book) and each proves flat → worn → message in working form.

But the first drafts **quietly repeated four of the old failures**. They must be fixed before
building:

### 1. The same section order survived inside new costumes

Five docs (01, 02, 06, 08 and 10) still ran the template order:
- proof
- setup
- studio
- benefits
- pricing
- FAQ
- CTA

Renaming "How it works" as "Setting up" or "The rail" doesn't change the skeleton.

**Fix:** order each page by its own story, and absorb sections into the concept where they belong
there:
- In **01**, setup and benefits happen *inside the conversation*.
- In **02**, Setup, Pricing and Questions become profile tabs, not a long scroll.
- In **06**, the size chart (pricing) moves up, straight after the fitting.

Only **08** keeps the classic linear order, on purpose, as the control.

### 2. Palettes converged on warm off-white

Eight of ten grounds were warm cream or paper: 01, 03, 04, 05, 06, 08, 09 and 10. Two accents were
the same vermilion (02 and 03). The owner asked for *completely different palettes*.

**Fix:** a deliberate spread (table below). Three dark grounds, chosen for where each is used: the
lookbook and showroom stage the imagery, and the signboard is a painted board. The remaining
lights each get a distinct, meaningful ground:
- carbon-copy pink (the bill book)
- tailor's chalk white
- kraft (the tag)
- cool lilac (the chat)
- pure white (the profile)
- warm plaster (the trial room)

### 3. One shared ending

All ten closed with "Your catalogue, worn. Live in 10 minutes." plus a form, which is a template
tell.

**Fix:** each page closes in its own idiom:

| Direction | Closing |
|---|---|
| 01 | The composer |
| 02 | Copy your bio line |
| 03 | The seam opens into the form |
| 04 | Back cover |
| 05 | Tag strip |
| 06 | "Ready to wear" fitting ticket |
| 07 | Shutter |
| 08 | Quiet close |
| 09 | Curtain |
| 10 | Fresh page |

Each also gets its own closing line in its voice (copy for approval). The claim-your-link form
stays the common action.

### 4. One shared headline

Every doc defaulted to the same hero line. That's allowed as a default, but ten identical heroes
undercut "ten directions". **Fix:** each doc proposes its own headline in its voice. The default
remains the fallback if the owner prefers to keep the current line.

## Scores (0–4)

| # | Direction | Authored for OnMe | Proof in working form | Distinct in the set | Buildable without real photos | Overall |
|---|---|---|---|---|---|---|
| 01 | Chat | 4 | 4 | 4 | 3 | **Build** |
| 02 | Profile | 4 | 4 | 4 | 1 | Build with photos; demo-labelled fallback |
| 03 | Spread | 3 | 4 | 3 | 1 | Build with photos |
| 04 | Lookbook | 3 | 3 | 4 | 0 | **Park until photos exist** |
| 05 | Tag | 4 | 3 | 4 | 3 | **Build** (the care label is the strongest single idea in the set) |
| 06 | Fitting | 4 | 4 | 3 | 3 | **Build** |
| 07 | Signboard | 3 | 3 | 4 | 3 | Build; highest craft risk |
| 08 | Showroom | 2 | 4 | 2 | 1 | Build as the restrained control |
| 09 | Trial room | 3 | 3 | 3 | 1 | Build with photos; mood risk (nearest to the rejected v2) |
| 10 | Order book | 4 | 3 | 4 | 4 | **Build** |

**Strongest without photography:** 01, 05, 06 and 10. These carry the proof through interaction
and small images.

**Weakest as written:** 08, which is the least authored and risks reading as "Apple clone", and
04, which is impossible without photos.

## Quality-floor and skill compliance (issues found)

**Container patterns:**
- **05 care label:** a grid of glyph-plus-rule items is close to the banned icon-card pattern.
  It's allowed *only* because it reproduces a real care label: one bordered label, symbols in a
  row, rules as plain lines. No per-item boxes.
- **07 "three painted panels in a row":** three equal boxes is the steps template. Changed to *one*
  board with three painted lines.
- **08 "four statements in a 2×2 grid":** close to an icon grid without icons. Changed to one
  column of four sentences with a weight contrast.

**Labels:** **03's** "You have / They see" column headers are not eyebrows. They label columns, sit
inside the grid and appear once per spread. Keep them.

**Accessibility:**
- **Flip, stage and row-writing (05, 08, 10):** each needs a text equivalent and a polite live
  region announcing the new state once. The final state must be in the DOM without JavaScript.
- **01 thread animation:** must not be announced bubble by bubble. The thread is static content,
  so the animation is visual only.

**Browser support** (Instagram and WhatsApp in-app browsers are recent Chromium on Android and
WebKit on iOS):
- **`:has()` (06):** supported, but needs a JavaScript progressive fallback for older WebViews.
- **Scroll-driven animation (06, 08):** not in all WebKit versions. The fallbacks are documented;
  keep them first-class.

**Honesty:**
- **10 and 09:** the synthetic data must carry a visible "Example, not a real customer" label at
  body size.
- **02:** no follower counts at all.

**Assets the owner must supply** (the skill forbids downloading):
- Garment photos, flat and worn.
- An "on me" sample photo with consent, for 09.
- The Mukta Devanagari subset and approved Hindi wording, for 07 (optional).

**Out-of-scope change:** the `?shop=` prefill in `public/seller/app.js` (one line) needs the owner's
OK.

## Palette spread after review

| # | Ground | Ink | Action / signature | Light or dark (and why) |
|---|---|---|---|---|
| 01 | Cool lilac chat wallpaper `oklch(0.95 0.025 300)` | `oklch(0.22 0.03 300)` | Aubergine outgoing bubble `oklch(0.34 0.09 320)`; saffron Send `oklch(0.78 0.15 68)` | Light: a daytime chat |
| 02 | White `oklch(0.99 0 0)` | `oklch(0.2 0 0)` | Cobalt `oklch(0.46 0.19 264)` | Light: a native profile |
| 03 | Paper `oklch(0.985 0.003 90)` | `oklch(0.18 0.01 90)` | Vermilion seam `oklch(0.6 0.2 32)` | Light: a print spread |
| 04 | Bottle green `oklch(0.24 0.04 160)` | Cream `oklch(0.95 0.02 85)` | Marigold `oklch(0.78 0.15 72)` | Dark: frames the photographs like a printed lookbook's endpapers |
| 05 | Kraft `oklch(0.86 0.045 72)` | `oklch(0.2 0.01 60)` | Thread red `oklch(0.53 0.19 27)` | Light: brown paper |
| 06 | Chalk white `oklch(0.975 0.006 95)` | `oklch(0.2 0.01 255)` | Chalk blue `oklch(0.36 0.1 255)`; tape yellow `oklch(0.87 0.14 95)` | Light: a cutting table |
| 07 | Board red `oklch(0.47 0.17 27)` / cream | `oklch(0.2 0.01 40)` | Painted yellow and green | Bold: painted boards |
| 08 | Graphite stage `oklch(0.17 0.005 260)` | `oklch(0.96 0 0)` | Soft white action, with a deep green link `oklch(0.72 0.12 160)` | Dark: a showroom stage makes the garment the only light |
| 09 | Warm plaster `oklch(0.96 0.02 70)` | `oklch(0.22 0.02 350)` | Berry curtain `oklch(0.36 0.09 355)`; brass | Light: a lit trial room |
| 10 | Carbon-copy pink `oklch(0.94 0.035 10)` | Ballpoint `oklch(0.27 0.06 262)` | Margin red `oklch(0.52 0.17 25)` | Light: a duplicate bill book |

Contrast for every text pair is to be measured at build. Any pair under the floor changes before
it ships.

## Revisions applied to the docs

Each doc now has a **"Revised after review"** block at the top. It replaces any conflicting detail
below it, covering:
- the new section order
- palette changes
- its own headline and closing line (for the owner's approval)
- container fixes

## Build plan (after the owner answers the open questions)

1. **Shared kit:** the claim-your-link form component, the message bubble, the "AI preview" label,
   focus and selection styles, and the image set (re-cropped, with the old pink UI removed from
   crops where possible).
2. **Build in order of strength:** 01, 05, 06, 10, then 07, then 02, 03, 08 and 09 with whatever
   imagery exists. 04 is parked until photos exist.
3. **Each build is checked against its own doc:**
   - Does the first screen show offer, proof and action?
   - Does the interaction work without JavaScript?
   - Does it pass the quality floor?
   - Does it pass the name-covered self-check?
4. **Delete the round-1/2 folders only once the replacements exist.** The ones to remove are
   `public/variants/01-swiss` … `10-craft`, plus their thumbnails.
