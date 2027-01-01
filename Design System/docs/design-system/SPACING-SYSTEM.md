# Spacing system

Base unit **4px**. Steps are named by multiples of 4.

| Token | px | Typical use |
|---|---|---|
| `--wt-space-0` | 0 | Reset |
| `--wt-space-1` | 4 | Icon-to-text in badges, tight inline gaps |
| `--wt-space-2` | 8 | Button icon gap, label-to-input, chip gaps |
| `--wt-space-3` | 12 | Input padding-x, compact list items |
| `--wt-space-4` | 16 | Compact card padding, form field gaps, table cell padding-x |
| `--wt-space-5` | 20 | Medium button and choice padding-x |
| `--wt-space-6` | 24 | Card padding, grid gaps, dialog padding |
| `--wt-space-8` | 32 | Group separation inside sections |
| `--wt-space-10` | 40 | Columns inside a panel |
| `--wt-space-12` | 48 | Between content blocks; section padding on mobile |
| `--wt-space-16` | 64 | Section padding (compact) |
| `--wt-space-20` | 80 | Between a section heading and its work |
| `--wt-space-24` | 96 | Section padding (marketing) |
| `--wt-space-32` | 128 | Largest section padding |
| `--wt-space-40` | 160 | Reserved for the widest screens |

Steps 96 and 128 extend the strict-design-system scale (which stops at 64). This is a documented exception: marketing sections need more air than product UI, and both still sit on the 4/8 grid.

## Rules

1. Only these values. `tests/tokens.test.ts` fails on any other px value in spacing properties.
2. **Symmetric padding** unless content demands otherwise (e.g. icon-left buttons keep symmetric x-padding).
3. **Group tightly, separate generously.** Related items 8–16px apart; groups 32–48px; sections 72–144px.
4. Layout primitives take steps, not px: `<Stack gap={6}>`, `<Inline gap={2}>`, `<Grid gap={6} min="18rem">`.
5. Fluid section padding uses `--wt-section-padding-y` = `clamp(72px, 9vw, 144px)`, or the compact `clamp(56px, 6vw, 96px)`; container gutters use `--wt-container-gutter` = `clamp(16px, 4vw, 56px)`.

## Sizing (not spacing)

Controls: 36 / 44 / 56px, inputs 52px (`--wt-size-control-sm|md|lg`). Icons: 16 / 20 / 24px. Header: 72px. Sidebar: 256px. Touch targets: interactive elements are ≥ 24×24px (WCAG 2.5.8) and default to 44px.

## Sections that share a ground

When two neighbouring sections have the same ground, the second drops its top padding. Otherwise the gap doubles and reads as a mistake. The website does this in `src/app/site.css` with `[data-field]`.
