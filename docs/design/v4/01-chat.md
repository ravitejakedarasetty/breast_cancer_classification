# 01 · The Chat

**Idea:** the landing page *is* the conversation that OnMe creates, from a shopper's "how will
it look?" to an order arriving in the seller's chat.

> **Revised after review (`11-doc-review.md`):** these points replace any conflicting detail below.
>
> - **Order:** thread (hero) → your side (studio) → price list (arrives as a catalogue message) → the rest of the thread (questions) → composer. Setup and benefits are no longer sections: the seller's replies in the thread *are* the setup, in plain words (for example "Your 6 pieces are live"), and the benefits appear as two short asides beside the thread.
> - **Palette:** cool lilac chat wallpaper `oklch(0.95 0.025 300)`, aubergine outgoing bubble `oklch(0.34 0.09 320)` with white text, saffron Send `oklch(0.78 0.15 68)`, ink `oklch(0.22 0.03 300)`.
> - **Headline (for approval):** "They asked how it looks. Now they can see it." Fallback: the current line.
> - **Closing:** the composer, labelled "Send your shop name. Get your link."

## Why it fits

Boutique owners live in WhatsApp and Instagram DMs. That is where they sell, chase sizes and take
COD. A chat thread is the most familiar interface in their day. The page doesn't describe the
product: it replays the exact moment it changes.

## Proof (flat → worn → message)

The hero is a single chat thread, about 420px wide, set on a quiet surface:
1. The shopper asks: "How will this look on me?" and sends a **flat** product photo.
2. The boutique replies with a link card: "Try it on → silk-and-story-demo".
3. An image message arrives: the **worn** preview, labelled "AI preview".
4. The shopper's next bubble is pre-written: "Hi! I'd like the Rose Anarkali Kurta, size M, ₹1,899"
   (the **message**). A small note beside it says: "OnMe wrote this. Your shopper just tapped
   Send."

**Working interaction:** under the thread, the size chips S/M/L/XL rewrite the last bubble live.
Without JavaScript the bubble reads "size M".

## Structure (no shared template)

1. **Thread (hero):** the conversation above. Beside it on desktop, a plain-type column with the
   headline "Let shoppers see it on before they DM." and the claim-your-link composer.
2. **Setting up:** a short exchange, the seller talking to OnMe: "Add your pieces", "Pick who
   wears them", "Share your link". This is set as a day separator ("Setting up · 10 minutes")
   followed by three seller bubbles. No numbered steps.
3. **Your studio:** one wide, true-to-life crop of the studio catalogue, with four plain-text
   notes beside it (catalogue, share, stats, trust).
4. **What changes for you:** four short statements set as type, not cards: fewer "how will it
   look?" DMs, costs you can predict, private by design, know what sells.
5. **Price list:** two catalogue-style rows in a single bordered list, the way a WhatsApp Business
   catalogue lists items: name, price, what's included. The 25-free-looks line sits above it.
6. **Questions:** the five questions set as incoming bubbles, each answered by a reply bubble. All
   are open by default; it's a short thread, not an accordion.
7. **Composer (final action):** a chat input bar, "Type your shop name…", with a Send button that
   claims the link. It's sticky at the bottom on mobile.
8. **Footer:** the AI-preview disclaimer and links.

## Signature move

**The composer is the call to action.** The visitor "sends" their shop name and gets their link.

## Type

- **Bricolage Grotesque** for the headline and day separators (wght 600–700, opsz-like warmth).
- **Inter** for bubbles and body (16–17px).
- Prices in tabular figures.

## Colour roles (OKLCH)

Deliberately **not** WhatsApp's green or tail shapes: this is a chat idiom, not WhatsApp's look.

| Role | Value | Use |
|---|---|---|
| Surface | `oklch(0.965 0.012 85)` | Warm chat paper |
| Shopper bubble | `oklch(1 0 0)` with a 1px `oklch(0.88 0.01 85)` border | Incoming |
| Boutique bubble | `oklch(0.33 0.08 268)` with white text | Outgoing, deep indigo |
| Ink | `oklch(0.22 0.02 268)` | Text |
| Action | `oklch(0.78 0.15 68)` with ink text | Saffron Send button and link card accent |
| Muted | `oklch(0.45 0.02 268)` | Timestamps, notes |

## Imagery

- Product: the flat photo, then the worn preview, both cropped square in bubbles.
- Studio: one screenshot crop.
- Ideally real garments. Otherwise the demo kurta, labelled "Demo" in the image message.

## Motion (one moment)

On first view, the hero thread plays once: a "typing…" indicator, then each bubble rises 8px and
fades in, 180ms apart, about 1.2s in total. All bubbles are visible without JavaScript, and reduced
motion shows them all at once.

## Mobile structure

- The thread *is* the first screen: four bubbles fit in 844px.
- The headline sits above the thread as a one-line title.
- The composer is pinned to the bottom edge, so the action is always reachable.

## States

| Element | States |
|---|---|
| Size chips | Default, hover, selected, focus |
| Composer | Empty (Send disabled-looking but enabled), typed, submitting (navigates) |
| Reduced motion | Bubbles shown at once |
| No-JS | Static thread, composer links to sign-up |

## Would feel wrong

- Real WhatsApp branding.
- Emoji as decoration.
- Fake contact names with profile photos.
- More than one thread on screen.
- Making the FAQ "cute".

## Risks

- **Trade dress:** keep it a generic chat with our own colours and no WhatsApp logo.
- **Cramped desktop:** a narrow thread can look small on desktop. Answer: the thread is large
  (480px) with generous annotation space, not a phone mock-up.
