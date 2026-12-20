// Builds docs/pitch/OnMe-pitch.pptx — the OnMe pre-seed deck (Showroom brand).
const path = require('path');
const pptxgen = require('pptxgenjs');
const { applyTheme } = require('/home/node/.claude/skills/synced/2fc03e6f-8bf3-486f-a355-7e01712319a2_a71ede2d-edb5-43ac-9441-0f7554d2dced/pptx/scripts/apply_theme.js');

const OUT = process.argv[2] || path.join(__dirname, 'OnMe-pitch.pptx');
const IMG = (f) => path.join(__dirname, 'img', f);

const THEME = {
  name: 'OnMe Showroom',
  headFontFace: 'Arial',
  bodyFontFace: 'Arial',
  colors: {
    dk1: '0E0F12', // graphite
    lt1: 'FFFFFF',
    dk2: '3B3D42', // secondary ink
    lt2: 'F4F4F2', // light surface
    accent1: '1D6B4C', // deep green (on light)
    accent2: '57BC8A', // green (on graphite)
    accent3: 'EBE7E2', // warm lit panel behind product photos
    accent4: '5A5D63', // muted ink
    accent5: 'B4232A', // cost / risk
    accent6: 'C9CACC', // muted on graphite
    hlink: '1D6B4C',
    folHlink: '165A3F',
  },
};
const HEX = THEME.colors;

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.333" × 7.5"
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = 'OnMe — pre-seed pitch';
pres.author = 'OnMe';
pres.company = 'OnMe';
const C = pres.SchemeColor;

const W = 13.333;
const M = 0.6; // outer margin
const CW = W - 2 * M; // content width

// ---------- Layouts ----------
const footer = (dark) => [
  { text: { text: 'OnMe · Pre-seed · Draft', options: { x: M, y: 7.02, w: 6, h: 0.3, fontSize: 10, color: dark ? C.accent6 : C.accent4, margin: 0 } } },
];
pres.defineSlideMaster({
  title: 'ONME_LIGHT',
  background: { color: C.background2 },
  objects: [
    ...footer(false),
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 0.42, w: CW, h: 0.9, fontSize: 32, bold: true, color: C.text1, valign: 'top', margin: 0 }, text: '' } },
  ],
  slideNumber: { x: W - M - 0.6, y: 7.02, w: 0.6, h: 0.3, fontSize: 10, color: C.accent4, align: 'right' },
});
pres.defineSlideMaster({
  title: 'ONME_DARK',
  background: { color: C.text1 },
  objects: [
    ...footer(true),
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 0.42, w: CW, h: 0.9, fontSize: 32, bold: true, color: C.background1, valign: 'top', margin: 0 }, text: '' } },
  ],
  slideNumber: { x: W - M - 0.6, y: 7.02, w: 0.6, h: 0.3, fontSize: 10, color: C.accent6, align: 'right' },
});
pres.defineSlideMaster({ title: 'ONME_COVER', background: { color: C.text1 }, objects: [] });

// ---------- Helpers ----------
const text = (slide, t, o) => slide.addText(t, { isTextBox: true, margin: 0, fontSize: 16, color: C.text1, valign: 'top', ...o });
const panel = (slide, o) => slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { rectRadius: 0.12, fill: { color: C.accent3 }, line: { color: C.accent3 }, ...o });
const card = (slide, o) => slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
  rectRadius: 0.12, fill: { color: C.background1 }, line: { color: 'E4E4E1', width: 0.75 },
  shadow: { type: 'outer', color: '0E0F12', opacity: 0.08, blur: 8, offset: 2, angle: 90 }, ...o,
});
// Fit an image of aspect (w/h) centred inside a box.
const fitImage = (slide, file, aspect, box, extra = {}) => {
  let w = box.w, h = box.w / aspect;
  if (h > box.h) { h = box.h; w = h * aspect; }
  slide.addImage({ path: IMG(file), x: box.x + (box.w - w) / 2, y: box.y + (box.h - h) / 2, w, h, ...extra });
};
const chip = (slide, label, x, y, w, dark) => {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 0.34, rectRadius: 0.17, fill: { color: dark ? C.text1 : C.background1 }, line: { color: dark ? C.text1 : 'CDCDC8', width: 0.75 } });
  text(slide, label, { x, y, w, h: 0.34, fontSize: 11, bold: true, align: 'center', valign: 'middle', color: dark ? C.background1 : C.text1 });
};
const arrow = (slide, x, y, w) => slide.addShape(pres.shapes.LINE, { x, y, w, h: 0, line: { color: C.accent4, width: 1.5, endArrowType: 'triangle' } });
const bullets = (items, o = {}) => items.map((t, i) => ({ text: t, options: { bullet: { indent: 18 }, paraSpaceAfter: 8, breakLine: i < items.length - 1, ...o } }));
const source = (slide, t, dark) => text(slide, t, { x: M, y: 6.55, w: CW, h: 0.4, fontSize: 10, color: dark ? C.accent6 : C.accent4, valign: 'bottom' });

const ASPECT = { phone: 900 / 1948, worn: 900 / 1200, flat: 700 / 1065, studio: 2000 / 1265, home: 2880 / 1800 };

// ---------- 1. Cover ----------
pres.addSection({ title: 'Opening' });
let s = pres.addSlide({ masterName: 'ONME_COVER', sectionTitle: 'Opening' });
text(s, 'OnMe', { x: M, y: 0.7, w: 6, h: 0.5, fontSize: 22, bold: true, color: C.accent2 });
text(s, 'Let shoppers see it on before they DM', { x: M, y: 1.75, w: 6.9, h: 2.4, fontSize: 46, bold: true, color: C.background1, fit: 'none' });
text(s, 'Virtual try-on links for India’s Instagram and WhatsApp boutiques', { x: M, y: 4.3, w: 6.4, h: 0.9, fontSize: 20, color: C.accent6 });
text(s, '[Your name] · Founder · [Month 2026] · Pre-seed', { x: M, y: 6.45, w: 6.5, h: 0.4, fontSize: 14, color: C.accent6 });
panel(s, { x: 8.25, y: 0.6, w: 4.48, h: 6.3 });
fitImage(s, 'worn.png', ASPECT.worn, { x: 8.45, y: 0.8, w: 4.08, h: 5.9 }, { altText: 'Demo kurta shown worn, labelled AI preview' });
chip(s, 'AI preview · demo', 10.98, 6.35, 1.6, true);
s.addNotes(`Hi, I'm [name], and I'm building OnMe.

OnMe lets a boutique's shoppers see any piece worn before they message, and turns that moment into a ready-written order in the seller's WhatsApp.

I'll take about ten minutes: the problem, what we've built, how it makes money, what we still have to prove, and what we're raising for.`);

// ---------- 2. The moment ----------
s = pres.addSlide({ masterName: 'ONME_LIGHT', sectionTitle: 'Opening' });
s.addText('11:40 pm. Thirty DMs. One question', { placeholder: 'title' });
const msgs = ['How will it look on me?', 'Price?', 'Size chart?', 'Is M available?'];
msgs.forEach((m, i) => {
  const y = 1.75 + i * 0.95, w = i === 0 ? 4.4 : 2.9;
  card(s, { x: M, y, w, h: 0.7 });
  text(s, m, { x: M + 0.25, y, w: w - 0.5, h: 0.7, fontSize: 18, bold: i === 0, valign: 'middle' });
});
text(s, 'Typical messages a boutique gets every evening (illustrative)', { x: M, y: 5.6, w: 5.4, h: 0.4, fontSize: 12, color: C.accent4 });
panel(s, { x: 6.6, y: 1.55, w: 6.13, h: 4.75 });
text(s, 'A flat photo can’t answer the first one.', { x: 7.0, y: 1.95, w: 5.4, h: 1.8, fontSize: 30, bold: true });
text(s, 'So shoppers hesitate, or buy blind and send it back. The seller spends the evening in DMs, mostly for one sale.', { x: 7.0, y: 3.9, w: 5.3, h: 1.6, fontSize: 18, color: C.text2 });
s.addNotes(`Picture a boutique owner in Jaipur. Call her Riya. She's an illustrative composite, not a customer. She designs kurtas, shoots them on her phone, and sells only through Instagram and WhatsApp.

It's 11:40 at night and she's still answering: How will it look on me? Price? Size chart? Is M available?

Her photos are honest. But a kurta on a hanger can't answer the first question. So people hesitate, or they buy blind and send it back.`);

// ---------- 3. Problem in numbers ----------
pres.addSection({ title: 'Problem' });
s = pres.addSlide({ masterName: 'ONME_LIGHT', sectionTitle: 'Problem' });
s.addText('Not seeing it worn costs sales', { placeholder: 'title' });
const stats = [
  ['25–40%', 'Online fashion return rate in India, across industry sources'],
  ['40%+', 'of apparel and footwear returns are about size'],
  ['~5M', 'Indian small businesses sell online, out of 65M+'],
];
stats.forEach(([big, label], i) => {
  const x = M + i * 4.13;
  card(s, { x, y: 1.75, w: 3.83, h: 3.9 });
  text(s, big, { x: x + 0.35, y: 2.15, w: 3.3, h: 1.2, fontSize: 52, bold: true, color: i < 2 ? C.accent5 : C.accent1 });
  text(s, label, { x: x + 0.35, y: 3.65, w: 3.15, h: 1.6, fontSize: 18, color: C.text2 });
});
source(s, 'Sources: returns, Return Prime study via India Retailing (Aug 2024), DFU Publications (2025); size share, Return Prime via India Retailing; SMBs, Meta & Bain report via TechCrunch (Sep 2024). Ranges vary by source.');
s.addNotes(`That question is expensive.

Industry sources put online fashion returns in India somewhere between 25 and 40 percent. Sources vary, so I'm giving you the range, not a single number.

One study found more than 40 percent of apparel and footwear returns are about size.

And there are about five million small businesses in India selling online, many of them exactly like Riya: Instagram in front, WhatsApp behind.`);

// ---------- 4. Solution ----------
pres.addSection({ title: 'Product' });
s = pres.addSlide({ masterName: 'ONME_LIGHT', sectionTitle: 'Product' });
s.addText('Photo in, worn preview out, order in the chat', { placeholder: 'title' });
const colW = 3.55, gap = 0.74;
const cols = [M, M + colW + gap, M + 2 * (colW + gap)];
panel(s, { x: cols[0], y: 1.6, w: colW, h: 3.9 });
fitImage(s, 'flat.png', ASPECT.flat, { x: cols[0] + 0.3, y: 1.8, w: colW - 0.6, h: 3.5 }, { altText: 'Demo kurta, flat product photo' });
panel(s, { x: cols[1], y: 1.6, w: colW, h: 3.9 });
fitImage(s, 'worn.png', ASPECT.worn, { x: cols[1] + 0.15, y: 1.75, w: colW - 0.3, h: 3.6 }, { altText: 'Same kurta shown worn, AI preview' });
chip(s, 'AI preview', cols[1] + colW - 1.35, 1.8, 1.15, true);
panel(s, { x: cols[2], y: 1.6, w: colW, h: 3.9 });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cols[2] + 0.3, y: 2.55, w: colW - 0.6, h: 1.85, rectRadius: 0.15, fill: { color: C.background1 }, line: { color: 'CDCDC8', width: 0.75 } });
text(s, 'Hi Silk & Story! I’d like to buy “Rose Anarkali Kurta” in size M (₹1,899). Is it available?', { x: cols[2] + 0.5, y: 2.72, w: colW - 1.0, h: 1.55, fontSize: 15 });
text(s, 'Sent to your WhatsApp', { x: cols[2] + 0.3, y: 4.5, w: colW - 0.6, h: 0.35, fontSize: 12, bold: true, color: C.accent1 });
arrow(s, cols[0] + colW + 0.12, 3.55, gap - 0.24);
arrow(s, cols[1] + colW + 0.12, 3.55, gap - 0.24);
[['Your photo', 'The flat shot the seller already has. No photoshoot.'],
 ['What the shopper sees', 'The same piece, worn. Labelled “AI preview”, every time.'],
 ['What lands in your chat', 'Piece, size and price, already written. One tap.']].forEach(([h, b], i) => {
  text(s, h, { x: cols[i], y: 5.7, w: colW, h: 0.4, fontSize: 18, bold: true });
  text(s, b, { x: cols[i], y: 6.1, w: colW, h: 0.7, fontSize: 14, color: C.text2 });
});
s.addNotes(`OnMe is a try-on link that lives exactly where these sellers already work.

The seller uploads the photo they already have. The shopper taps it and sees the same piece worn, on the boutique's model or on their own photo, always labelled as an AI preview.

Then they pick a size and tap once, and the seller's WhatsApp opens with the piece, the size and the price already written. The sale happens the way it always has, just without the thirty questions.

These images are our demo artwork, not a real boutique's photos.`);

// ---------- 5. Product today ----------
s = pres.addSlide({ masterName: 'ONME_LIGHT', sectionTitle: 'Product' });
s.addText('Built and working today', { placeholder: 'title' });
panel(s, { x: M, y: 1.55, w: 5.2, h: 4.55 });
fitImage(s, 'shop.png', ASPECT.phone, { x: M + 0.35, y: 1.75, w: 2.15, h: 4.15 }, { altText: 'Shopper page on a phone' });
fitImage(s, 'tryon.png', ASPECT.phone, { x: M + 2.7, y: 1.75, w: 2.15, h: 4.15 }, { altText: 'Try-on sheet on a phone with size and Message to buy' });
panel(s, { x: 6.1, y: 1.55, w: 6.63, h: 4.55 });
fitImage(s, 'studio.png', ASPECT.studio, { x: 6.35, y: 1.8, w: 6.13, h: 3.6 }, { altText: 'Seller studio catalogue' });
text(s, 'Seller studio: catalogue, models, share link and QR, stats', { x: 6.35, y: 5.55, w: 6.13, h: 0.4, fontSize: 13, color: C.text2 });
text(s, [
  { text: 'For shoppers: ', options: { bold: true } }, { text: 'opens inside Instagram and WhatsApp, no app or sign-up.   ' },
  { text: 'For sellers: ', options: { bold: true } }, { text: 'about 10 minutes to add pieces, pick a model and share one link.' },
], { x: M, y: 6.25, w: CW, h: 0.7, fontSize: 14, color: C.text1 });
s.addNotes(`This isn't a mock-up. It's built and tested end to end.

On the left is the shopper's side: it opens right inside Instagram or WhatsApp, with no app and no sign-up. Tap a piece, see it worn, pick a size, message the shop.

On the right is the seller's studio: add pieces in bulk, set up a model, get a link, a bio line and a QR code, and see which pieces get tried on and tapped to buy. Setting up takes about ten minutes.`);

// ---------- 6. Why now ----------
s = pres.addSlide({ masterName: 'ONME_DARK', sectionTitle: 'Product' });
s.addText('Why now', { placeholder: 'title' });
[['Try-on is finally affordable', 'Generative try-on is an API call: US$0.075 an image on demand, US$0.049 at volume.'],
 ['Indian commerce runs in chat', 'India is Instagram’s largest market. Buyers browse on Instagram and close on WhatsApp.'],
 ['Boutiques can’t afford shoots', 'No photographer, no website. Their tools are a bio link and a chat, so that’s where we live.']].forEach(([h, b], i) => {
  const x = M + i * 4.13;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.7, w: 3.83, h: 3.9, rectRadius: 0.12, fill: { color: '17181B' }, line: { color: '2A2C30', width: 0.75 } });
  text(s, h, { x: x + 0.35, y: 2.05, w: 3.2, h: 1.2, fontSize: 22, bold: true, color: C.background1 });
  text(s, b, { x: x + 0.35, y: 3.5, w: 3.15, h: 1.9, fontSize: 17, color: C.accent6 });
});
source(s, 'Sources: FASHN API pricing (help.fashn.ai, checked Oct 2026); Instagram India users, Inc42 (Jan 2025).', true);
s.addNotes(`Why now? Three things changed.

One: try-on became an API call. Our provider charges about seven and a half US cents an image on demand, and under five cents at volume. A few years ago a boutique simply couldn't buy this.

Two: Indian commerce already runs in chat. India is Instagram's largest market, and buyers browse on Instagram and close on WhatsApp.

Three: boutiques still can't afford photoshoots or websites. So instead of asking them to change, we fit into the bio link and the chat they already use.`);

// ---------- 7. Business model ----------
pres.addSection({ title: 'Business' });
s = pres.addSlide({ masterName: 'ONME_LIGHT', sectionTitle: 'Business' });
s.addText('Sellers pay a monthly subscription', { placeholder: 'title' });
const plans = [
  ['Free trial', '₹0', ['25 try-on looks to test with real shoppers']],
  ['Starter', '₹999', ['150 new looks a month, up to 50 on own photos', 'Unlimited reused looks', 'Up to 500 pieces, 12 models', 'Shop link, QR code, stats']],
  ['Growth', '₹2,499', ['400 new looks a month, up to 150 on own photos', 'Everything in Starter', 'Priority support on WhatsApp']],
];
plans.forEach(([name, price, items], i) => {
  const x = M + i * 2.95;
  card(s, { x, y: 1.6, w: 2.75, h: 4.55 });
  text(s, name, { x: x + 0.3, y: 1.85, w: 2.2, h: 0.4, fontSize: 18, bold: true });
  text(s, price, { x: x + 0.3, y: 2.3, w: 2.25, h: 0.6, fontSize: 28, bold: true, color: C.accent1 });
  text(s, i === 0 ? 'to start' : 'per month', { x: x + 0.3, y: 2.92, w: 2.2, h: 0.35, fontSize: 13, color: C.accent4 });
  text(s, bullets(items), { x: x + 0.3, y: 3.45, w: 2.2, h: 2.55, fontSize: 14, color: C.text2 });
});
panel(s, { x: 9.55, y: 1.6, w: 3.18, h: 4.55 });
text(s, 'Why it scales', { x: 9.85, y: 1.85, w: 2.6, h: 0.4, fontSize: 18, bold: true });
text(s, 'Each look is made once per piece and model, then reused free for every shopper.', { x: 9.85, y: 2.35, w: 2.6, h: 1.8, fontSize: 16 });
text(s, 'Cost follows the seller’s new stock, not their traffic.', { x: 9.85, y: 4.25, w: 2.6, h: 1.2, fontSize: 16, bold: true, color: C.accent1 });
source(s, 'Prices exclude GST; cancel any time. Allowances are sized so a shop at full use still roughly covers its AI cost (next slide).');
s.addNotes(`The business is a simple monthly subscription. Every shop starts with 25 free try-on looks. Starter is 999 rupees a month for 150 new looks; Growth is 2,499 for 400. Reused looks are always unlimited.

The important idea is on the right. We make each look once, per piece and per model, and then every shopper after that sees it for free. So our cost follows the seller's new stock, not how many people visit their shop. A viral reel doesn't produce a surprise bill.`);

// ---------- 8. Unit economics ----------
s = pres.addSlide({ masterName: 'ONME_LIGHT', sectionTitle: 'Business' });
s.addText('Starter covers its AI cost, even at full use', { placeholder: 'title' });
// On-demand cost per new look: US$0.075 × ₹85 = ₹6.375.
const usageLabels = ['Light shop\n50 new looks', 'Typical\n100 new looks', 'Full allowance\n150 new looks'];
s.addChart(pres.charts.BAR, [
  { name: 'Revenue (Starter)', labels: usageLabels, values: [999, 999, 999] },
  { name: 'AI cost (on demand)', labels: usageLabels, values: [319, 638, 956] },
], {
  x: M, y: 1.5, w: 7.4, h: 4.9, barDir: 'col', barGrouping: 'clustered', barGapWidthPct: 60,
  chartColors: [HEX.accent1, HEX.accent5],
  showTitle: true, title: 'Starter shop per month, ₹ (AI cost only)', titleFontSize: 14, titleColor: HEX.dk1, titleFontFace: '+mn-lt',
  showValue: true, dataLabelPosition: 'outEnd', dataLabelFontSize: 11, dataLabelColor: HEX.dk2, dataLabelFormatCode: '₹#,##0', dataLabelFontFace: '+mn-lt',
  catAxisLabelColor: HEX.accent4, catAxisLabelFontSize: 11, catAxisLabelFontFace: '+mn-lt',
  valAxisLabelColor: HEX.accent4, valAxisLabelFontSize: 10, valAxisLabelFormatCode: '₹#,##0', valAxisLabelFontFace: '+mn-lt',
  valGridLine: { color: 'E4E4E1', size: 0.5 }, catGridLine: { style: 'none' },
  showLegend: true, legendPos: 'b', legendFontSize: 11, legendColor: HEX.dk2, legendFontFace: '+mn-lt',
});
card(s, { x: 8.35, y: 1.5, w: 4.38, h: 4.9 });
[[ '≈ ₹6.4', 'AI cost per new look on demand (≈ ₹4.1 at volume)', C.text1 ],
 [ '≈ 36%', 'AI-only margin for a typical shop; ≈ 58% at volume pricing', C.accent1 ]].forEach(([big, label, col], i) => {
  const y = 1.8 + i * 1.45;
  text(s, big, { x: 8.65, y, w: 3.8, h: 0.6, fontSize: 30, bold: true, color: col });
  text(s, label, { x: 8.65, y: y + 0.62, w: 3.8, h: 0.75, fontSize: 14, color: C.text2 });
});
text(s, [{ text: 'Own photos metered: ', options: { bold: true, color: C.accent1 } }, { text: 'shopper photos are never stored, so those looks are always new. They have their own ceiling: 50 on Starter, 150 on Growth.' }], { x: 8.65, y: 4.75, w: 3.8, h: 1.45, fontSize: 14, color: C.text2 });
source(s, 'FASHN tryon-v1.6: 1 credit per image, US$0.075 on demand, US$0.0488 at Tier III. ₹85/US$ planning rate. Excludes hosting, payments and support. Usage levels are illustrative. Growth at full use (400) is about break-even on demand, ≈ 34% margin at volume.');
s.addNotes(`I want to be straight about the economics, because this is where AI products usually break.

A new look costs us about 6.4 rupees on demand, and about 4.1 at volume pricing. A typical boutique adding about fifty pieces a month, shown on two models, creates around a hundred new looks. That's about 640 rupees of AI against 999 of revenue: roughly a 36 percent margin on AI alone, and about 58 percent at volume pricing.

We sized the allowances so the worst case is safe. Starter includes 150 new looks: even a shop that uses every one costs us about 960 rupees, just under what it pays. Growth includes 400, which is about break-even at full use on demand and a healthy margin at volume pricing. Reused looks stay unlimited, because they cost us nothing.

Own-photo try-ons are the one cost that grows with traffic, because we never store shopper photos, so every one is new. They're metered with their own ceiling inside the allowance, so a busy shop can never burn its stock budget on selfies.`);

// ---------- 9. Market ----------
pres.addSection({ title: 'Market' });
s = pres.addSlide({ masterName: 'ONME_LIGHT', sectionTitle: 'Market' });
s.addText('A big, fragmented market with no fitting room', { placeholder: 'title' });
card(s, { x: M, y: 1.55, w: 5.6, h: 2.15 });
text(s, '~5M', { x: M + 0.35, y: 1.8, w: 2.2, h: 1.0, fontSize: 48, bold: true, color: C.accent1 });
text(s, 'Indian small and medium businesses already sell online', { x: M + 2.6, y: 1.95, w: 2.75, h: 1.4, fontSize: 16, color: C.text2 });
card(s, { x: M, y: 3.95, w: 5.6, h: 2.45 });
text(s, 'US$14B–54B', { x: M + 0.35, y: 4.2, w: 5.0, h: 0.9, fontSize: 40, bold: true, color: C.accent1 });
text(s, 'India’s social-commerce market in the early 2030s. Analysts disagree widely; we use the range, not one number.', { x: M + 0.35, y: 5.1, w: 5.0, h: 1.1, fontSize: 15, color: C.text2 });
panel(s, { x: 6.55, y: 1.55, w: 6.18, h: 4.85 });
text(s, 'Bottom-up: what Starter subscriptions alone add up to', { x: 6.9, y: 1.8, w: 5.5, h: 0.7, fontSize: 17, bold: true });
const rows = [['Paying boutiques', 'Annual revenue', '≈ US$'], ['10,000', '₹12 crore', '1.4M'], ['50,000', '₹60 crore', '7.1M'], ['100,000', '₹120 crore', '14.1M']];
s.addTable(rows.map((r, ri) => r.map((cell) => ({ text: cell, options: { bold: ri === 0, fontSize: ri === 0 ? 13 : 18, color: ri === 0 ? HEX.accent4 : HEX.dk1, fill: { color: HEX.lt1 }, border: [{ type: 'none' }, { type: 'none' }, { type: 'solid', color: 'E4E4E1', pt: 0.75 }, { type: 'none' }] } }))),
  { x: 6.9, y: 2.65, w: 5.5, colW: [2.0, 2.0, 1.5], rowH: 0.62, margin: 0.08 });
text(s, 'Illustrative scenarios at ₹999/month, not forecasts. 10,000 shops is 0.2% of the ~5M businesses selling online.', { x: 6.9, y: 5.4, w: 5.5, h: 0.9, fontSize: 13, color: C.accent4 });
source(s, 'Sources: SMBs, Meta & Bain via TechCrunch (Sep 2024); market, ResearchAndMarkets US$13.76B by 2030 and IMARC US$54.3B by 2033. ₹85/US$.');
s.addNotes(`How big can this be?

Top-down, analysts put India's social-commerce market somewhere between 14 and 54 billion US dollars in the early 2030s. They disagree a lot, so I'm showing you the range rather than picking the flattering number.

The number I trust more is bottom-up. About five million Indian small businesses already sell online. If just ten thousand boutiques paid for Starter, that's about twelve crore rupees a year, around 1.4 million US dollars. That's 0.2 percent of the businesses already selling online. Fifty thousand boutiques is about sixty crore. These are scenarios, not forecasts.`);

// ---------- 10. Competition ----------
s = pres.addSlide({ masterName: 'ONME_LIGHT', sectionTitle: 'Market' });
s.addText('Try-on exists, but not for chat sellers', { placeholder: 'title' });
const gx = 2.0, gy = 1.6, gw = 7.4, gh = 4.5;
s.addShape(pres.shapes.RECTANGLE, { x: gx, y: gy, w: gw, h: gh, fill: { color: C.background1 }, line: { color: 'E4E4E1', width: 0.75 } });
s.addShape(pres.shapes.LINE, { x: gx + gw / 2, y: gy, w: 0, h: gh, line: { color: 'CDCDC8', width: 1 } });
s.addShape(pres.shapes.LINE, { x: gx, y: gy + gh / 2, w: gw, h: 0, line: { color: 'CDCDC8', width: 1 } });
text(s, 'Shows the piece worn', { x: M, y: gy + 0.1, w: 1.25, h: 0.9, fontSize: 12, bold: true, color: C.accent4 });
text(s, 'Catalogue only', { x: M, y: gy + gh - 0.7, w: 1.25, h: 0.6, fontSize: 12, bold: true, color: C.accent4 });
text(s, 'Built for brands and marketplaces', { x: gx, y: gy + gh + 0.08, w: 3.6, h: 0.35, fontSize: 12, bold: true, color: C.accent4 });
text(s, 'Built for small chat sellers', { x: gx + gw - 3.0, y: gy + gh + 0.08, w: 3.0, h: 0.35, fontSize: 12, bold: true, color: C.accent4, align: 'right' });
text(s, 'Google (Search, Shopping)\nAza Fashions (own catalogue)\nAlphaBake · VEXA\nTryonora (Shopify)', { x: gx + 0.35, y: gy + 0.3, w: 3.2, h: 1.75, fontSize: 15, color: C.text2 });
text(s, 'Dukaan\nBikayi', { x: gx + gw / 2 + 0.35, y: gy + gh / 2 + 0.35, w: 3.0, h: 1.0, fontSize: 16, color: C.text2 });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: gx + gw / 2 + 0.35, y: gy + 0.4, w: 2.4, h: 0.75, rectRadius: 0.12, fill: { color: C.accent1 }, line: { color: C.accent1 } });
text(s, 'OnMe', { x: gx + gw / 2 + 0.35, y: gy + 0.4, w: 2.4, h: 0.75, fontSize: 22, bold: true, color: C.background1, align: 'center', valign: 'middle' });
card(s, { x: 9.85, y: 1.6, w: 2.88, h: 4.5 });
text(s, 'Our edge', { x: 10.1, y: 1.9, w: 2.4, h: 0.4, fontSize: 18, bold: true });
text(s, bullets(['No website needed: a bio link', 'Orders arrive in WhatsApp', 'Reuse cache keeps cost per shopper low', 'Built for Indian ethnic wear sellers']), { x: 10.1, y: 2.45, w: 2.45, h: 3.7, fontSize: 14, color: C.text2 });
source(s, 'Positions are our reading of each product’s public positioning (2025–26), not a feature audit. Google: India launch Dec 2025. Aza: May 2026. FASHN, our AI provider, also sells its own consumer app.');
s.addNotes(`Try-on itself isn't new, and it's arrived in India. Google launched virtual try-on for clothes in India in December 2025, on product listings in Search and Shopping. Aza Fashions launched its own try-on for its designer catalogue in May 2026. Companies like AlphaBake, VEXA and Tryonora sell it to brands, Shopify stores and marketplaces.

That's good news for us: shoppers are learning to expect it. But all of them need a catalogue with product listings on a website, and a boutique that sells through a bio link and a chat has neither.

And there are good tools for small sellers, like Dukaan and Bikayi, that turn a catalogue into a store link. But they show the photo, not the piece worn.

Nobody is in the top-right: try-on built for sellers whose whole business is a bio link and a chat. That's us. And because we reuse looks, our cost per shopper stays low even as traffic grows.`);

// ---------- 11. Win / prove ----------
s = pres.addSlide({ masterName: 'ONME_LIGHT', sectionTitle: 'Market' });
s.addText('Why we can win, and what we must prove', { placeholder: 'title' });
card(s, { x: M, y: 1.55, w: 5.9, h: 4.3 });
text(s, 'Why we can win', { x: M + 0.35, y: 1.85, w: 5.2, h: 0.45, fontSize: 20, bold: true, color: C.accent1 });
text(s, bullets(['Fits the existing habit: bio link in, WhatsApp order out', 'Cost follows stock, not traffic (reuse cache + five spending caps)', 'Privacy by design: consent, no stored photos, results deleted within the hour', 'AI provider sits behind one interface, so we can switch or blend providers']), { x: M + 0.35, y: 2.5, w: 5.2, h: 3.2, fontSize: 18, color: C.text2 });
panel(s, { x: 6.83, y: 1.55, w: 5.9, h: 4.3 });
text(s, 'What we must still prove', { x: 7.18, y: 1.85, w: 5.2, h: 0.45, fontSize: 20, bold: true, color: C.accent5 });
text(s, bullets(['Shoppers use try-on and it lifts “buy” taps', 'AI quality on sarees, dupattas and lehengas', 'Cost to bring a boutique on board', 'Trial → paid conversion at ₹999']), { x: 7.18, y: 2.5, w: 5.2, h: 3.2, fontSize: 18, color: C.text1 });
s.addNotes(`Here's why I think we can win, and, just as honestly, what we haven't proved yet.

We fit an existing habit instead of asking for a new one. Our cost follows stock, not traffic. Privacy is built in, which matters under India's data protection law. And the AI provider sits behind one interface, so we're not locked in.

What we must still prove: that shoppers actually use try-on and it lifts buy taps; that the AI handles sarees, dupattas and lehengas well; what it costs to bring a boutique on board; and that boutiques pay after the free trial. The pilot is designed to answer exactly these four.`);

// ---------- 12. Where we are ----------
pres.addSection({ title: 'Plan' });
s = pres.addSlide({ masterName: 'ONME_LIGHT', sectionTitle: 'Plan' });
s.addText('Product built. Evidence is next', { placeholder: 'title' });
card(s, { x: M, y: 1.55, w: 6.0, h: 4.85 });
text(s, 'Built and tested', { x: M + 0.35, y: 1.85, w: 5.3, h: 0.45, fontSize: 20, bold: true, color: C.accent1 });
text(s, bullets(['Shopper page, try-on, size, “Message to buy”', 'Seller studio: catalogue, bulk upload, models, share, stats', 'Live AI integration (FASHN), with a free demo mode', 'Plans, card/UPI subscriptions (Razorpay), password reset', 'Spending caps, privacy controls, two security reviews', '130+ automated tests + 27-step real-browser journey check']), { x: M + 0.35, y: 2.45, w: 5.3, h: 3.8, fontSize: 16, color: C.text2 });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.93, y: 1.55, w: 5.8, h: 4.85, rectRadius: 0.12, fill: { color: C.background2 }, line: { color: C.accent4, width: 1.25, dashType: 'dash' } });
text(s, 'Traction', { x: 7.28, y: 1.85, w: 5.1, h: 0.45, fontSize: 20, bold: true });
text(s, '[Add pilot results here]\n\n· Boutiques live: [ ]\n· Try-ons per visit: [ ]\n· Buy taps per try-on: [ ]\n· DMs per order, before → after: [ ]\n· Trial → paid: [ ]', { x: 7.28, y: 2.45, w: 5.1, h: 3.8, fontSize: 16, color: C.accent4 });
s.addNotes(`Where are we? The product is built and tested end to end, including the real AI integration, spending caps and privacy controls. Sellers can subscribe and pay by card or UPI. It's had two security reviews and has over 130 automated tests.

What we don't have yet is traction, and I'd rather leave that box honestly empty than fill it with projections. [If you've run the pilot by the time you pitch, replace this with your numbers. This slide will decide most conversations.]`);

// ---------- 13. Next 90 days ----------
s = pres.addSlide({ masterName: 'ONME_LIGHT', sectionTitle: 'Plan' });
s.addText('The next 90 days', { placeholder: 'title' });
const steps = [
  ['Weeks 1–2', 'Switch on Razorpay; lawyer review of privacy policy and terms; saree tests', 'Ready to charge, legally'],
  ['Weeks 2–8', 'Free pilot with 15–20 boutiques on their real photos', 'Try-on and buy-tap rates'],
  ['Weeks 6–10', 'Switch the pilot to paid Starter', 'Trial → paid conversion'],
  ['Weeks 8–12', 'Two acquisition tests: seller-to-seller links, a wholesale hub', 'Cost per active boutique'],
];
const sw = 2.83;
s.addShape(pres.shapes.LINE, { x: M + 0.2, y: 2.05, w: CW - 0.4, h: 0, line: { color: 'CDCDC8', width: 1.5 } });
steps.forEach(([when, what, proves], i) => {
  const x = M + i * (sw + 0.27);
  s.addShape(pres.shapes.OVAL, { x: x + 0.05, y: 1.88, w: 0.34, h: 0.34, fill: { color: C.accent1 }, line: { color: C.accent1 } });
  text(s, when, { x, y: 2.4, w: sw, h: 0.45, fontSize: 18, bold: true });
  card(s, { x, y: 2.95, w: sw, h: 2.95 });
  text(s, what, { x: x + 0.25, y: 3.2, w: sw - 0.5, h: 1.5, fontSize: 16 });
  text(s, [{ text: 'Proves: ', options: { bold: true, color: C.accent1 } }, { text: proves }], { x: x + 0.25, y: 4.75, w: sw - 0.5, h: 1.0, fontSize: 14, color: C.text2 });
});
s.addNotes(`Here's exactly what the next ninety days look like.

First two weeks: the allowances are already re-set and payments are built, so this is switching Razorpay on, getting a lawyer to review the privacy policy and terms we've drafted, and testing sarees and dupattas with our AI provider.

Weeks two to eight: a free pilot with fifteen to twenty boutiques using their real photos, measuring try-on and buy-tap rates.

Weeks six to ten: switch them to paid Starter. That gives us real willingness to pay.

And weeks eight to twelve: two acquisition experiments, links spreading seller to seller and a partnership with a wholesale hub, so we know what a boutique costs to win.`);

// ---------- 14. Team ----------
s = pres.addSlide({ masterName: 'ONME_LIGHT', sectionTitle: 'Plan' });
s.addText('Team', { placeholder: 'title' });
[['[Your name]', 'Founder · [role]', '[One line: why you are the person to build this — e.g. your link to boutiques, commerce or product.]'],
 ['[Co-founder]', '[role]', '[What they bring. Or an advisor.]'],
 ['First hire', '[role]', '[e.g. seller success lead in a boutique hub.]']].forEach(([n, r, why], i) => {
  const x = M + i * 4.13;
  card(s, { x, y: 1.6, w: 3.83, h: 4.8 });
  s.addShape(pres.shapes.OVAL, { x: x + 0.35, y: 1.95, w: 1.1, h: 1.1, fill: { color: C.text1 }, line: { color: C.text1 } });
  text(s, n, { x: x + 0.35, y: 3.3, w: 3.15, h: 0.5, fontSize: 20, bold: true });
  text(s, r, { x: x + 0.35, y: 3.85, w: 3.15, h: 0.4, fontSize: 15, color: C.accent1 });
  text(s, why, { x: x + 0.35, y: 4.4, w: 3.15, h: 1.8, fontSize: 15, color: C.text2 });
});
s.addNotes(`[Talk about yourself here: why you, why this problem, your connection to boutiques or commerce. Keep it to three sentences, specific and personal.]

[Mention your co-founder or advisors, and the first person you'll hire with this money.]`);

// ---------- 15. Ask ----------
pres.addSection({ title: 'Close' });
s = pres.addSlide({ masterName: 'ONME_DARK', sectionTitle: 'Close' });
s.addText('The ask', { placeholder: 'title' });
text(s, '[₹ / US$ amount] pre-seed', { x: M, y: 1.65, w: 6.2, h: 0.75, fontSize: 30, bold: true, color: C.accent2 });
text(s, 'To turn a working product into proof and a repeatable way to reach boutiques.', { x: M, y: 2.65, w: 5.6, h: 1.3, fontSize: 20, color: C.background1 });
text(s, [{ text: 'Milestone it buys: ', options: { bold: true, color: C.background1 } }, { text: '[e.g. N paying boutiques and X% trial → paid] by [month].', options: { color: C.accent6 } }], { x: M, y: 4.4, w: 5.6, h: 1.3, fontSize: 17 });
const funds = [['Pilot and seller onboarding', '[ ]%'], ['Product: payments, compliance, saree support', '[ ]%'], ['AI credits and quality work', '[ ]%'], ['First acquisition channels', '[ ]%']];
funds.forEach(([what, pct], i) => {
  const y = 1.65 + i * 1.18;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.2, y, w: 5.53, h: 0.98, rectRadius: 0.1, fill: { color: '17181B' }, line: { color: '2A2C30', width: 0.75 } });
  text(s, what, { x: 7.5, y, w: 4.0, h: 0.98, fontSize: 17, color: C.background1, valign: 'middle' });
  text(s, pct, { x: 11.5, y, w: 1.0, h: 0.98, fontSize: 17, bold: true, color: C.accent2, valign: 'middle', align: 'right' });
});
s.addNotes(`So here's the ask. We're raising [amount] to turn a working product into proof.

It goes into four things: the pilot and getting boutiques on board, the product work that lets us charge (payments, legal pages, saree support), AI credits and quality, and our first acquisition channels.

What it buys is a milestone: [your milestone, for example a number of paying boutiques and a trial-to-paid rate] by [month]. That's the evidence for the next round.`);

// ---------- 16. Close ----------
s = pres.addSlide({ masterName: 'ONME_COVER', sectionTitle: 'Close' });
text(s, 'OnMe', { x: M, y: 0.7, w: 6, h: 0.5, fontSize: 22, bold: true, color: C.accent2 });
text(s, 'Every boutique deserves a fitting room', { x: M, y: 2.0, w: 7.0, h: 2.3, fontSize: 46, bold: true, color: C.background1 });
text(s, '[your name] · [email] · [phone]\nLive demo: [your domain]/demo', { x: M, y: 4.8, w: 6.8, h: 1.0, fontSize: 18, color: C.accent6 });
panel(s, { x: 8.25, y: 0.6, w: 4.48, h: 6.3 });
fitImage(s, 'tryon.png', ASPECT.phone, { x: 8.45, y: 0.8, w: 4.08, h: 5.9 }, { altText: 'The try-on screen with size and Message to buy' });
s.addNotes(`Big brands have fitting rooms, photoshoots and websites. Boutiques like Riya's have a bio link and a chat.

We think every boutique deserves a fitting room. OnMe puts one exactly where they already sell.

Thank you. I'd love to show you the live demo, and I'm happy to take questions.`);

// ---------- 17. Sources (appendix) ----------
pres.addSection({ title: 'Appendix' });
s = pres.addSlide({ masterName: 'ONME_LIGHT', sectionTitle: 'Appendix' });
s.addText('Sources', { placeholder: 'title' });
text(s, bullets([
  'Returns 25–40% and >40% about size: Return Prime study, reported by India Retailing, Aug 2024; DFU Publications, “The high cost of growth”, 2025. Ranges vary by source.',
  '~5M of 65M+ Indian SMBs sell online: Meta & Bain & Company report, reported by TechCrunch, Sep 2024.',
  'Instagram’s largest market: Inc42, Jan 2025 (sources disagree on the exact user count).',
  'Social commerce US$13.76B by 2030: ResearchAndMarkets / GlobeNewswire, May 2025. US$54.3B by 2033: IMARC Group.',
  'FASHN API: tryon-v1.6 = 1 credit per output; US$0.075/credit on demand, US$0.0488 at Tier III. help.fashn.ai, checked Oct 2026.',
  'Competitors: Google Virtual Apparel Try On in India (Google India blog, 3 Dec 2025); Aza Fashions “The Look. On You.” (Aza blog; Tribune India, May 2026); AlphaBake (ThePrint, May 2025), VEXA (Product Hunt), Tryonora (FASHN customer story), Dukaan and Bikayi (app listings, YourStory).',
  '₹85 per US$ is a planning rate. Riya is an illustrative composite, not a customer. Product images are demo artwork.',
], { paraSpaceAfter: 10 }), { x: M, y: 1.5, w: CW, h: 5.2, fontSize: 14, color: C.text2 });
s.addNotes('Appendix: keep this for questions about where the numbers come from.');

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log('wrote', OUT);
})();
