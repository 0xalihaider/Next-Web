---
name: design-system-engineering
description: Implement UI on top of the WOETECH design system (wt- tokens, components, layers). Use whenever writing CSS, adding a component, adding a variant, or when a value (colour, space, radius, type) is needed.
---

# Design system engineering (WOETECH)

## When to activate

Any CSS or component work in `src/`, any new variant, any question of "which token".

## Where things live

| Layer | Location | Notes |
|---|---|---|
| Token source | `Design System/tokens/tokens.json` (DTCG) | Built by `Design System/scripts/build-tokens.mjs`, which also checks contrast |
| Token reference | `Design System/docs/design-system/TOKEN-REFERENCE.md` | Every CSS variable |
| Global CSS | `Design System/src/styles/globals.css` | Declares the `@layer` order; imported first in `layout.tsx` |
| Components | `Design System/src/components/<group>/` | `actions`, `content`, `feedback`, `forms`, `layout`, `navigation`, `overlays`, `ai`, `brand` |
| Site composition | `src/app/site.css` | Page-level `s-*` classes, tokens only |
| Site components | `src/components/` | Sections, scenes, diagrams, site chrome |

Import components as `@ds/components/<group>/<Name>` and their CSS as `@ds/components/<group>/<file>.css` only on the routes that use them.

## Token mapping (use these, never raw values)

- Colour: `--wt-bg-canvas`, `--wt-bg-subtle`, `--wt-bg-inset`, `--wt-surface-default|raised|selected`, `--wt-border-subtle|default|strong`, `--wt-text-primary|secondary|muted|inverse|accent|on-signal`, `--wt-status-*-fg`, `--wt-signal-solid|tint|line`, `--wt-border-ink|control`, `--wt-focus-ring`.
- Space: `--wt-space-1` (4px) through `--wt-space-32` on a 4/8px grid.
- Type: classes `wt-type-display-2xl|xl|lg`, `wt-type-h1..h6`, `wt-type-body-lg`; variables `--wt-type-*-size`, `--wt-font-size-12|14`, `--wt-font-weight-medium`.
- Radius: `--wt-radius-md|lg|full`.
- Motion: `--wt-duration-base`, `--wt-easing-out`.

## Rules

1. **Tokens only.** No hex, rgb or px colour values in `src/`. Pixel values are acceptable only for hairlines (1px), icon sizes and fixed targets (24/44px).
2. **Extend, do not fork.** Need a variant? Add it to the component in `Design System/src/` with a data attribute or prop, document it, and keep the default unchanged.
3. **Cascade layers.** Site CSS goes inside `@layer components` in `site.css`, so the design system's reset and component layers keep working.
4. **Theme:** the site is light. `field('ink')` puts a section on aubergine and switches it to `data-theme="dark"`. Use semantic tokens so both work.
5. **Composition over configuration:** build sections from `Container`, `Band`, `Head`, `Lists` and the `s-*` patterns before inventing a new pattern.
6. **Naming:** design system classes are `wt-*`; site composition classes are `s-*` (BEM-like `s-block__part`), scenes `sc-*`, demos `dm-*`, diagrams `dg-*`, the chart `rc-*`.

## Adding a component

1. Check `Design System/docs/design-system/COMPONENT-GUIDELINES.md` and existing components.
2. Write the smallest server-renderable version; only add `'use client'` for interaction.
3. Use semantic HTML first, Radix (`radix-ui`) for complex widgets (dialogs, menus).
4. Expose variants through props mapped to `data-*` attributes; style with attribute selectors.
5. Add focus-visible, hover, disabled and reduced-motion styles.
6. Use it in a page and check it renders.

## Common mistakes

- Copying a component into `src/` and editing the copy.
- Importing every component stylesheet globally.
- Using Tailwind-style utility soup or inline styles for layout.
- Introducing new colours "just for this section".

## Verification checklist

- [ ] `grep -rn "#[0-9a-fA-F]\{3,6\}" src --include=*.css` returns nothing new.
- [ ] New styles are inside `@layer components`.
- [ ] Contrast still passes (`npm run tokens` in a copy of the design system if tokens changed).
- [ ] Component works in dark and light bands.
