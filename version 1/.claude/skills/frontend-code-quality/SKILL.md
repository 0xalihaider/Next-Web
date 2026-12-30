---
name: frontend-code-quality
description: Senior engineering standards for WOETECH frontend code: TypeScript, component boundaries, naming, error handling, tests, reviews and refactoring. Use when writing or reviewing any code in src/, scripts/ or tests/.
---

# Frontend code quality (WOETECH)

## When to activate

Writing, refactoring or reviewing code; adding tests; deciding where code belongs.

## Standards

1. **TypeScript strict.** No `any`, no `@ts-ignore`; use `unknown` and narrow. Content types live in `src/content/types.ts`. Prefer `satisfies` for typed constants.
2. **Separation of concerns:**
   - Copy and structured content: `src/content/`.
   - Pure logic (validation, SEO builders, limits): `src/lib/`, unit tested.
   - Presentation: `src/components/` (sections, scenes, diagrams, site chrome).
   - Routes compose; they do not own data or styling rules.
3. **Small components** with one job and typed props. Prefer composition (`children`) to boolean prop explosions.
4. **Naming:** PascalCase components and files (`RunningChart.tsx`), camelCase functions, `s-*` site CSS classes, kebab-case asset files. Names say what, not how.
5. **Errors:** validate at boundaries (Server Actions, env). Return typed results (`{ ok: false, reason }`) rather than throwing to the UI. Never log secrets or personal data.
6. **No dead code**, commented-out blocks or unused exports. Delete rather than disable.
7. **Dependencies:** justify each addition (size, maintenance, licence). Do not upgrade major versions without reading the changelog and running `npm run check`.
8. **Never weaken checks** to get green: no disabling lint rules globally, no `ignoreBuildErrors`, no skipped tests.

## Testing

- `vitest` unit tests in `tests/` for content integrity, contact validation and sending, and the client bundle guard.
- Add a test when you add logic in `src/lib/` or change content invariants.
- Browser behaviour is covered by `npm run qa` (Playwright core + axe).

## Review checklist (use for self-review before handing over)

- [ ] Types are precise; no `any`.
- [ ] Server/Client boundary is deliberate.
- [ ] No duplicated logic; shared helpers used.
- [ ] Accessible markup (see `accessibility-engineering`).
- [ ] Tokens only in CSS.
- [ ] Tests added or updated; `npm run check` passes.
- [ ] Docs updated (`README.md`, `docs/`) when behaviour or setup changes.

## Technical debt

Record known debt in `DELIVERY_REPORT.md` or `docs/` with impact and a suggested fix, instead of leaving TODOs scattered in code.

## Common mistakes

- Hard-coded copy inside components.
- Giant page files mixing data, markup and styles.
- Catch blocks that swallow errors silently.
- Tests that assert implementation details instead of behaviour.
