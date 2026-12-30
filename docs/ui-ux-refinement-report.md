# UI/UX refinement report

> Written before the version 2 redesign of 22 December 2026. Kept as a record; screenshots and measurements describe the earlier site.

13 December 2026. Brand, routes, form backend and SEO are unchanged. Nothing is committed.

## Status

| Item | Status | Detail |
|---|---|---|
| Five project skills | Passed | `woetech-skills-inventory.md` |
| Reference research | Passed | `design-reference-research.md` (stills only, limits listed there) |
| Navigation, desktop and mobile | Passed | Production and `next dev`, Chrome and WebKit |
| JavaScript 90 KB | **Failed** | 145.9 to 149.3 KB; `performance-regression-report.md` |
| CSS under 30 KB | Passed | 26.0 KB |
| Phone home page length | Passed | 10,654 to 8,163px |
| Mobile TBT | Inconclusive | |
| All routes refined | Passed | |
| `npm run check` | Passed | Types, lint, 23 tests, build (21 pages) |
| `npm run qa` | Passed | 1,638 checks, includes axe |
| WebKit | Passed | Linux WebKit, not Safari |
| Firefox | Blocked | Browser download stalled |
| Safari, real phones, screen readers | Not tested | `device-accessibility-test-matrix.md` |
| Image generation | Blocked | No tool available; nothing was generated |

## Changes

- **Home.** The alternating showcases and the separate services list became one "What we build" section: three interfaces, each above its services. All eight services are still linked. The hero demo stacks compactly on phones.
- **Products.** Each kind of system shows its features and typical requests beside its interface.
- **Services index.** On phones each group shows one whole panel.
- **Service pages.** Shorter "what goes into it" text.
- **About.** Each principle sits above a small illustration of what it produces.
- **Contact.** The checklist became a fictional example of a useful first message.
- **Header.** Rebuilt on `popover` and `<dialog>`. The services panel now opens on click only, lines up with its button and closes when focus leaves it.
- **Footer.** Two columns on phones.
- **404 and error.** The error button is now a plain button with the same styling.

Shortened text keeps the facts. The first pass dropped some; the review caught it and they were restored.

## Independent review

A separate agent that did not write the code reviewed the build.

| Finding | Outcome |
|---|---|
| Phones lost the "fictional data" labels on services and products | Fixed |
| Run log missing on phones although the demo refers to it | Fixed |
| Shortened copy changed meaning or dropped facts | Fixed |
| Demo lost the runs list, step roles, rejection hint and result badge | Fixed (the runs list shows from 768px, as before) |
| Cropped pictures cut off the point they make | Fixed: whole panels |
| Focus dropped to the page after Reject, Back and Run again (present before this work) | Fixed |
| Large empty area in the contact form panel | Fixed |
| Uneven columns in "What we build" (4, 3 and 1 links) | Not changed: each service is listed once, under its kind |
| Services panel stayed open after tabbing away, and was misaligned | Fixed |
| Header and approval are hand-built beside the design system's `Header` and `ApprovalRequest` | Not changed: deliberate, see below |
| Wrong `nav-check` usage in a skill | Fixed |

The reviewer then re-checked the fixes and confirmed them, with no new serious issue. It listed three minor leftovers (the reject field partly below the fold, one picture's accessible name on phones, three trimmed phrases). Those were fixed afterwards and verified by the author's own checks, not by the reviewer.

## Departures from the design system

- The site no longer uses `Header`, `ApprovalRequest` or `WorkflowCanvas`. It uses the system's classes and tokens on native elements to ship less JavaScript. The design system components are unchanged, so the two can now drift. Decide whether to move these versions into `Design System/` or go back.
- Five component stylesheets in `Design System/` were split. No rule changed.
- No new colours, fonts, tokens or logo use.

## Assumptions

No product context file exists (`impeccable` reports `NO_PRODUCT_MD`). Discovery was two questions to the owner: keep App Router and trim; recompose sections. The design detector found nothing in the changed files.

"Individual product pages" do not exist: WOETECH has no packaged products, so `/products` covers the three kinds of system.

## Before release

1. Decide the JavaScript budget.
2. Test on an iPhone, an Android phone, Safari and Firefox.
3. Test with VoiceOver and NVDA.
4. Check the field numbers for INP once the site has traffic.
