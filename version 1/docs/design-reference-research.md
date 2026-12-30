# Design reference research

Captured 13 December 2026 in Google Chrome 156 (headless), driven by Playwright. Screenshots are in `artifacts/visual-review/references/`, with one `<site>.json` of measured facts beside them. The capture script visited each home page a viewport at a time at 1440×900, opened one navigation panel, visited one product page, and repeated the home page at 390×844.

**Limits of this research**

- Stills only. Motion was not watched as video; animation counts come from `document.getAnimations()`.
- One navigation panel and one product page per site. Not every page or dropdown.
- The mobile menu was captured for Vercel, Stripe and Resend. It was not captured for Linear, Raycast or Framer (the script did not find their menu buttons), so those menus are **not inspected**.
- A few frames are blank or nearly black because scroll-triggered content had not drawn (`stripe-home-01`, `raycast-home-01`, `-02`).
- Framer's cookie banner stayed on screen; nothing was accepted.

## Measured at 1440px

| Site | Opened | Home height (px) | Words on home | Hero heading (size / weight) | Ground |
|---|---|---|---|---|---|
| Vercel | Yes | 5,930 | 178 | 64 / 400 | near-white |
| Linear | Yes | 8,819 | 543 | 44 / 590 | near-black |
| Stripe | Yes | 15,000 | 2,108 | 48 / 300 | white |
| Raycast | Yes (failed to load in the previous review) | 16,065 | 1,592 | 64 / 600 | near-black |
| Framer | Yes (failed to load in the previous review) | 12,438 | 939 | 54 / 500 | black |
| Resend | Yes | 13,385 | 2,255 | 96 / 400 (serif) | black |

## Vercel — https://vercel.com/

Inspected: home (hero to footer), Products panel, `/ai`, mobile home and menu. Screenshots: `vercel-*.png`.

- Observed: a hero of three parts in one row (claim, one large mark, three short lines) with a customer logo strip below. Very few words on the whole page.
- Observed: each following section is one heading, one large real product or customer screen that runs off the bottom edge, and a narrow column holding one sentence and a list of four feature names. The column changes side between sections.
- Observed: product page uses three bordered cells, each a small drawn mechanism (routing arcs, a command log, a file tree) above a two-line caption.
- Observed: mobile stacks the same order; screens stay large and are cropped instead of scaled down; the menu is a plain full screen list with the actions at the bottom.
- Principle: a feature list of names beside a big picture says more than paragraphs.
- For WOETECH: give a service section one sentence, three or four nouns, and a picture that bleeds. Crop on phones, do not shrink.
- Do not copy: the triangle-as-hero-art, monochrome light palette, Geist.

## Linear — https://linear.app/

Inspected: home, Product panel, `/agents`, mobile home. Screenshots: `linear-*.png`.

- Observed: left-aligned two-line heading at a modest 44px; the product window below it is larger than all the text and runs past the fold.
- Observed: section openings are two sentences in two text colours, one bright claim and one muted explanation, with no separate lead paragraph.
- Observed: features sit in cells divided by hairlines, not floating cards. Each cell is an interface fragment fading into the ground, with a bold noun and one line under it.
- Observed: the navigation panel groups links under Plan, Build, Review.
- Observed on mobile: interface fragments are cropped at the right edge and faded at the bottom.
- Principle: show a fragment, not a whole screen; hairlines give structure without boxes.
- For WOETECH: two-tone headings; a ruled grid of interface fragments for the eight services.
- Do not copy: the grey-on-near-black ground, the bright testimonial blocks, Inter.

## Stripe — https://stripe.com/

Inspected: home, Products panel, `/payments`, mobile home and menu. Screenshots: `stripe-*.png`.

- Observed: a bento of unequal tiles, each holding one product artefact (a checkout form, a card, a usage chart, a globe).
- Observed: a connected-node diagram explains integrations on a dark band.
- Observed: the page alternates light and dark bands to mark changes of subject.
- Observed: long (15,000px) but each screen holds a different kind of object, which is what keeps it from tiring.
- Observed: mobile menu lists sections with disclosure arrows and pins two actions at the bottom.
- Principle: variety of artefact matters more than variety of layout.
- For WOETECH: a form, a queue, a diagram, a log and a plan are different objects; rotate them.
- Do not copy: gradient waves and mesh colour (the design system forbids atmosphere gradients), statistics (WOETECH has none to publish), page length.

## Raycast — https://www.raycast.com/

Inspected: home (16 frames), `/core-features/ai`, mobile home. Screenshots: `raycast-*.png`. No dropdown: the navigation is flat.

- Observed: the keyboard is a recurring motif, from the feature section to the closing call to action.
- Observed: small labelled tiles each show one action with its real interface (snippet, hotkey, quicklink).
- Observed: a developer section uses numbered isometric line drawings in a ruled grid.
- Observed: much of the long page is dim; several frames read as empty while scrolling.
- Principle: one motif taken from the product ties a long page together.
- For WOETECH: the motif is the run: trigger, step, approval, result.
- Do not copy: glossy renders, red light streaks, 3D.

## Framer — https://www.framer.com/

Inspected: home, Solutions panel, `/ai`, mobile home. Screenshots: `framer-*.png`.

- Observed: the product's editor, with its agent side panel, is shown at near full width again and again.
- Observed: each capability tile is a working-looking readout (web vitals bars, locales list, branches).
- Observed: mobile turns tiles into a single ruled column, each tile keeping its readout.
- Principle: a readout with real labels explains a capability faster than a sentence about it.
- For WOETECH: "monitoring", "permissions", "audit" become readouts, labelled as examples.
- Do not copy: uptime and audience figures, showcase galleries (WOETECH has no published client work), motion-heavy sections.

## Resend — https://resend.com/

Inspected: home, Features panel, `/features/email-api`, mobile home and menu. Screenshots: `resend-*.png`.

- Observed: centred section openings, each with one large object above (an icon tile) and one working surface below (code with language tabs, an editor, a metrics table).
- Observed: a plain nine-item grid with small icons carries the dense facts without pretending they are features of equal weight to the showcases.
- Observed: log lines and HTTP responses are used as the illustration.
- Principle: show the output of the thing.
- For WOETECH: run logs and before/after records are honest illustrations.
- Do not copy: the serif display face, the 3D cube, testimonial wall.

## What this means for WOETECH

| Finding (seen on) | Rule for this site | Design system basis |
|---|---|---|
| The picture is bigger than the words (Vercel, Linear, Framer) | Every section leads with an interface or diagram; one sentence supports it | DESIGN-PRINCIPLES 3, 10 |
| Fragments beat full screens (Linear, Vercel) | On small screens show the one panel that matters, cropped | RESPONSIVE-SYSTEM |
| Ruled cells beat floating cards (Linear, Raycast, Framer) | Group with hairlines | ELEVATION-AND-SURFACES ("cards inside cards" is prohibited) |
| Change the kind of object (Stripe) | No two neighbouring sections use the same visual form | PATTERNS-AND-COMPOSITIONS |
| Names instead of paragraphs (Vercel) | Capabilities as short noun lists | CONTENT-DESIGN |
| One motif (Raycast) | The run with its approval gate | BRAND-APPLICATIONS "Imagery" |

Not adopted anywhere: atmosphere gradients, glows, glass, 3D, logo walls, testimonials, statistics, scroll-driven animation. Each is either prohibited by the design system or would require facts WOETECH has not supplied.
