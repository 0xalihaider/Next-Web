# Testing standards

## Test pyramid for the design system

| Level | Tool | What | Where |
|---|---|---|---|
| Static | `tsc -b` (strict), ESLint (typescript-eslint, jsx-a11y strict, react-hooks, no raw hex) | Types, a11y anti-patterns, hook rules | `npm run typecheck`, `npm run lint` |
| Token integrity | Vitest | Contrast pairs, brand colours unchanged, both themes defined, no undefined `var()`, no raw hex, spacing on scale | `tests/tokens.test.ts` |
| Component behaviour | Vitest + Testing Library + user-event (jsdom) | Keyboard, ARIA state, required props, callbacks | `tests/components.test.tsx` |
| Component a11y | axe-core inside Vitest | WCAG rules on rendered components | same file |
| Browser / responsive / visual | playwright-core + system Chrome | 8 viewports × themes: no horizontal overflow, no console errors, 0 axe violations (wcag2a/aa, 21aa, 22aa), full-page screenshots | `npm run check:visual` → `reports/visual/` |

## Current suite (all passing)

Token tests (6): contrast pairs · brand colours · light/dark coverage · defined variables · no raw hex · spacing scale.
Component tests (12): Button native/anchor · Button loading · IconButton name · Field wiring + axe · Checkbox mixed · Switch · Tabs arrows · Dialog Escape · DataTable sort/aria-sort · ApprovalRequest reason · WorkflowCanvas order + axe · AgentCard/Alert/Progress/Pagination axe.

## Rules

1. Query by role and accessible name (`getByRole('button', { name: 'Approve payment' })`), never by class or test id unless no role exists.
2. Test behaviour users perceive: keys, focus, announced state. Don't snapshot markup.
3. Every new interactive component adds: one interaction test and one axe check.
4. Every bug fix adds a test that fails without the fix.
5. Visual check must pass before a release; review changed screenshots in `reports/visual/`.
6. After a failure, re-run only the failing test while fixing (`npx vitest run -t "name"`), then the full suite once.

## Commands

```bash
npm run check          # tokens → typecheck → lint → tests → build
npm run check:visual   # builds must exist (npm run build) — then browser checks
npx vitest run -t "Dialog"
```

## Known gaps

- jsdom doesn't do layout: overflow/visual issues are only caught by the browser check.
- No automated screen-reader testing; manual VoiceOver/NVDA passes are required quarterly (see governance).
- No pixel-diff baseline yet; screenshots are reviewed by eye. Add a diff step (Playwright `toHaveScreenshot` or a hosted service) when the system is packaged.
