# CSS architecture

## Cascade layers

```css
@layer reset, tokens, base, components, utilities;
```

| Layer | File(s) | Contents |
|---|---|---|
| reset | `src/styles/reset.css` | Modern minimal reset |
| tokens | `tokens.css`, `themes.css` (generated) | Custom properties only |
| base | `globals.css`, `typography.css` | Element defaults, focus ring, reduced motion, type role classes |
| components | `src/components/*/*.css` | Component styles |
| utilities | `utilities.css` | `.wt-sr-only`, `.wt-signal-line`, `.wt-cut`, `.wt-truncate` |

Layers make specificity predictable: a utility always wins over a component style, and app CSS written outside layers wins over everything (use sparingly).

## Naming

- Classes: `wt-{component}` and `wt-{component}__{part}` (BEM-ish block/part). No modifier classes: modifiers are `data-*` attributes.
- Custom properties: `--wt-*` public tokens; `--_*` private per-component variables.
- Showcase-only classes: `ds-*` (never used by components).

```css
.wt-button { --_bg: var(--wt-action-secondary); background: var(--_bg); height: var(--wt-button-height-md); }
.wt-button[data-variant='signal'] { --_bg: var(--wt-action-signal); color: var(--wt-text-on-signal); }
.wt-button[data-size='sm'] { height: var(--wt-button-height-sm); }
```

## Enforced rules

| Rule | Enforcement |
|---|---|
| No raw hex in component code | ESLint `no-restricted-syntax` (TSX) + `tokens.test.ts` (CSS) |
| Every `var(--wt-*)` exists | `tokens.test.ts` |
| Spacing only from scale | `tokens.test.ts` |
| Contrast of token pairs | `build-tokens.mjs` |

## Theming

Semantic tokens switch under `[data-theme]`; components never reference primitives for colour, so they theme automatically. No `.dark` overrides inside component CSS.

## Responsive

Mobile-first `min-width` queries with rem breakpoints (30/48/64/80/96rem), plus intrinsic techniques (`clamp`, auto-fit grids, `minmax(0,1fr)`). Container queries are allowed for components that live in variable-width slots.

## Don't

`!important` (except the reduced-motion override), IDs as selectors, deep descendant chains, styling Radix internals by DOM structure (use `data-state`/`data-side` attributes).
