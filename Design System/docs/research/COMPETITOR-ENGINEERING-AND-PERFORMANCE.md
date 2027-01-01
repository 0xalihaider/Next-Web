# Competitor engineering and performance

> Research behind version 1 of the system. The current look is explained in [Art direction](../brand/ART-DIRECTION.md); findings on usability, engineering and performance still apply.

## Evidence categories

| Category | Meaning | How to read it |
|---|---|---|
| **A — Official** | Stated by the company (blog, docs, job post, open-source repo) | Fact as of the source date |
| **B — Detected** | Observed by an independent party from the outside (network, headers, bundles) | Likely true at that time; may change |
| **C — Inferred** | Reasoned from A/B evidence or common practice | Plausible, **not confirmed** |
| **D — Recommended** | What WOETECH should do | Our decision |

Confidence: **High** (A, recent, specific) · **Medium** (B, or A older than 2 years) · **Low** (C).

**Limitation:** live sites could not be fetched from this environment (proxy 403), so we did not run our own header, bundle or Lighthouse inspections. Category B items come from published third-party analyses, cited. No internal implementation is stated as fact unless the company said it.

## Findings

### Linear

| Finding | Cat. | Confidence | Source |
|---|---|---|---|
| Migrated styling from styled-components to **StyleX** (Meta's compile-time atomic CSS); reports **20–35% main-thread CPU reduction** on view-heavy pages; migration spanned **1,000+ PRs** (post dated Aug 2026) | A | High | https://linear.app/now/styling-linear-for-the-future-stylex |
| Themes generated in **LCH** from a few inputs (base, accent, contrast) | A | High | same post |
| Custom **sync engine**: client holds a local copy of workspace data, syncs deltas | A | High | https://linear.app/now/scaling-the-linear-sync-engine (2023) |
| Local store in **IndexedDB** per workspace; **MobX** observable models; full/partial bootstrap; delta packets over WebSocket keyed by `lastSyncId`; transactions queued offline | B | Medium | Independent reverse-engineering: https://github.com/Aslam97/reverse-linear-sync-engine and wzhudev's write-up on dev.to |
| `modulepreload` tags and a **service worker precaching ~1,200 assets** | B | Medium | https://performance.dev/how-linear-feels-instant |
| "Feels instant" because reads hit local data and writes are optimistic | C | Low–Medium | Inferred from the above |

### Vercel

| Finding | Cat. | Confidence | Source |
|---|---|---|---|
| **Partial Prerendering**: static shell from ISR + streamed dynamic holes; served from many regions; cache purges propagate in ~300 ms; uses Next.js Cache Components (`use cache`) | A | High | https://vercel.com/docs/partial-prerendering (updated Sep 2026) |
| CWV guidance: preload + `fetchpriority` for LCP, AVIF, `scheduler.yield()` for INP, `content-visibility`, font metric overrides for CLS | A | High | https://vercel.com/kb/guide/how-to-improve-core-web-vitals |
| **Geist** typeface is open source | A | High | https://github.com/vercel/geist-font |
| vercel.com itself is built with Next.js on Vercel | C | Medium | Inferred (company dogfooding; widely reported) |

### Stripe

| Finding | Cat. | Confidence | Source |
|---|---|---|---|
| Accessible colour system built in **CIELAB** with contrast-based levels; five levels apart guarantees **4.5:1**; custom internal tooling | A | Medium (2019) | https://stripe.com/blog/accessible-color-systems |
| Specific front-end framework of stripe.com today | — | Unknown | Could not verify (job pages and site fetch blocked) |

### Framer

| Finding | Cat. | Confidence | Source |
|---|---|---|---|
| Increased **Suspense boundaries from 1 to 151** on published sites; hydration **50–80% faster** | A | High | https://www.framer.com/blog/sites-interactive-faster/ |
| **Traffic-aware pre-rendering / dynamic optimisation** of published sites | A | High | https://www.framer.com/blog/dynamic-optimization/ |

### Raycast

| Finding | Cat. | Confidence | Source |
|---|---|---|---|
| Web team stack in job post: **Next.js, TypeScript, Radix Primitives** | A | High | https://www.raycast.com/jobs/design-engineer |
| raycast.com is a Next.js site | C | Medium | Inferred from the job post |

### Resend

| Finding | Cat. | Confidence | Source |
|---|---|---|---|
| Created and maintains **react-email** (open source) | A | High | https://github.com/resend/react-email |
| Listed as a Tailwind CSS partner | A | High | https://tailwindcss.com/partners/resend |
| resend.com uses Tailwind CSS | C | Medium | Inferred from partnership and team background |

### Shared baseline

| Finding | Cat. | Confidence | Source |
|---|---|---|---|
| "Good" CWV thresholds: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at p75 | A | High | https://web.dev/articles/defining-core-web-vitals-thresholds |

## Patterns across the leaders (C — inferred)

1. Server-rendered or pre-rendered shells with streaming, not client-only SPAs, for public pages.
2. Accessible headless primitives (Radix) under custom design systems.
3. Compile-time or zero-runtime CSS (StyleX, Tailwind, CSS variables) replacing runtime CSS-in-JS.
4. Programmatic, contrast-aware colour generation (Stripe CIELAB, Linear LCH).
5. For apps that must feel instant: local-first data with optimistic writes.

## D — Recommendations for WOETECH

| # | Recommendation | Applied in this package? |
|---|---|---|
| 1 | Next.js App Router with static/PPR marketing pages, Server Components for apps | Documented (package is framework-agnostic) |
| 2 | Zero-runtime CSS with tokens as CSS variables | **Yes** |
| 3 | Radix primitives under our own components | **Yes** |
| 4 | Perceptual colour generation with a contrast gate in the build | **Yes** (OKLCH ramps, 88-pair gate) |
| 5 | Self-hosted fonts with metric fallbacks; LCP preload | Fonts self-hosted: **yes**; metric fallback: recommended |
| 6 | Field CWV monitoring at p75 per route | Recommended |
| 7 | Granular Suspense boundaries around independent panels | Recommended for apps |
| 8 | Local-first sync only for the workflow builder if latency becomes a product issue; not by default | Recommended later |
| 9 | react-email for transactional mail, reusing resolved tokens | Recommended |

## Technologies to avoid (for WOETECH, now)

| Avoid | Why |
|---|---|
| Runtime CSS-in-JS (styled-components, Emotion) for new work | Runtime cost; poor fit with Server Components; Linear's migration away is evidence |
| Building a custom sync engine up front | Large, specialised investment; justified only by proven need |
| Heavy WebGL/3D heroes | INP/LCP cost; off-brand for B2B automation |
| Third-party font CDNs | Privacy and performance; we self-host |
| Multiple UI kits at once (shadcn + MUI + ours) | Two sources of truth |
