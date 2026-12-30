---
name: accessibility-engineering
description: WCAG 2.2 AA accessibility engineering for WOETECH: semantics, keyboard, focus, screen readers, contrast, forms, ARIA and reduced motion. Use for any UI change and before sign-off.
---

# Accessibility engineering (WOETECH)

## When to activate

Every UI change. Especially forms, menus, dialogs, interactive illustrations, images and colour changes.

## Standards

- Target: WCAG 2.2 level AA. See `Design System/docs/design-system/ACCESSIBILITY.md` and `Design System/docs/engineering/ACCESSIBILITY-STANDARDS.md`.
- Lint: `eslint-plugin-jsx-a11y` strict rules run in `npm run lint`.
- Automated: `npm run qa` runs axe-core (WCAG 2.0 to 2.2 A and AA) at 390 and 1440px.

## Rules

1. **Semantics first:** landmarks (`header`, `nav`, `main`, `footer`), one `h1`, headings in order, lists for lists (`role="list"` kept where the reset removes bullets), `button` for actions, `a` for navigation.
2. **Keyboard:** everything usable with Tab, Shift+Tab, Enter, Space, Escape. Skip link to `#main` exists in the header; keep it working. No keyboard traps except the modal mobile menu, which must release on close.
3. **Focus:** visible `:focus-visible` ring using `--wt-focus-ring`, 2px, offset 2px. When content changes (form errors, success) move focus or announce it.
4. **Contrast:** text 4.5:1, large text and UI parts 3:1. Token pairs are contrast-checked by the design system build. Coral is for shapes, not text; coral text uses `--wt-text-accent`, and labels on coral are ink. Text on the gradient is black.
5. **Images:** informative images get a concise `alt`; decorative art gets `alt=""` and no caption reading. Illustrations made of HTML must have real text or an accessible label, and a caption stating the data is fictional.
6. **Forms:** visible labels, `aria-describedby` for hints and errors, `aria-invalid`, errors summarised and focus moved to the first invalid field; never rely on placeholder text or colour alone.
7. **ARIA:** only when HTML cannot express it. Prefer Radix primitives for dialogs and menus. `aria-live="polite"` for async status.
8. **Motion:** honour `prefers-reduced-motion`; no flashing above 3 per second.
9. **Target size:** at least 24x24px (2.5.8).
10. **Language and titles:** `<html lang="en">`; unique page titles via `pageMetadata`.

## Workflow

1. Build with semantic HTML. 2. Tab through the page. 3. Run lint and `npm run qa`. 4. Spot-check with a screen reader (VoiceOver or NVDA) for new interactive widgets. 5. Record what was and was not tested manually.

## Common mistakes

- `div` with `onClick`.
- Icons without `aria-hidden="true"` next to text, or icon-only buttons without a label.
- Removing focus outlines.
- `aria-label` that differs from visible text (breaks voice control).
- Decorative images with descriptive alt text, cluttering screen reader output.

## Verification checklist

- [ ] Lint passes with jsx-a11y strict.
- [ ] axe reports zero violations at 390 and 1440.
- [ ] Keyboard walkthrough of header, menu, forms, FAQ done.
- [ ] Manual screen reader testing stated honestly as done or not done.
