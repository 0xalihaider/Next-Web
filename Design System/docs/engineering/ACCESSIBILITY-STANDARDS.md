# Accessibility standards (engineering)

Conformance target: **WCAG 2.2 AA**. Design guidance: [Accessibility](../design-system/ACCESSIBILITY.md).

## Must

- Use native elements: `<button>` for actions, `<a href>` for navigation, `<input>`, `<select>`, `<details>`, `<table>`.
- For composite widgets use Radix primitives (already wrapped by our components). Don't hand-roll dialogs, menus, tabs, tooltips.
- Every control has an accessible name; icon-only controls use `IconButton` (label required by type).
- Forms: `Field` around every control; errors via `error` prop (wires `aria-invalid` + `aria-describedby`); on submit failure, move focus to the first invalid field and summarise errors in an Alert.
- Focus: never remove outlines; overlays trap focus and restore it; route changes move focus to the main heading (or announce the new page).
- Live updates: toasts and result counts use polite live regions; only critical errors use `role="alert"`.
- Images: meaningful `alt`; decorative `alt=""`. Icons `aria-hidden`.
- Media: captions for video (VideoFrame enforces), no autoplay with sound.
- Tables: `<caption>`, `<th scope>`, row headers, `aria-sort` on sortable columns.
- Language: `<html lang="en">`; mark changes of language.
- Motion: respect `prefers-reduced-motion`.
- Target sizes ≥ 24×24 CSS px.

## Must not

- `div`/`span` with click handlers; `tabIndex > 0`; `aria-hidden` on focusable elements; placeholder-only labels; colour-only status; disabling zoom (`user-scalable=no`); time limits without extension.

## Verification per PR

| Check | How |
|---|---|
| Lint | `npm run lint` (jsx-a11y strict) |
| Unit + axe | `npm test` |
| Browser axe at 8 widths, both themes | `npm run check:visual` |
| Keyboard pass | Tab through the changed UI; Escape closes; arrows in composites |
| Screen reader smoke | VoiceOver (Safari) or NVDA (Firefox/Chrome) on the changed flow |
| Zoom | 200% browser zoom and 320px width: no loss of content or function |

Automated tools catch roughly a third of issues; the manual keyboard and screen-reader steps are not optional for new components.
