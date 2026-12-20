# 02 · The Profile

**Idea:** the landing page is laid out like a boutique's own Instagram profile, and every tile in
the grid can be tried on.

> **Revised after review (`11-doc-review.md`):** these points replace any conflicting detail below.
>
> - **Order:** profile header → tap-to-wear grid → post view. Setup, Studio, Pricing and Questions are **tabs** under the highlights. They are radio-driven panels with all content in the DOM, so they read in order without CSS. The page is a profile, not a long scroll.
> - **Palette:** white, ink `oklch(0.2 0 0)`, accent **cobalt** `oklch(0.46 0.19 264)` (was vermilion, which clashed with 03).
> - **Headline (for approval):** "Every piece in your grid, worn." Fallback: the current line.
> - **Closing:** "Copy your bio line". It shows the ready-made bio sentence with the link placeholder, next to the claim-your-link form.

## Why it fits

Every seller knows their profile better than any website: bio, link in bio, highlights, the
3-column grid. Showing OnMe *inside* that structure answers "where does this go and what does it
do?" in one glance.

## Proof (flat → worn → message)

- **Flat:** the grid shows six to nine pieces as normal product photos.
- **Worn:** tapping a tile turns it into the worn AI preview, with an "AI preview" chip. Tap it
  again to turn it back. On desktop a tile can open a side "post view": the large worn image,
  size chips and a "Message to buy" bar.
- **Message:** the post view shows the pre-written message that will open in the seller's chat.

**Working interaction:** tap-to-wear on every tile. It works without JavaScript: each tile is a
labelled checkbox and its state is driven by CSS.

## Structure

1. **Profile header (hero):**
   - Avatar ring, then "Your shop", then the bio line.
   - The bio holds the highlighted link: `onme…/s/your-shop-xxxx`.
   - The headline "Let shoppers see it on before they DM." replaces the bio's first line.
   - Primary action: "Create your free shop link". Alternate: "See a live shop".
2. **Highlights row = page navigation.** Circles labelled Try-on, Setup, Studio, Pricing,
   Questions. They are real anchor links.
3. **The grid (proof):** a 3-column, tap-to-wear grid. A caption under it: "Tap any piece. This is
   what your shoppers see."
4. **Setup:** three short lines set as a pinned caption ("Add your pieces · Pick who wears them ·
   Share your link"), each with one sentence. No numbered circles.
5. **Studio:** a crop of the studio catalogue beside the four studio notes, set like a "Shop" tab
   panel.
6. **Pricing:** a two-row "Shop" table with the plan, price and what's included. It reads like a
   product listing, not cards.
7. **Questions:** the five questions as a story-highlight style list. Each opens in place (native
   `<details>`).
8. **Footer:** disclaimer and links.

## Signature move

**Tap-to-wear grid.** The whole value proposition becomes one gesture the seller already makes
fifty times a day.

## Type

- **DM Sans**, one family: 600 for the name and headline, 400 for body, 15–17px.
- Tabular figures for prices and counts.

## Colour roles (OKLCH)

No Instagram gradient. Neutral like a real profile, with one accent.

| Role | Value | Use |
|---|---|---|
| Surface | `oklch(0.99 0 0)` | Page |
| Rule | `oklch(0.91 0 0)` | Dividers, grid gaps |
| Ink | `oklch(0.2 0 0)` | Text |
| Muted | `oklch(0.46 0 0)` | Secondary text |
| Accent | `oklch(0.52 0.19 28)` | Vermilion: the link in bio, the selected highlight, actions |
| AI chip | `oklch(0.2 0 0 / 0.72)` with white text | "AI preview" label on worn tiles |

## Imagery

The grid needs **six to nine garments, each flat and worn**. This direction depends more on real
photography than any other. The fallback is the demo pieces, each labelled "Demo", which is weaker
but honest.

## Motion (one moment)

Tile flip: a 240ms cross-fade with a 1.02 scale on the worn image. Reduced motion uses an instant
swap.

## Mobile structure

The page is natively phone-first: it *is* a profile.
- **First screen:** header, highlights and the first row of the grid.
- **Desktop:** a 935px centred profile column, with the post view opening as a sticky panel on the
  right.

## States

| Element | States |
|---|---|
| Tile | Flat, worn, focus (2px accent ring), hover (subtle darken) |
| Post view | Empty ("Tap a piece to see it worn"), open |
| Highlights | Current section, focus |

## Would feel wrong

- Copying Instagram's icons, gradient or wordmark.
- Fake follower counts or likes.
- Invented accounts.

Follower, post and like counts stay off the page entirely. They would be invented metrics.

## Risks

- **Photo dependency:** it lives or dies on garment photos.
- **Looks like a spoof:** mitigate with our own type and accent, and no social chrome beyond
  layout.
