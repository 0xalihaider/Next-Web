# Performance regression report

> Written before the version 2 redesign of 22 December 2026. Kept as a record; screenshots and measurements describe the earlier site.

13 December 2026, Next 16.5.1 (App Router, Turbopack), Chrome 156, one 4-CPU Linux machine, production builds.

## Verdict

| Criterion | Budget | Result | Status |
|---|---|---|---|
| Initial JavaScript, compressed | 90 KB at most | 145.9 to 149.3 KB | **Failed** |
| CSS, compressed | under 30 KB with margin | 26.0 KB | Passed |
| Mobile TBT change | measurable and repeatable | ranges overlap | Inconclusive |
| CLS | 0.1 at most | 0.000 (lab) | Passed |
| LCP | 2.5 s at most | 1.23 s (lab, simulated) | Passed |
| INP | 200 ms at most | needs real users | Not tested |
| Phone home page about 1,100px too long | recover it | 2,491px shorter than `dd7f973` | Passed |

## Method

Weight: `node scripts/weigh.mjs <base>`. Compressed bytes on the wire (CDP `encodedDataLength`, headers included) for every script and stylesheet until the network is idle, at 390×844. It reproduced the earlier Lighthouse figures exactly (173.7 and 30.1).

Timing: `node scripts/bench.mjs <urlA> <urlB>`. Lighthouse 13.8, mobile preset, 5 runs each, A and B alternated.

## Weight by route

Before is commit `dd7f973`.

| Route | JS before | JS after | CSS before | CSS after |
|---|---|---|---|---|
| `/` | 173.7 | 149.3 | 30.1 | 26.0 |
| `/products` | 170.2 | 145.9 | 30.1 | 26.0 |
| `/services` | 170.2 | 145.9 | 30.1 | 26.0 |
| `/services/ai-automation` | 173.7 | 149.3 | 30.1 | 26.0 |
| `/about` | 170.2 | 145.9 | 30.1 | 26.0 |
| `/contact` | 173.7 | 149.3 | 30.1 | 26.0 |

Fonts are unchanged: 38.8 KB, or 22.2 KB on `/contact`.

## Why 90 KB is not met

An **empty** Next 16.5.1 App Router app transfers **135.6 KB** of JavaScript (react-dom about 71 KB, router client about 47 to 50 KB, plus runtime). The site's own share on the home page fell from 38.1 KB to 13.7 KB. Even at zero it would still be 45.6 KB over.

The owner chose to keep App Router and trim. The budget has not been changed.

| Option | What it costs | Measured here |
|---|---|---|
| Keep App Router, set its real floor as the budget (for example 150 KB) | Owner changes the standard | Yes: current figures |
| Pages Router with `unstable_runtimeJS: false` | Rewrite of routes; unstable API; menu, demo and form need hand-written scripts | No |
| Move the marketing site to a framework that ships no runtime by default (Astro, for example) | Rewrite; contact route and metadata move | No |

## What was changed

JavaScript:
- Header: native `popover` and `<dialog>` instead of the Radix menu and dialog.
- Hero demo: only the approval control is a client component; the workflow and log are server-rendered and switched by CSS.
- `error.tsx`: plain button, so the spinner code no longer ships on every route.

CSS:
- `site.css` rewritten down to the classes in use.
- Design system stylesheets split so a page loads only what it uses (`frame.css`, `status.css`, `sections.css`, `alert.css`, `spinner.css`). Rules are unchanged apart from moving; a copy of the design system passed its own check (tokens, contrast pairs, 18 tests, build) with all five splits in place.
- Turbopack `cssChunking: 'graph'` was tried, measured worse (28.6 KB against 27.9 KB at the time) and removed.

## Page height at 390px

| Route | `3b811d5` | `dd7f973` | Now |
|---|---|---|---|
| `/` | 9,502 | 10,654 | 8,163 |
| `/products` | 4,394 | 5,508 | 5,251 |
| `/services` | 3,849 | 5,553 | 4,718 |
| `/services/ai-automation` | 6,256 | 7,630 | 6,590 |
| `/about` | 4,493 | 5,055 | 4,928 |
| `/contact` | 2,937 | 2,971 | 2,884 |

Products, services and service pages are still longer than at `3b811d5`, because they now carry pictures.

## Timing, home page

Median with range, `dd7f973` against the new build.

| Session | Load average | TBT before | TBT after | FCP and LCP, both |
|---|---|---|---|---|
| Quieter, before the review fixes | 0.7 to 2.6 | 105 ms (95 to 152) | 102 ms (89 to 308) | 1.23 s |
| Final build | 2.7 to 4.0 | 274 ms (161 to 296) | 158 ms (131 to 369) | 1.23 s |

TBT is **inconclusive**. The ranges overlap and the second session ran with the machine near full load. FCP and LCP did not change.
