# Asset inventory

Updated 22 December 2026, with the version 2 identity.

**No image is AI-generated or stock.** Everything below is made by code in this project and is original to it. Fonts are Funnel Display and Funnel Sans (SIL Open Font Licence, via Fontsource).

## Drawings (inline SVG)

| Source | What | Where |
|---|---|---|
| `src/content/figures.json` | 12 line drawings: eight services, plus services, products, about and contact | Page openings, service lists, menus, social cards |
| `src/components/chart/morning.ts` | The running chart: 14 invented invoices, with a system and by hand | Home |

Drawings are decorative and hidden from assistive technology. The chart has a text summary beside it, counted from the same data.

## Images (`public/images/`)

| Files | Made by | Where |
|---|---|---|
| `og/<page>.png` (1200×630) ×13 | `scripts/generate-og.mjs` | Open Graph and Twitter cards |
| `work/<screen>.webp` (1600×1000) and `-phone` ×4 | `scripts/generate-concepts.mjs` | Products page, marked as concept illustrations with fictional data, **not client work** |

`npm run art` makes both again. To use real project images, put them in `public/images/work/` and edit `src/content/work.ts` (set `concept: false`).

The dark artwork used before version 2 (`hero`, `sections`, `services`) is no longer referenced. It was moved out of the project to `next-web-old-artwork-2026-12-22/`, beside this folder.

## Brand files (official, from `Design System/public/brand/`)

| Asset | Used for |
|---|---|
| `woetech-horizontal-on-light.png` | Header, mobile menu, light social cards |
| `woetech-horizontal-on-dark.png` | Footer, dark social cards |
| `og-image.png` | Kept as the brand's generic social image; pages now use their own cards |
| `icons/*` | Favicon, app icons, manifest, Organization schema logo |

## Code-native visuals

The hero approval run, eight service interfaces and all diagrams are HTML and CSS built from design system components with real text. See `website-architecture.md`.

## Still missing (needs the business)

| Asset | Note |
|---|---|
| Team or office photography | Real photography only; never generated |
| Screenshots of delivered work | Real, with client permission, for case studies |
| SVG logo master | Only PNG exists |
