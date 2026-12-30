# Performance standards

## Core Web Vitals targets (field data, 75th percentile, mobile and desktop separately)

| Metric | Target | Source |
|---|---|---|
| LCP | ≤ 2.5 s | web.dev "Defining the Core Web Vitals metrics thresholds" |
| INP | ≤ 200 ms | same |
| CLS | ≤ 0.1 | same |
| TTFB (supporting) | ≤ 0.8 s | web.dev TTFB guidance |

Reference: https://web.dev/articles/defining-core-web-vitals-thresholds

## Budgets (per route, compressed)

| Surface | JS (initial) | CSS | Fonts | LCP image |
|---|---|---|---|---|
| Marketing page | ≤ 90 KB | ≤ 30 KB | ≤ 2 files preloaded (Funnel Display and Funnel Sans, about 17 KB each) | AVIF/WebP, ≤ 150 KB, explicit size |
| App route | ≤ 200 KB (shell) + lazy features | ≤ 40 KB | same | — |
| Docs page | ≤ 60 KB | ≤ 30 KB | same | — |

**Current showcase build** (all 94 components on one page, which is far heavier than any real route): JS ≈ 156 KB gzip split into react (64 KB), radix (46 KB) and app (45 KB) chunks; CSS 17 KB gzip. Real pages import only what they use.

## Practices

- **Fonts:** self-hosted woff2, `font-display: swap`, preload only the Latin subset used above the fold, metric-matched fallback to avoid layout shift.
- **Images:** width/height always set (ImageFrame requires them), `loading="lazy"` below the fold, `fetchpriority="high"` + preload for the LCP image, AVIF/WebP with responsive `srcset`.
- **JS:** server-render by default; client components only for interactivity; code-split routes and heavy widgets (CommandMenu, charts, workflow editor); no animation library for simple transitions.
- **INP:** keep event handlers under ~50 ms; break long work with `scheduler.yield()` (with a `setTimeout` fallback) or move it off the main thread; debounce search input; virtualise long lists; use `content-visibility: auto` on long off-screen sections.
- **CLS:** reserve space for skeletons, embeds, ads, toasts (toasts are overlay, don't push content); no late-loading banners above content.
- **Caching:** hashed asset filenames (Vite does this) with long-lived immutable caching; HTML revalidated.
- **Third parties:** no third-party scripts on marketing pages without a budget line and `async`/`defer`; analytics via a lightweight, consented script.

## Measuring

- Lab: Lighthouse CI on PRs for key routes (mobile profile).
- Field: Vercel Speed Insights or the `web-vitals` library reporting to analytics, segmented by route and device.
- Regressions over budget block release unless the owner signs off.
