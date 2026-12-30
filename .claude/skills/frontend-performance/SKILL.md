---
name: frontend-performance
description: Web performance engineering for WOETECH: Core Web Vitals (LCP, INP, CLS), JavaScript budget, images, fonts, CSS and Lighthouse. Use when adding dependencies, client components, images or fonts, and before release.
---

# Frontend performance (WOETECH)

## When to activate

Adding a dependency, a client component, an image, a font, an animation, or third-party script; investigating slowness; before release.

## Budgets (keep or improve)

| Metric | Target (mobile, Lighthouse) |
|---|---|
| LCP | under 2.0s (current pages measured around 1s) |
| CLS | 0 |
| TBT / INP | TBT under 200ms; INP under 200ms in the field |
| First-load JS | do not grow without a written reason; `tests/client-bundle.test.ts` guards client imports |
| Images | hero under 150 KB (AVIF/WebP), others under 100 KB at the largest served size |

## Rules

1. **Server Components by default**; client components are small leaves. Check `npm run build` output for route sizes.
2. **No heavy libraries for small jobs.** Icons come from `@ds/icons`: masks on one small sheet, no icon package. No animation library unless justified (see `animation-and-interaction`).
3. **Images:** stored locally under `public/images/`, served through `next/image` (AVIF and WebP negotiated automatically, configured in `next.config.ts`). Always set `width`/`height` or `fill` with `sizes`. The LCP image uses `preload` and `fetchPriority="high"`; everything else stays lazy. Decorative backgrounds never become the LCP element if text can be.
4. **Fonts:** self-hosted through `next/font/local`, `display: swap`, two families of about 17 KB each. Do not add more weights or families.
5. **CSS:** component stylesheets are imported on the routes that use them, not globally. Avoid large `box-shadow`/`filter: blur` on big areas, which hurt paint.
6. **Third parties:** none today. Any analytics must load after interaction or with `next/script` `strategy="lazyOnload"`, and must be documented.
7. **Caching:** pages are static; keep them static.

## Workflow

1. Measure first: `npm run build && npm start`, then Lighthouse (mobile and desktop, median of 3) or `scripts/bench.mjs`.
2. Change one thing.
3. Measure again and record the numbers in `docs/`.

## Image optimisation pipeline

- Real media is listed in `src/content/media.ts`. Videos use `preload="none"` with a poster; `next/image` serves AVIF or WebP.
- Next's optimiser resizes per `sizes`; source files are capped at 2x the largest displayed width.
- Check sizes with `ls -lh public/images/**`.

## Common mistakes

- `'use client'` at page level.
- Unsized images causing CLS.
- Preloading several images.
- Using `quality` values not in `images.qualities` (Next 16 requires the allowlist).
- Measuring dev mode instead of a production build.

## Verification checklist

- [ ] Production build measured, not dev.
- [ ] LCP element identified and optimised.
- [ ] CLS 0 at 390 and 1440.
- [ ] No new client JavaScript without reason.
- [ ] Numbers recorded with date and machine noted.
