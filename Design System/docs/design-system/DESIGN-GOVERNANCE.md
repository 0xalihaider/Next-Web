# Design governance

## Ownership

| Area | Owner | Approves |
|---|---|---|
| Brand (logo, brand colours, typeface) | WOETECH leadership / brand owner | Any change at all |
| Tokens | Design system lead | New/changed semantic or component tokens |
| Components | Design system lead + one engineer reviewer | New components, API changes |
| Patterns & docs | Any contributor, reviewed by DS lead | — |

## Decision priority

Approved brand > design tokens > accessibility & function > design-system consistency > technical/performance > skill or tool suggestions > experimentation.

## Contribution flow

1. **Check** the showcase and [Component guidelines](COMPONENT-GUIDELINES.md): does something already do this? Prefer a variant or composition over a new component.
2. **Propose** in a short issue/doc: problem, where it's used (≥ 2 real places), API sketch, states, a11y notes.
3. **Build** in `src/components/<group>/`, tokens only, all states, keyboard support.
4. **Test**: unit/interaction test + axe in `tests/components.test.tsx`; add to the showcase.
5. **Document**: update this docs set (component entry, patterns if relevant).
6. **Verify**: `npm run check` (tokens, typecheck, lint, tests) + `npm run check:visual`.
7. **Review** against the [Accessibility checklist](ACCESSIBILITY.md#component-checklist-use-in-review) and [Design principles](DESIGN-PRINCIPLES.md).

## Versioning

Semantic versioning once packaged: **major** = removed/renamed component, prop or token, or visual change that breaks layouts; **minor** = new component, variant or token; **patch** = fixes. Deprecate for one minor version before removing; keep a `CHANGELOG.md`.

## Moving from version 1

| Version 1 | Version 2 |
|---|---|
| `--wt-gradient-brand` | `--wt-signal-solid`, and only for a decision |
| `--wt-color-orange-*`, `pink-*` | `--wt-color-signal-*` |
| `--wt-color-amber-*`, `blue-*` | `--wt-status-warning-*`, `--wt-status-info-*` |
| `--wt-signature-cut` (45 degrees) | `--wt-signature-angle` (60 degrees), `.wt-cut` |
| Space Grotesk, Space Mono | `--wt-font-family-display`, `--wt-font-family-sans`; monospace is the system's |
| Controls 32 / 40 / 48px | 36 / 44 / 56px |
| Black and ivory default | Paper default; `data-theme="dark"` is aubergine |

## Deprecation

Mark with `/** @deprecated use X */` (shows in editors), note in the changelog, keep the showcase example labelled "Deprecated" until removal.

## Audits

- Every release: automated checks (contrast report, tests, axe at 8 widths).
- Quarterly: manual screen-reader pass (VoiceOver + NVDA) on key flows; review of one-off styles in product code (search for raw hex / px).
- When the brand owner supplies a vector logo master: replace raster derivatives and rerun the visual check.

## Rules for AI coding agents

See [CONTRIBUTING](../engineering/CONTRIBUTING.md#rules-for-ai-agents). In short: use existing components and tokens, never invent hex or px values, never alter brand assets, run the checks, and never claim a check or skill ran when it didn't.
