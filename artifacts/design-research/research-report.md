# Reference research: Vercel and Linear (18 December 2026)

Screenshots are third-party material, for internal study only. Do not publish them.

## What was captured, and limits
- Seven pages, at 1440 and 390 px, in `vercel/*` and `linear/*`. All returned 200.
- `*-NN-section.jpg` are screen-height frames taken while scrolling, not hand-cut sections. `*-full-page.jpg` is those frames joined, so the sticky header repeats. Capture stops at 18 frames.
- Menus were opened by hover. The `hover-state.jpg` files mostly show no visible hover change, so **hover styling was not studied from pictures**; only timing was measured.
- Motion was read from running animation names and CSS transition values (`measured.json`), not from video. Scroll choreography is therefore only partly known.
- `linear.app/homepage` showed the same page as `linear.app/`.

## Measured
| | Vercel | Linear |
|---|---|---|
| H1 | 64px, weight 400–450, tracking -3.84px | 44px, weight 590, tracking -0.44px |
| H2 | 56px, 450 | 32px, 590 |
| Hover transitions | 100–150ms, cubic-bezier(.4,0,.2,1) | 100–160ms |
| Words on home | 135 | 619 |

## Matrix
| Pattern | Where seen | Why it works | For WOETECH | Do not copy |
|---|---|---|---|---|
| Real product UI as the hero | Linear home | The visitor judges quality by seeing the thing | Kept the live approval run | Linear's app layout |
| Headline + side paragraph, then small link cards | Vercel platform | Complex catalogue scans fast | Service pages: short claim, visual, then detail | 30 identical icon cards |
| Each capability gets its own small drawing | Vercel AI, Linear home | Cards are told apart without reading | One schematic per service (`Glyph`) | Their drawings |
| Product fragment inside a ruled cell | Linear home | Proof sits beside the claim | Control bento (already present) | Faded, unreadable fragments on phones |
| Two-tone heading: claim, then qualifier in grey | Linear | Two ideas, one glance | Used on home section titles | Using it everywhere on every page |
| Menu grouped by job, one line each | Linear and Vercel menus | Choice is easy | Already in our header | Large brand-only menus |
| Logo walls, big numbers, customer quotes | Both | Borrowed trust | **Not used: WOETECH has none supplied** | Any invented version |

## Why they feel premium
Vercel: very tight display type, one or two colours, hairlines in place of boxes, and lots of air around one idea. Its platform page is long, but each block is the same quiet shape, so it reads as a catalogue, not documentation. Its weak point for us: many pages are text and link cards with little demonstration.

Linear: dense, believable interface on near-black; headings small but heavy; sections separated by thin rules; motion is short. Its weak point: interface fragments fade to illegible, especially on phones.

## Direction for WOETECH
Keep our black, ivory and one orange-to-pink route. Show each main service **working**, let the visitor change the input, and keep the words around it to a heading and two links.
