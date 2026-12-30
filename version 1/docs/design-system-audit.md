# Design system audit

## Architecture

```
tokens/tokens.json  ->  scripts/build-tokens.mjs  ->  tokens.css, themes.css, tokens.generated.ts
styles/globals.css  ->  @layer reset, tokens, base, components, utilities
components/{layout,brand,actions,navigation,forms,feedback,overlays,content,product,ai}
```

Tokens have three tiers (primitive, semantic, component). Themes switch on `data-theme`. The token build fails on WCAG contrast failures.

## Rules applied to the website (version 2, 22 December 2026)

| Rule | How the site follows it |
|---|---|
| Coral is a decision | Main action, waiting steps, holds in drawings, one closing band per page; the header button is ink |
| Every slant is 60 degrees | Buttons, drawings and the wide chart; tested for the drawings |
| Whole sections change ground | `field()` sets paper, white, quiet, ink or coral |
| Structure without boxes | Ruled lists; frames only round forms and examples |
| Funnel Display and Funnel Sans | Self-hosted with `next/font/local`; no monospace on the site |
| Status never by colour alone | Every state has a word; failed is also a cross |
| Plain words, no invented proof | See `content-strategy.md` |

## Components used

`Header`, `Footer`, `Logo`, `Container`, `Button`, `Field`, `Input`, `Textarea`, `Select`, `Alert`, `Badge`, `StatusIndicator`, `FrameChrome`, plus the CSS for breadcrumbs, links and frames. They are imported by deep path through the `@ds/*` alias so unused component CSS and JavaScript stay out. The design system asks for barrel imports; this is a deliberate departure for bundle size.

## Changes made inside the design system

Version 2 replaced the tokens, component styling, showcase and documentation. Component names and props are unchanged. `ApprovalRequest` now uses the coral button and hold; `PricingCard` no longer uses the coral line; `WorkflowCanvas` edges are straight. `scripts/visual-check.mjs` now binds `127.0.0.1`, because the preview server could listen on IPv6 only and the check never started.

Kept from the first integration:

| Change | Reason |
|---|---|
| `'use client'` added to interactive modules | Required by React Server Components; its own docs call for it |
| `Logo`: `import.meta.env?.BASE_URL ?? '/'` | Next.js does not define `import.meta.env` |
| `Logo`: both theme images lazy | The hidden theme's file was downloaded for nothing |
| `Header`, `Footer`: optional `linkComponent` | Client-side navigation with `next/link` |
| `Header`: links in the mobile action area close the menu | Bug found in QA: the menu stayed open after its call to action |

| `Header`: overlay, close on resize, menu button specificity | See `ui-ux-refinement-report.md` |
| `styles/layers.css` declares the layer order | The bundler placed `@import`ed layers before the statement |

After these edits the design system's `npm run check` (typecheck, lint, 18 tests, build) and `npm run check:visual` (8 widths, no overflow, console or axe findings) passed, run from a scratch copy.

## Extensions (the system had no component for these)

Running chart, line drawings, section grounds, working examples, diagrams and ruled sections. They are described under "Website parts" in `Design System/docs/design-system/COMPONENT-GUIDELINES.md`.
