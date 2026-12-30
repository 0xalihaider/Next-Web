# Logo guidelines

The official WOETECH logo was supplied as a raster PNG (`public/brand/woetech-official-logo.png`). It is **never redrawn**. Every variant in `public/brand/` was produced by `scripts/derive-logo.py` using only two operations: **crop** (by measured pixel rows) and **flat recolour** of the existing pixels. Nothing was traced, smoothed, re-kerned, stretched or rotated.

## Variants

| Variant | File(s) | Use | Min height (enforced by `<Logo>`) |
|---|---|---|---|
| Lockup (official stacked logo) | `woetech-lockup-on-dark.png`, `woetech-lockup-on-light.png` | Hero, cover, splash, OG image, print | 48px |
| Horizontal | `woetech-horizontal-on-dark.png`, `-on-light.png` (1200×273) | Header, footer, documents | 20px |
| Monogram (W only) | `woetech-monogram.png` (gradient, 800×529) | Favicon, avatars, app icon, anything under 120px wide | 16px |
| Monogram, one-colour | `woetech-monogram-ivory.png`, `-black.png` | Embossing, one-colour print, photography overlays | 16px |
| Wordmark | `woetech-wordmark-on-dark.png`, `-on-light.png` | Only where the monogram already appears nearby | 14px |
| Lockup, one-colour | `woetech-lockup-ivory.png`, `-black.png` | Fax-grade print, stamps, merch with one ink | 48px |

The **on-light** variants change only the "tech" part of the wordmark from ivory to black so it stays readable on light grounds; the gradient "woe" and monogram are unchanged pixels.

```tsx
import { Logo } from '@/components';
<Logo variant="horizontal" height={28} />          // swaps on-dark / on-light by theme
<Logo variant="lockup" height={160} ground="dark" /> // force a ground
```

## Clear space

Minimum clear space on every side = **the height of the monogram's notch** (the distance from the top of the W to the bottom of its shoulder cut), which equals roughly **25% of the monogram height**. In the horizontal lockup at 28px tall that is 8px; in components we round up to the next spacing token (`--wt-space-2` = 8px at header size, `--wt-space-8` = 32px at hero size). No text, edge, image crop or other logo may enter this zone.

## Grounds

| Ground | Use variant | Notes |
|---|---|---|
| Paper, white, quiet | on-light | The website's default. |
| Aubergine (neutral 900) | on-dark | The footer and the dark theme. |
| Black `#000000` | on-dark | The composition as supplied; app icons. |
| Photography | one-colour ivory or black | Only on calm, low-detail areas with ≥ 4.5:1 local contrast. |
| Coral | one-colour black | Never place the gradient logo on coral. |

## Favicons and app icons

Generated into `public/brand/icons/`: `favicon.ico` (16/32/48), `favicon-16/32/48.png`, `icon-180.png` (Apple touch), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (monogram inside the 80% maskable safe zone on black). Linked from `index.html` and `public/site.webmanifest`. The monogram is the only mark used at these sizes; the wordmark becomes illegible below ~14px.

## Prohibited

- Redrawing, vectorising by hand, re-typesetting the wordmark.
- Stretching, squashing, rotating, skewing, outlining, adding shadows, glows or bevels.
- Changing the gradient direction or colours, or recolouring the monogram anything other than the one-colour ivory/black variants.
- Using the logo (or a giant monogram) as a decorative background, watermark or pattern.
- Placing it inside a shape, other than the app icon's tile.
- Animating the mark itself. The page may fade it in; the logo does not morph.

## Open item

A **vector master (SVG/AI/PDF)** of the logo was not supplied. Raster derivatives are crisp up to the source resolution but a vector master should be obtained from the original designer for large-format print and to replace the PNGs in the header (smaller payload). Until then, do not create an unofficial vector.
