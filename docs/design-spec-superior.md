# Design spec: reference "Superior" Framer template

Source: https://superior-template.framer.website/ (home page, seen at 1440 px on 11.12.2026; computed styles measured in the browser).
What carries over to WOA: the system (type, spacing, surfaces, components, layout rhythm). What does not: the template's logo, name, copy, UI mockup illustrations and photos.

## Mood
Quiet, light, product-like. White and very light grey surfaces, near-black text, one dark band at the very end. Large calm headings, lots of air between sections, soft rounded cards with a hairline edge instead of borders. Colour appears only in small accents.

## Grid
- Container 1200 px inside a 1280 px frame; centred.
- Section heads are centred, heading block max 600 px wide, intro text under it.
- Feature rows: 3 equal cards; alternating two-column rows (text left / visual right, then swapped), visual column about 55%.
- Bento grid for "features": one wide card (2/3) plus one narrow (1/3), then three equal.

## Type
- One family: Inter (Framer default). Weights 400 body, 500 UI, 600 headings and buttons. No 700+.
- H1 64 / 77 (1.2), weight 600, letter-spacing normal.
- H2 48 / 58 (1.2), weight 600.
- Lead under H1: 18 / 25; intro under H2: 17 / 24.
- Card title 14 / 17 weight 500; card text 14 / 21.
- Nav and buttons 15 / 21, weight 500 (nav) and 600 (buttons).
- Text colours: headings #020A0F, body #1E2124, secondary #47474F.

## Colour roles
- Page #FFFFFF; alternate section #F6F6F8; footer and closing band #020A0F.
- Card surface #FFFFFF with ring shadow `0 0 0 1px rgba(103,103,103,.08)` plus a soft drop shadow.
- Tinted card background #FAFAFA; dividers #E6E6EB.
- Accents only in tiny labels and charts (green, blue, orange, violet). For WOA: replace with the WOA gold as the single accent (assumption: keep one accent, per our design rules).

## Shape
- Buttons 44 px high, radius 12, padding 0 16 0 20, label plus a small chevron.
- Primary button near-black with `0 1px 4px rgba(0,0,0,.25)`; secondary white with hairline ring.
- Cards radius 16 (small) and 24 (large panels), visual frames radius 32.
- Pills radius 999.

## Spacing
- Section padding 96 px (grey sections) and up to 248 px (white feature rows): very airy.
- Heading to intro 16 px; intro to buttons 32-40 px; section head to content 64 px.
- Card padding 24-32 px; gap between cards 16-24 px.

## Components seen
1. Header: logo left, text links centre, primary button right; white, not sticky, 77 px.
2. Hero: centred H1 (2 lines), lead, two buttons, large product panel below.
3. Logo strip: "Trusted by" line plus greyscale logos.
4. Section head: centred H2 plus intro (the template puts a coloured pill label above; WOA rules forbid labels above headings, so it is left out).
5. Three feature cards with a visual on top, title, text, "Learn more" link.
6. Alternating text / visual rows.
7. Bento feature grid on grey.
8. Testimonials: 3-column masonry of white quote cards with avatar, name, role.
9. FAQ: centred head, one-column accordion rows with plus icon, hairline dividers.
10. Closing call to action: dark rounded panel inside the dark footer area (the template uses a soft gradient; WOA rules forbid gradients, so solid dark).
11. Footer: dark #020A0F, logo plus 4 link columns, bottom line with copyright.

## Motion (seen)
Sections fade and rise slightly on scroll; hero word blur-in. Assumption: keep the existing WOA motion, all off under reduced motion.

## Not visible, derived
Mobile layout (single column, H1 about 40 px, H2 about 32 px, section padding about 64 px), hover states (buttons darken, cards lift by shadow).
