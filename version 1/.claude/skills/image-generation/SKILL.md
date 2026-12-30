---
name: image-generation
description: Art direction and image production for WOETECH: line drawings in the running-chart language, example screens and social cards, all made from code. Use whenever a page needs a drawing, an example screen, a service visual or a social image.
---

# Image generation and art direction (WOETECH)

## When to activate

A section lacks a visual; a hero, background, service image, product image or social card is needed; someone asks to "add images"; images look inconsistent.

## Honesty rule

Never claim an image was AI-generated unless a generation tool actually produced it in this session. State the method for every asset in `docs/asset-inventory.md`: AI-generated (tool and prompt), code-rendered (script), photographed (source and licence) or official brand file. Do not substitute random stock photos (Unsplash and similar) for a coherent direction.

## Visual direction

Drawings are parts of a running chart: work moving through time.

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

1. **Choose the kind.** Behaviour of a product: a working example (`src/components/demos`). Identity of a page: a drawing. A screen that cannot be shown live: an example screen. Photographs only of real people and work.
2. **Drawing:** add an entry to `src/content/figures.json` on the 240 by 120 grid. A slope of 60 degrees moves 1px across for 1.732px down. `npm test` checks the angle.
3. **Example screens and social cards:** `npm run art` (`scripts/generate-concepts.mjs`, `scripts/generate-og.mjs`). Colours and fonts are read from the design system by `scripts/brand.mjs`; never type them in.
4. **Budget:** example screens under 150 KB, social cards 1200 by 630 under 300 KB. Tests check both.
5. **Integrate:** drawings are decorative and hidden from assistive technology. Example screens go through `Shot` with real `alt` text and a visible "Example" note.
6. **Document** in `docs/asset-inventory.md`.

An AI image generator is not part of this direction: these drawings need exact angles and exact meaning. Never let a model draw the logo.

## Common mistakes

- Slants that are "about" 60 degrees.
- Coral used to make a drawing livelier.
- Filling a gap in a layout with a drawing that says nothing.

## Verification checklist

- [ ] Inventory updated.
- [ ] Rendered in the page at 390 and 1440 and checked by eye.
- [ ] Everything coral in the picture is a person's decision.
