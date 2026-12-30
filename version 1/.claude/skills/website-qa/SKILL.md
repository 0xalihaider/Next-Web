---
name: website-qa
description: Frontend QA for the WOETECH site: production build, routes, links, images, console errors, responsive, accessibility, performance and visual checks, reported honestly. Use before any delivery, after significant changes, or when asked to test or verify.
---

# Website QA (WOETECH)

## When to activate

Before handing over work, after changes to routes, layout, dependencies or images, and whenever someone asks "does it work?".

## Honesty rule

Only report a check as passed if you ran it in this session and saw it pass. Record the exact command, date, environment and result. Mark anything not run as "not tested" with the reason.

## Test layers and commands

| Layer | Command | Covers |
|---|---|---|
| Types | `npm run typecheck` | route types and TS |
| Lint | `npm run lint` | Next, TypeScript, jsx-a11y strict |
| Unit | `npm test` | content invariants, contact validation and send, client bundle guard |
| Build | `npm run build` | production compile; check every route is static |
| All of the above | `npm run check` | |
| Browser suite | `npm run build && npm run qa` | 13 routes x 7 widths: status, overflow, images, h1 and heading order, fonts, metadata, JSON-LD, target size, console errors, axe, links, sitemap, robots, manifest, OG image, 404, skip link, keyboard menus, mobile menu, approval demo, contact form states, reduced motion. Screenshots in `reports/qa/shots/` |
| Navigation | `node scripts/nav-check.mjs` | client-side navigation |
| Performance | `node scripts/bench.mjs`, Lighthouse | LCP, CLS, TBT |

`npm run qa` needs system Google Chrome (`playwright-core` uses the `chrome` channel) and free ports 4100 to 4102.

## Workflow

1. `npm ci` on a clean checkout (do not run `npm install` inside `Design System/`).
2. `npm run check`. Fix failures; re-run only what failed while fixing.
3. `npm run build && npm run qa`.
4. Open screenshots for each route at 390, 768 and 1440 and look at them; check images loaded and art crops well.
5. Run the contact form in "not configured" mode; it must explain it cannot send. Real email sending requires Resend credentials: not testable without them.
6. Record results in `DELIVERY_REPORT.md` or `docs/qa-report.md`.

## Manual checks automation does not cover

- Real devices (iOS Safari, Android Chrome) and screen readers.
- Production deployment, CDN caching and real domain metadata validators.
State these as not tested unless actually done.

## Common mistakes

- Running against `next dev` and calling it production verified.
- Ignoring console warnings.
- Reporting "all tests pass" after editing files since the last run.
- Disabling a failing check instead of fixing the cause.

## Verification checklist

- [ ] `npm run check` passed after the last code change.
- [ ] `npm run qa` passed after the last build.
- [ ] Screenshots reviewed by eye.
- [ ] Results and limitations written down with dates.
