# Design tokens

Source: `tokens/tokens.json` (W3C Design Tokens Community Group format: `$value`, `$type`, `$description`). Build: `npm run tokens`. Generated reference with every value: [TOKEN-REFERENCE.md](TOKEN-REFERENCE.md).

## Three tiers

| Tier | Purpose | Example | Who may use it |
|---|---|---|---|
| **Primitive** (163) | Raw palette and scales. No meaning. | `--wt-color-neutral-950`, `--wt-space-4`, `--wt-duration-base` | Semantic/component tokens only. Never components directly, except space/radius/size/duration scales. |
| **Semantic** (58 colour + 76 typography) | Meaning, theme-aware (light/dark) | `--wt-text-muted`, `--wt-surface-raised`, `--wt-status-danger-fg`, `--wt-type-h2-size` | All components and pages |
| **Component** (41) | Decisions specific to one component | `--wt-button-height-md`, `--wt-card-padding`, `--wt-dialog-width-md` | That component |

## Naming

`--wt-{category}-{role}-{variant}-{state}` in kebab case.

- category: `color`, `bg`, `surface`, `text`, `border`, `action`, `signal`, `focus`, `status`, `space`, `radius`, `size`, `shadow`, `duration`, `easing`, `z`, `type`, plus component names.
- Semantic names describe **role**, not appearance: `text-muted`, never `text-grey`.
- Component-internal custom properties use `--_` (e.g. `--_stack-gap`) and never leak.

## Outputs

| File | Content |
|---|---|
| `src/styles/tokens.css` | `:root` primitives + component tokens (in `@layer tokens`) |
| `src/styles/themes.css` | Semantic tokens for `[data-theme=light]`, `[data-theme=dark]`, and `prefers-color-scheme` fallback |
| `src/tokens/tokens.generated.ts` | Typed resolved values for JS (charts, canvas, emails) |
| `docs/design-system/TOKEN-REFERENCE.md` | Human reference + contrast report |

## Signature tokens

| Token | Value | Use |
|---|---|---|
| `--wt-signature-angle` | 60deg | Every slanted line |
| `--wt-signature-line` | 2px | An ink line |
| `--wt-signature-hold` | 6px | A coral hold |
| `--wt-button-slant` | 0.5774 | Horizontal run per unit of height at 60 degrees, for the button's edge |

## Build guarantees

- References resolve to `var()` in CSS (themes cascade) and to concrete values for JS and contrast checking. OKLCH values are converted to sRGB before they are measured.
- 92 foreground/background pairs are checked against WCAG thresholds (4.5:1 text, 3:1 non-text). **Any failure exits non-zero**, so `npm run build` fails.
- `tests/tokens.test.ts` additionally verifies: brand hexes unchanged; every semantic token has both theme values; every `var(--wt-*)` used in CSS is defined; no raw hex in components; spacing values from the allowed set.

## Adding or changing a token

1. Edit `tokens/tokens.json` (primitive only if a genuinely new raw value is needed).
2. Add a `$description` saying when to use it.
3. If it's a colour used as text or boundary, add a contrast pair in `scripts/build-tokens.mjs`.
4. `npm run tokens && npm test`.
5. Record the change in the PR per [Governance](DESIGN-GOVERNANCE.md).
