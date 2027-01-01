# Typography system

Brand rules: [Typography guidelines](../brand/TYPOGRAPHY-GUIDELINES.md). Use roles, never raw sizes. Each role has tokens (`--wt-type-{role}-size|weight|line-height|tracking`) and a class (`.wt-type-{role}`). `h1` to `h6` take their role by default.

| Role | Size | Weight | Line height | Tracking | Use |
|---|---|---|---|---|---|
| display-2xl | 46 to 112px | 500 | 0.95 | −0.035em | The home page statement, once |
| display-xl | 40 to 80px | 500 | 0.98 | −0.032em | Page titles, the closing band |
| display-lg | 32 to 56px | 500 | 1.03 | −0.026em | Section headings on marketing pages |
| h1 | 32 to 44px | 500 | 1.08 | −0.025em | Page title in products and documents |
| h2 | 26 to 34px | 500 | 1.12 | −0.02em | Section |
| h3 | 24px | 500 | 1.2 | −0.015em | Item in a large list |
| h4 | 20px | 500 | 1.25 | −0.01em | Panel or card title |
| h5 | 18px | 500 | 1.3 | −0.005em | Small panel title |
| h6 | 16px | 600 | 1.4 | 0 | Group heading in dense screens |
| body-lg | 18 to 21px | 400 | 1.5 | 0 | Lead paragraph |
| body | 17px | 400 | 1.55 | 0 | Reading |
| body-sm | 15px | 400 | 1.5 | 0 | Dense copy, table cells |
| label | 15px | 500 | 1.4 | 0 | Form labels |
| button, nav | 16px | 500 | 1 / 1.4 | 0 | Controls |
| label-sm, caption, meta | 13px | 500 / 400 / 500 | 1.35 to 1.45 | 0 | Badges, captions, times |
| code | 13px | 400 | 1.65 | 0 | Source code, in the system monospace |

Display and h1 to h6 use Funnel Display; the rest Funnel Sans.

## Rules

- Reading text is at most `--wt-size-reading` (42rem) wide.
- Headings balance their lines; paragraphs avoid orphans.
- Times, amounts and table numbers use `tabular-nums`.
- 12px is the floor, for incidental labels only.
- All sizes are in rem. Layouts reflow at 320px and at 200% zoom.

## Loading

Fonts are served from our own origin with `font-display: swap`. The showcase imports the Fontsource CSS in `src/main.tsx`. The website uses `next/font/local` with the Latin files, about 17 KB each, preloads both and generates a metric-matched fallback.
