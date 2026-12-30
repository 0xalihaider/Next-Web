# QA report

> Written before the version 2 redesign of 22 December 2026. Kept as a record; screenshots and measurements describe the earlier site.

This records the first build. For results after the visual redesign (1638 of 1638 browser checks, new Lighthouse figures), see `ui-ux-refinement-report.md`.

Run on 13 December 2026, Linux, Node 22.23.5, system Google Chrome, on a shared development machine. Only tests that were executed are listed.

## Results

| Check | Command | Result |
|---|---|---|
| Types | `npm run typecheck` | Pass |
| Lint (Next, TypeScript, jsx-a11y strict) | `npm run lint` | Pass |
| Unit tests | `npm test` | 23 of 23 |
| Production build | `npm run build` | Pass, all pages static |
| Browser suite | `npm run qa` | 1112 of 1112 |
| Development mode, 13 routes | one-off script | No console errors or warnings |
| Design system typecheck, lint, tests, build | `npm run check` in a copy | Pass, 18 of 18 tests |
| Design system showcase | `npm run check:visual` in a copy | 8 widths, no overflow, console or axe findings |

The development-mode run and Lighthouse ran before the last change (closing the mobile menu from its call to action). Everything else ran after it.

## What the browser suite covers

13 routes at 320, 390, 768, 1024, 1280, 1440 and 1920px: status, horizontal overflow, images, single `h1`, heading order, fonts, metadata, JSON-LD parsing, 24px target size, console errors, axe (WCAG 2.0 to 2.2 A and AA plus best practice, at 390 and 1440).

Also: internal links and anchors, sitemap, robots, manifest, social image, 404, skip link, keyboard use of the desktop menu and FAQ, focus ring, client-side navigation, mobile menu focus trap, Escape and closing, the approval example (approve, reject, run again), the form (validation, focus, not configured, provider failure, loading, success, kept text, without JavaScript) and reduced motion.

The form's send path was tested against a local mock of Resend. **No real email has been sent.**

Screenshots are written to `reports/qa/shots/` (not committed). Pages were also reviewed by eye.

## Lighthouse 13.8 (local production server, median of 3 runs)

| Route | Device | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| `/` | mobile | 96 | 100 | 100 | 100 | 1.26s | 0 | 237ms |
| `/` | desktop | 100 | 100 | 100 | 100 | 0.33s | 0 | 32ms |
| `/services` | mobile | 98 | 100 | 100 | 100 | 0.92s | 0 | 173ms |
| `/services` | desktop | 100 | 100 | 100 | 100 | 0.26s | 0 | 18ms |
| `/services/ai-agent-development` | mobile | 97 | 100 | 100 | 100 | 0.92s | 0 | 198ms |
| `/services/ai-agent-development` | desktop | 100 | 100 | 100 | 100 | 0.26s | 0 | 27ms |
| `/contact` | mobile | 97 | 100 | 100 | 100 | 0.92s | 0 | 182ms |
| `/contact` | desktop | 100 | 100 | 100 | 100 | 0.26s | 0 | 21ms |

Transfer per page: JavaScript about 173 KB, CSS 24 KB, fonts 22 to 39 KB, images 35 KB.

Lab figures on localhost, so there is no real network distance. TBT varies with machine load: single mobile runs reached 560ms here, and above 1,500ms while the machine was heavily loaded. INP needs real visitors and was not measured.

Against the design system's budgets: LCP, CLS and CSS pass. **JavaScript fails** (173 KB against 90 KB). The split between framework and site code was not measured.

## Defects found and fixed

| Defect | Found by |
|---|---|
| Live workflow connector invisible on a horizontal line | Screenshot review |
| Workflow nodes squeezed into a narrow column on phones | Screenshot review |
| Footer and breadcrumb links under 24px tall | Browser suite |
| Mobile menu stayed open after "Discuss your project" | Code review, then a failing check |
| All service page copy shipped to every visitor's browser | Code review, then a failing test |

## Not tested

- Firefox, Safari, iOS or Android devices.
- Screen readers (NVDA, VoiceOver, TalkBack).
- Forced colours, and text-only zoom at 200%.
- A real Resend account, or a deployed environment.
- Load or security testing.
