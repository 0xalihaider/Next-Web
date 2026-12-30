# Responsive system

Mobile-first. Prefer intrinsic layout (auto-fit grids, `clamp()`, flex-wrap) over breakpoints; use breakpoints when the *structure* changes.

| Token | Value | Typical change |
|---|---|---|
| `sm` | 30rem (480px) | Two-up small cards |
| `md` | 48rem (768px) | Workflow canvas switches from vertical list to graph; sidebars appear as drawers above |
| `lg` | 64rem (1024px) | Desktop header navigation replaces the menu button; persistent sidebar |
| `xl` | 80rem (1280px) | Docs on-page TOC; container max reached |
| `2xl` | 96rem (1536px) | Wide dashboards only |

CSS custom properties can't be used in media queries, so the values above are written literally in `@media (min-width: 48rem)` and mirrored in `tokens.generated.ts` for JS.

## Verified viewports

`npm run check:visual` loads the showcase at **320, 375, 390, 768, 1024, 1280, 1440, 1920** px in the light theme, plus dark at 390 and 1440, and fails on: horizontal overflow, console errors, or any axe-core WCAG 2.0/2.1/2.2 A/AA violation. Screenshots land in `reports/visual/`.

## Component behaviour

| Component | < 48rem | 48–64rem | ≥ 64rem |
|---|---|---|---|
| Header | Logo + menu button → full-screen MobileNavigation dialog | same | Full nav + actions |
| Sidebar | Hidden; opened as Drawer | Drawer | Persistent 256px |
| DataTable | Scrolls inside a labelled, focusable region; first column is a row header | full | full |
| WorkflowCanvas | Ordered vertical list of nodes | Graph | Graph |
| Dialog | Near-full width with 16px margin | sm/md/lg widths | same |
| MetricRow | 1–2 columns | 2–4 | 4 |
| Footer | Stacked columns | 2–3 columns | statement + 4 columns |

## Website behaviour

| Part | Phone | Tablet | Desktop |
|---|---|---|---|
| Running chart | Turned: time runs down, steps across | Time across, steps down | The same, with the 10:42 note from 80rem |
| Drawings | Full width, cropped by the window's edge | the same | Beside the statement or below it |
| Main buttons | Full width, stacked | In a row | In a row |
| Diagrams | A vertical list with connectors | Vertical | Columns or layers |
| Services menu | A list inside the full-screen menu | the same | A sheet in three columns |

The website is checked at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920px by `npm run qa`.

## Input modes

- Hover styles only change colour, never reveal content, so nothing depends on hover (touch users lose nothing). Any future hover-revealed affordance must sit inside `@media (hover: hover)` and have a non-hover equivalent.
- Touch targets ≥ 44px by default, never < 24px.
- Respect `prefers-reduced-motion` and `prefers-color-scheme`. Focus is drawn with `outline` and boundaries with `border`, both of which Windows forced-colors mode preserves; a dedicated forced-colors audit is an open item.
