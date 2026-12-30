---
name: image-generation
description: Art direction and image production for WOETECH: real videos, screenshots and photographs, their placeholders, and social cards. Use whenever a page needs a visual, a media asset is supplied, or a social image is needed.
---

# Image generation and art direction (WOETECH)

## When to activate

A section lacks a visual; a hero, background, service image, product image or social card is needed; someone asks to "add images"; images look inconsistent.

## Honesty rule

Never claim an image was AI-generated unless a generation tool actually produced it in this session. State the method for every asset in `docs/asset-inventory.md`: AI-generated (tool and prompt), code-rendered (script), photographed (source and licence) or official brand file. Never present a licensed photograph as WOETECH's staff, office, client or product.

## Visual direction

**Relevance comes before mood.** Every picture must show software being used, designed or built, and suit the words beside it; if none does, use none. No factories, machinery, warehouses, transport, crafts or paperwork, and no metaphors for the work. Use real, licensed photographs with the one grade (`npm run photos`); the rules are at the top of `MEDIA_ASSET_PLAN.md`. No cartoons, isometric or flat illustrations, ungraded stock, code backgrounds, mockups of this website, robots, glowing brains or circuit boards. Not every section needs one.

Product areas show real media or an honest placeholder (`Media`, `src/content/media.ts`). Never build an invented interface, dashboard, invoice or workflow diagram to fill a space. If words do the job, use words.

Thin line drawings are used only on social cards. They are parts of a running chart: work moving through time.

- Ink line, 2px: software moving the work. Level, or at exactly 60 degrees.
- Coral line, 6px, level: work waiting for a person. At most one or two per drawing.
- No grounds, shadows, nodes, glow, texture or text inside a drawing. It must read at 80px wide.

| Subject | Drawing |
|---|---|
| AI agents | tries, returns, tries again, then waits for a person |
| AI automation | several lines merge into one; an exception drops out and waits |
| Business process | steps handed down, with one approval |
| AI integrations | two level systems joined by a branch |
| Custom software | three parallel records joined |
| Web applications | the outline of a page; the exception that uses right angles |
| SaaS | one line feeding many identical ones |
| Consulting | one line reaches a choice of routes |

## Workflow

1. **Decide whether a visual is needed.** It must show something real, explain something important, or support the brand.
2. **Real media:** follow the three steps in `MEDIA_ASSET_PLAN.md`. New slot: add it to `src/content/media.ts` and to that inventory (a test compares them), then place `<Media name="..." />`.
   **Photograph:** check the licence on its own page, add it to `src/content/photos.json` and to the plan, then `npm run photos -- <name>`. Open the result before using it.
3. **Placeholder:** automatic while `ready` is false. Do not add interface details to it.
4. **Social cards:** `npm run art` (`scripts/generate-og.mjs`, drawings in `scripts/figures.json` on a 240 by 120 grid; 60 degrees moves 1px across for 1.732px down, and `npm test` checks it). Colours and fonts come from `scripts/brand.mjs`; never type them in.
5. **Budget:** social cards 1200 by 630 under 300 KB; videos ideally under 15 MB.
6. **Document** in `docs/asset-inventory.md`.

An AI image generator is not part of this direction: these drawings need exact angles and exact meaning. Never let a model draw the logo.

## Common mistakes

- Slants that are "about" 60 degrees.
- Coral used to make a drawing livelier.
- Filling a gap in a layout with a visual that says nothing.

## Verification checklist

- [ ] Inventory updated.
- [ ] Rendered in the page at 390 and 1440 and checked by eye.
- [ ] Everything coral in the picture is a person's decision.
