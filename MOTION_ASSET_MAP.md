# Motion asset map

Every page was reviewed on 23 December 2026. This file lists what moves, why, and where each asset came from. The rules are in `MOTION_GUIDELINES.md`.

## Icons8 assets in use

Only the small functional icons (`icons8.json`). They do not move. No Icons8 illustration or animation is on the site.

- **Attribution:** the plan is the free GitHub Students subscription. Icons8's forum says: "As this is a free subscription, proper attribution is required for all downloaded content" (Lina_Icons8, 16 October 2025, community.icons8.com/t/icons8-github-licence/6131). The footer carries a visible "Icons by Icons8" link on every page, for the icons. Remove it only with written confirmation from Icons8 or a paid plan.

## The technical grid

Six drawings of our own, in code (`src/components/grid/iso.tsx` and `panels.tsx`): no image files, no outside assets, no licence. One material, one angle (true isometric), one light. In each panel one part is lit; coral appears once, on the button a person presses.

| Panel | What it shows | What moves |
|---|---|---|
| Connected systems | A record held once, between the form and phone app that send it and the systems that receive it | The record arrives and goes on; each system lights when it has it |
| Clear architecture | Screens, rules, data and records, one above the other | A request goes down; one layer answers at a time |
| Intelligent automation | A document and three fields | A bar of light reads down the page; the fields fill |
| Any screen | The same parts laid out for a desk, a tablet and a phone | Each rises in turn |
| Reusable parts | Nine places of one size | The ninth part takes its place |
| Supervised by people | Work on a track beside a button | It stops at a gate, the button is pressed, the gate opens, it goes on |

## Motion drawn by us (no asset, no licence)

| Page and section | What moves | Purpose | Duration | With reduced motion |
|---|---|---|---|---|
| Home, technical grid | One story through six panels; a line above the panel whose turn it is | Shows records, requests and decisions passing through a system | 32 s in all; each panel about 4 s. A pointer resting on a panel takes the story there | Complete pictures, no controls |
| AI automation, AI integrations, custom software, web applications and SaaS pages, example | One drawing from the grid | Shows that service at work | Under 6 s, once; "Play again" | Complete picture |
| Home, Products, Contact and service pages, stages | The line reaches each stage, then its coral stop | Order, and a decision after every stage | 0.4 s a stage, once | Complete line |
| Home, "One request, passed along" | The same line, downwards | One request handed on | 0.4 s a step, once | Complete line |
| Home, service cards | Picture 1.05 zoom, its shade lifts, the pink line lengthens, the arrow moves 8px. The row itself moves only when asked: arrows, drag, swipe or keys | Says the whole card is a link | 0.42 to 0.9 s | Colour changes only; the row changes at once |
| Service pages, questions | The answer fades in | Ties the answer to the click | 0.18 s | Instant |
| About, opening | The drawing draws itself (from version 1) | The brand's line | 0.9 s, once | Complete drawing |
| Header menus, links, buttons, task chooser | Unchanged | Feedback | 0.12 to 0.26 s | Instant |

## Reviewed and left still

| Where | Why |
|---|---|
| Navigation, service symbols, ticks, form icons | Seen often or read as text; motion would only distract |
| Home opening, photographs on inner pages | The words come first, and the picture is large |
| Services list, Today / Once built, limits table, Monday log | These are read and compared, so they must hold still |
| Closing band | One button and one decision |

## Assets considered and not used

| Asset | Reason |
|---|---|
| Animated illustrations, "Bouncy" (the only free animated ones our search found) | Cartoon style |
| 3D Techny, 3D Techny Line | Gears and brains; hard outlines that do not sit with the photographs |
| 3D Blueprint: phones exchanging data | Shows another maker's logo |
| 3D Blueprint: assistant, keyboard, target, analytics | Generic, or says nothing the grid needs |
| `robot--v2` | An industrial arm, not software |
| `document--v2`, `code--v2`, `fine-print--v2`, `system-task--v2` | The page tumbles and empties, the brackets wobble; the drawings already say it better |
| `serial-tasks--v2`, `portrait-mode-scanning--v2` | Good, but repeat what the grid's own drawings show |
| Lottie versions | Need an Icons8 plan with MCP access |

Frame strips of the animated icons considered: `docs/icon-proposal/animated-candidates.png`.
