# UI/UX visual audit

> Written before the version 2 redesign of 22 December 2026. Kept as a record; screenshots and measurements describe the earlier site.

Reviewed from full-page screenshots of the site before the redesign, at 1440 and 390px (kept locally in `reports/redesign/before/`). Reference sites captured for comparison: Vercel, Linear, Stripe and Resend. Raycast and Framer did not finish loading in the headless browser and were not reviewed.

What the references share: product interface carries the message, large headings sit over short text, and neighbouring sections are composed differently. We took those principles and none of their styling.

| Page, section | Problem | Why it weakens the experience | Change | Priority |
|---|---|---|---|---|
| All, header (dev server) | Menu button shown on desktop | Looks broken | Fix the cause (see refinement report) | P0 |
| All, menu | Page scrolled behind the open menu; menu stayed open on widening | Disorienting | Scroll lock and close on resize | P0 |
| Home | Six sections used "heading left, list right" or hairline rows | Reads as a document; nothing to look at after the hero | Alternating showcases, comparison switch, lanes, timeline | P1 |
| Home, positioning | Three paragraphs explaining manual work | Told, not shown | Same request drawn twice: by hand and through a system | P1 |
| Home, what we build | Three text rows | No sense of what gets built | One illustrative interface per kind of system | P1 |
| Home, hero | Headline broke into three lines with a tall empty corner | Weak first screen | Two-line headline, run console with history and log | P1 |
| Service pages | One template for all eight; only the diagram differed | Pages felt duplicated | A distinct interface for each, two hero layouts | P1 |
| Service pages, problem | Two dense paragraphs | Not scannable | One sentence, then today against once built | P1 |
| Service pages, handover | Bare checklist in open space | Looked unfinished | Drawn as a delivery manifest | P2 |
| Products | Three near-identical text bands | No product feel on a page called Products | Interfaces beside each kind, jump links | P1 |
| Services index | Eight identical rows | No way to tell the groups apart at a glance | A visual per group, sides alternating | P2 |
| About | Paragraphs and two grids | Generic | A day of failures handled, large principles | P2 |
| Contact | Fields floating on black | Little structure | Form on a surface, connected next steps | P3 |

## Second pass, 13 December 2026

Reviewed from full-page screenshots at 1440 and 390px, with the six reference sites in `design-reference-research.md` (Raycast and Framer included this time).

| Page | Problem | Change |
|---|---|---|
| Home, phone | 10,654px long; three full showcases then a second list of the same services | One "What we build" section |
| Home, phone | Hero demo took several screens | Compact step rows |
| Home, process | Long step text | Two columns on phones |
| Footer, phone | One tall column of links | Two columns |
| About | Large principles with nothing to look at | A panel under each |
| Contact | Plain checklist beside the form | An example message |

