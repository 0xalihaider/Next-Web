---
name: responsive-design
description: Mobile-first responsive engineering for the WOETECH site, from 320px phones to 1920px desktops. Use when building any layout, navigation, grid, typography or touch interaction, and when a page breaks at some width.
---

# Responsive design (WOETECH)

## When to activate

New layouts, grids, navigation, menus, tables or diagrams; any report of overflow, cramped text or broken layout on a device.

## Breakpoints

From `Design System/docs/design-system/RESPONSIVE-SYSTEM.md` and `site.css`, written in `rem` so they follow user font size:

| Name | Min width | Typical device |
|---|---|---|
| base | 0 | phones (test at 320, 375, 390) |
| md | `48rem` (768px) | tablets portrait |
| lg | `64rem` (1024px) | tablets landscape, small laptops |
| xl | `80rem` (1280px) | desktops (test 1440, 1920) |

Max-width queries use `47.99rem` style values so ranges do not overlap.

## Rules

1. **Mobile first.** Base styles are the single-column phone layout; add columns with `min-width` queries.
2. **Grids:** `display: grid` with `minmax(0, 1fr)` columns, and `min-width: 0` on grid children that contain code, tables or scenes, so nothing forces overflow.
3. **Type:** use the design system scale; display sizes already step down. Keep measure 45 to 75 characters (`max-width` in `ch`).
4. **Navigation:** desktop shows inline links and the services menu; below `lg` the header uses the design system mobile nav (focus trapped dialog, closes on Escape and on navigation). Never hide primary navigation without an alternative.
5. **Touch:** targets at least 24x24px (WCAG 2.2 target size) and 44px for primary controls; `touch-action: manipulation` is set globally for controls. Hover effects must not hide information touch users need.
6. **Media:** `next/image` with a `sizes` attribute that matches the layout, for example `(min-width: 64rem) 50vw, 100vw`. Art must crop well: set `object-position` deliberately.
7. **Wide content:** diagrams switch to vertical flow on phones; tables scroll inside their own container with a visible affordance, never the page.
8. **No fixed heights** on text containers. Use `min-height` and `aspect-ratio`.
9. **Safe areas:** sticky header and full-bleed bands respect `env(safe-area-inset-*)` where they touch edges.

## Workflow

1. Build at 390px first. 2. Widen until it looks stretched, then add a breakpoint. 3. Repeat at 768, 1024, 1440. 4. Test 320px and 1920px extremes. 5. Run `npm run qa`, which checks horizontal overflow at seven widths.

## Cross-browser

- Chrome, Safari (iOS and macOS) and Firefox current versions. Features like `:has()` and `animation-timeline` must be progressive enhancements behind `@supports` where failure would break layout.
- Test iOS Safari quirks: `100vh` (use `100dvh`), sticky positioning inside overflow containers, input zoom (inputs use at least 16px text).

## Common mistakes

- Desktop-first CSS overridden with many `max-width` queries.
- `width: 100vw` (adds horizontal scroll when a scrollbar exists).
- Images without `sizes`, downloading desktop art on phones.
- Hover-only menus.

## Verification checklist

- [ ] No horizontal overflow at 320, 390, 768, 1024, 1280, 1440, 1920.
- [ ] Mobile menu opens, traps focus, closes on Escape, link and outside click.
- [ ] Targets meet 24px minimum.
- [ ] Screenshots reviewed at 390, 768 and 1440.
