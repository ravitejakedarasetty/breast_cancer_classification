# Step 6: Search optimisation

_Getting OnMe found on Google. Title and description lengths were checked by script (titles ≤ 60
characters, descriptions ≤ 155). Keyword ideas are well-grounded guesses, not measured data: confirm
them in Google Keyword Planner and, after launch, Search Console._

## The analysis

| Input | What we have | What it means |
|---|---|---|
| **Services** | A bio-link shop with AI try-on; WhatsApp and Instagram ordering; QR code; stats. Plans: free, then ₹999 and ₹2,499 a month. | The page about **what it is** (home) and **what it costs** (pricing) carry the commercial phrases. |
| **City** | No single city: OnMe is online and serves boutiques across India. The pitch names four boutique hubs: Jaipur, Surat, Kolkata and Lucknow. | Target **India** in copy (₹, "Instagram boutique", "WhatsApp"). Add city pages only when there are real local customers to show; thin "OnMe Jaipur" pages would hurt more than help. |
| **What customers type** | Sellers search for the job, not for "virtual try-on SaaS". | See the phrase list below. |
| **Pages today** | `/` (indexable), `/privacy` and `/terms` (indexable), `/seller` and `/s/<shop>` (`noindex`, correctly). Missing: `/about`, `/blog`, `robots.txt`, `sitemap.xml`, Open Graph tags, canonical links and structured data. | Most of the gain is in the missing basics, not in clever copy. |

### Phrases boutique owners are likely to type (to verify)

| Intent | Phrases |
|---|---|
| The job | "virtual try on for clothing store", "AI model photos for clothes", "how to show clothes on model without photoshoot" |
| The channel | "Instagram boutique website", "link in bio for boutique", "WhatsApp catalogue for clothing business" |
| The money | "how to sell clothes on Instagram India", "WhatsApp order message format", "reduce returns online clothing" |
| Local (later) | "boutique business Jaipur online", "kurti wholesale Surat Instagram" |

## Page titles and meta descriptions

| Page | Title | Meta description |
|---|---|---|
| `/` | OnMe: let shoppers see it on before they DM | One link for your Instagram bio and WhatsApp. Shoppers see any kurta, dress or co-ord worn, then message you to buy. Free for your first 25 looks. |
| `/#pricing` | _(part of the home page; no separate title)_ | |
| `/about` | About OnMe: a fitting room for every boutique | OnMe helps Instagram and WhatsApp boutiques show every piece worn, without a photoshoot. Who we are, who we serve and what we won't compromise on. |
| `/demo` → shop | Try it on: Silk & Story demo shop · OnMe | A working demo boutique on OnMe. Tap any piece to see it worn, pick a size and watch the WhatsApp order write itself. Demo pieces only. |
| `/privacy` | Privacy policy · OnMe | How OnMe handles shoppers' photos (never stored, deleted within 60 minutes) and sellers' data, under India's DPDP Act. |
| `/terms` | Terms · OnMe | The terms for using OnMe, for boutiques and shoppers: plans, payments, fair use and AI-preview labelling. |
| `/blog` | Guides for Instagram and WhatsApp boutiques · OnMe | Practical guides for boutiques that sell in the chat: product photos, sizing, order messages and getting more sales from your bio link. |

**Keep `noindex`** on `/seller` (sign-in) and on sellers' `/s/<shop>` pages, which show AI previews
and change often. Revisit per-shop indexing later as an opt-in setting. The demo shop is the one
exception: index it, because it's the best proof page we have.

## Heading structure

One `h1` per page. `h2` for each section, `h3` only inside a section.

```
/            h1 Let shoppers see it on before they DM.
             h2 Your photo. Worn. In their chat.
             h2 Fewer "how will it look?" messages. More orders.
               h3 It looks like your piece, and says it's a preview.
               h3 Costs you can see coming.
               h3 Your shoppers' photos stay theirs.
             h2 Don't take our word for it. Try the shop.
             h2 Start free. Upgrade when it's working.
               h3 Starter    h3 Growth
             h2 Before you start.            (FAQ questions as summary text, not headings)
             h2 Your catalogue, worn.

/about       h1 Every boutique deserves a fitting room.
             h2 It started with a DM.
             h2 Built for shops that sell in the chat.
             h2 What you can check today.
             h2 What we won't compromise on.
             h2 Bring your next drop.

/privacy     h1 Privacy policy
             h2 If you're shopping · If you run a shop on OnMe · Who else handles data
                · How long we keep it · Your rights · Grievance officer · Changes

/terms       h1 Terms
             h2 What OnMe does · For shops · Plans and payment · For shoppers · Fair use
                · Suspending or closing a shop · Our responsibility · Law and disputes · Contact

/blog/<post> h1 The guide's title (matches the search phrase)
             h2 One per step or question; end with the one call to action
```

**Fix found:** the studio (`public/seller/index.html`) has an `h1` in each sign-in form ("Welcome
back", "Reset your password", …). Only one shows at a time and the page is `noindex`, so it's
harmless for search. For screen readers, though, make the hidden forms' titles `h2` or keep exactly
one `h1`.

## Image alt text

| Image | Alt text |
|---|---|
| `rose-anarkali-kurta-flat.webp` | Flat product photo of a rose anarkali kurta on a plain background |
| `rose-anarkali-kurta-worn.webp` (mechanism) | The same rose anarkali kurta shown worn by a model, labelled AI preview |
| `rose-anarkali-kurta-worn.webp` (hero) | AI preview of a rose anarkali kurta, worn by a model |
| `screen-studio.webp` | The OnMe studio catalogue screen with demo pieces |
| `screen-tryon.webp` (studio sign-in) | The OnMe try-on screen on a phone _(already in place)_ |
| About photo | [Your name], founder of OnMe, [with a boutique owner in their shop] |
| Shop pieces (generated) | "[Piece name] worn by [model name], AI preview". The shop page already builds this from the piece and model names. |
| Decorative icons | Empty alt (`alt=""`), because they repeat nearby text |

## Technical basics to add (in order of value)

1. **`robots.txt`:** allow everything except `/seller` and `/api/`, and point to the sitemap.
2. **`sitemap.xml`:** `/`, `/about`, `/demo` (target shop), `/privacy`, `/terms` and each blog post.
3. **Canonical links:** `<link rel="canonical">` on every indexable page, using `PUBLIC_BASE_URL`.
4. **Open Graph and Twitter tags:** title, description and a 1200×630 image (the flat → worn pair).
   These decide how the link looks when shared on WhatsApp and Instagram, which matters more than
   Google for this audience.
5. **Structured data** (JSON-LD; CSP allows it because it's a data block, not a script):
   - **`Organization`:** name, logo and URL.
   - **`SoftwareApplication`:** with `offers` for ₹0, ₹999 and ₹2,499 (`priceCurrency: INR`).
   - **`FAQPage`:** for the five home-page questions.
6. **Speed:** the home page already self-hosts fonts and passes the audit. Keep each hero image under
   150 KB as WebP, with `width` and `height` set.

## Ten blog topics that match real searches

Each one answers a question a boutique owner types, ends with the one call to action, and links to
the demo shop.

1. **How to sell clothes on Instagram in India: a guide for small boutiques**
2. **How to show clothes on a model without a photoshoot**
3. **The WhatsApp order message format that gets fewer back-and-forth questions** (with the exact
   template)
4. **What to put in your Instagram bio link as a clothing boutique**
5. **How to reduce returns for an online clothing business** (sizing charts, honest previews,
   fabric notes)
6. **How to photograph kurtas and co-ords at home with one phone and one wall**
7. **How to make a WhatsApp catalogue for your clothing business, and when a shop link works better**
8. **Size charts for Indian ethnic wear: how to write one shoppers trust**
9. **How to price ethnic wear for Instagram: covering shipping, returns and COD**
10. **Is AI try-on accurate? What virtual try-on can and can't show for sarees, kurtas and lehengas**
    (honest, with the labelling policy)

Publish one a fortnight. Topics 3 and 10 first: they're closest to the product and the easiest to
answer better than anyone else.
