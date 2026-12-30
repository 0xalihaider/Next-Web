# Implementation and validation (18 December 2026)

## Built
- `src/components/demos/`: agent, automation, web app and system-map demos. No client JavaScript: native radios and CSS `:has()`.
- `src/components/art/Glyph.tsx`: one schematic per service.
- Home rebuilt around the demos; services index redrawn; eight service pages tightened.
- Removed: `WorkPath`, `AgentScene`, `WebScene`, unused styles.

## Run and passed
- Type check, lint, 26 unit tests, production build (21 pages).
- `npm run qa`: 1671 checks passed, 0 failed (routes at several widths, links, images, console, axe accessibility, menus, forms, demo clicks).
- All 13 sitemap routes captured at 1440, 768 and 390: no sideways scroll, no console errors.
- Demos: no overflow inside them at 320, 768, 1440; work with JavaScript off; arrow keys work with a visible focus ring.

## Not met
- CSS on the home page is 31.4 KB (budget 30). Loading scene and diagram styles only where used gives 27.7 KB but brings back "preloaded but not used" console warnings, so it was reverted.
- JavaScript is 155.6 KB (target 90); unchanged by this work, mostly framework.

## Not tested
Real phones, Safari, Firefox, screen readers, Lighthouse, real visitors. Scroll animation feel was not judged from video.

Final screenshots: `woetech/final/{1440,768,390}/`.
