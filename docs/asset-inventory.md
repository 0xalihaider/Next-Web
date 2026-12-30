# Asset inventory

Updated 22 December 2026, with the version 2 identity.

**No image comes from an image generator.** The pictures on the pages are licensed photographs, graded in this project. The social cards are drawn by code. Fonts are Funnel Display and Funnel Sans (SIL Open Font Licence, via Fontsource).

## Pictures on the pages

Eleven photographs in `public/images/photos/` (`npm run photos`). `MEDIA_ASSET_PLAN.md` has the source, creator and licence of each, and lists the WOETECH videos and screenshots still to be supplied.

## Images (`public/images/`)

| Files | Made by | Where |
|---|---|---|
| `og/<page>.png` (1200×630) ×13 | `scripts/generate-og.mjs` | Open Graph and Twitter cards |

`npm run art` makes them again, from the drawings in `scripts/figures.json`.

The concept screens, demos, diagrams and page drawings used before 22 December 2026 were moved to `next-web-removed-visuals-2026-12-22/`, beside this folder.

The dark artwork used before version 2 (`hero`, `sections`, `services`) is no longer referenced. It was moved out of the project to `next-web-old-artwork-2026-12-22/`, beside this folder.

## Brand files (official, from `Design System/public/brand/`)

| Asset | Used for |
|---|---|
| `woetech-horizontal-on-light.png` | Header, mobile menu, light social cards |
| `woetech-horizontal-on-dark.png` | Footer, dark social cards |
| `og-image.png` | Kept as the brand's generic social image; pages now use their own cards |
| `icons/*` | Favicon, app icons, manifest, Organization schema logo |

## Still missing (needs the business)

| Asset | Note |
|---|---|
| Nine videos, screenshots and photographs | Real only; see `MEDIA_ASSET_PLAN.md` |
| SVG logo master | Only PNG exists |
