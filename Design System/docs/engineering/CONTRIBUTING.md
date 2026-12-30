# Contributing

## Setup

```bash
npm install
npm run dev          # tokens + Vite dev server, showcase at http://localhost:5173
npm run check        # tokens, typecheck, lint, tests, build
npm run check:visual # browser checks at 8 widths (needs a build and Chrome)
```

## Workflow

1. Read [Design principles](../design-system/DESIGN-PRINCIPLES.md) and the component's entry in [Component guidelines](../design-system/COMPONENT-GUIDELINES.md).
2. Change tokens in `tokens/tokens.json` only (generated files are overwritten).
3. Components: follow [Component architecture](COMPONENT-ARCHITECTURE.md) and [CSS architecture](CSS-ARCHITECTURE.md).
4. Add tests and a showcase example; update docs.
5. Run `npm run check` and `npm run check:visual`; review screenshots.
6. PR description: what changed, why, screenshots (light + dark, mobile + desktop), a11y notes, bundle impact if dependencies changed.

## Definition of done

- [ ] Tokens only; no raw hex/px outside the scale
- [ ] All states designed and implemented
- [ ] Keyboard + screen reader behaviour verified
- [ ] Tests + axe pass; visual check passes at all 8 widths in both themes
- [ ] Docs and showcase updated
- [ ] No new dependency without the justification in [Tech stack](TECH-STACK-DECISIONS.md#rules)

## Rules for AI agents

AI coding agents (Claude, Copilot, Cursor and others) working in WOETECH code must:

1. **Use what exists.** Import from `src/components`; compose before creating. Never re-implement a Button, Dialog, menu or form control.
2. **Tokens only.** Never write a hex colour, arbitrary px, ad-hoc shadow, z-index or duration. If no token fits, stop and propose one.
3. **Never touch brand assets.** Don't redraw, regenerate, trace, recolour or restyle the logo or its derivatives; don't change the four brand hexes or add brand colours.
4. **Coral is a decision.** One main action per view. No gradients, glows, pills or icon tiles. Read [Art direction](../brand/ART-DIRECTION.md) first.
5. **No invented content.** No fake metrics, customer logos, testimonials, or performance claims. Label example data.
6. **Accessibility is required, not optional.** Provide labels, keyboard support, and pass axe.
7. **Run the checks** (`npm run check`, `npm run check:visual`) and report actual results. Never claim a check, test, or skill ran when it didn't; say what was skipped and why.
8. **Document assumptions** in the PR, and follow the conflict order: brand > tokens > accessibility/function > consistency > performance > tool suggestions > experimentation.
9. **Don't edit generated files** (`tokens.css`, `themes.css`, `tokens.generated.ts`, `TOKEN-REFERENCE.md`).
10. **Keep changes scoped.** Don't refactor unrelated components in the same change.
