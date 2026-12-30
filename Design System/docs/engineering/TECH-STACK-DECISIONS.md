# Tech stack decisions

Status: **approved for the design-system package** (this repository) and **recommended** for WOETECH product builds. Versions are those installed on 2026-12-08.

## What this package uses

| Concern | Choice | Version | Why | Essential? |
|---|---|---|---|---|
| UI runtime | React | 19.3 | Industry default for product UI; Radix, cmdk, react-email all target it; Server Components available when paired with Next.js | Essential |
| Language | TypeScript (strict) | 6.0 | Typed component APIs are the documentation agents and IDEs read. 7.x (native compiler) not yet supported by typescript-eslint's peer range at install time; revisit in Q1 2027 | Essential |
| Build (this package) | Vite | 8.4 | Fast dev server, simple static build for the showcase, library mode available for packaging | Essential |
| Styling | Plain CSS + custom properties + `@layer` | — | Zero runtime cost, framework-agnostic tokens, works in RSC, email and static pages; theme via one attribute | Essential |
| Tokens | W3C DTCG JSON + own build script | — | One source of truth; ~250 lines of script we control; contrast gate in the build | Essential |
| Accessible primitives | `radix-ui` (unified package) | 1.8 | Battle-tested focus management and ARIA for dialog, menu, popover, tabs, tooltip, toast, navigation menu, accordion; unstyled | Essential |
| Command palette | cmdk | 1.1 | Accessible fuzzy command menu used widely in product apps | Optional (product only) |
| Icons | Icons8 Forma Light Sharp, as local mask sheets | n/a | One thin outline family with square corners; no package, no JavaScript drawings. Replaced lucide-react in December 2026. Icons8 licence applies | Essential |
| Fonts | Fontsource (self-hosted) | 5.3 | No third-party font requests; versioned; variable Funnel Display and Funnel Sans | Essential |
| Unit/component tests | Vitest + Testing Library + jsdom | 5.1 / 16 / 31 | Vite-native, fast, same config | Essential |
| A11y testing | axe-core | 4.14 | Automated WCAG rule checks in unit tests and in the browser check | Essential |
| Lint | ESLint 9 + typescript-eslint + jsx-a11y (strict) + react-hooks | — | Catches a11y and hook bugs at author time; custom rule bans raw hex in components | Essential |
| Browser checks | playwright-core (system Chrome) | 1.65 | Viewport, overflow, console and axe checks with screenshots, no browser download | Essential for CI |

## Evaluated options

| Option | Verdict | Reasoning |
|---|---|---|
| **Next.js (App Router)** | **Recommended for WOETECH websites and SaaS apps** (not used in this package) | Static/ISR marketing pages, Server Components, streaming, image and font optimisation, first-class on Vercel. This design system is framework-agnostic so it drops in. |
| Vite SPA | Used here; recommended for internal tools and embedded widgets | No SSR needed for a showcase; simplest output |
| Astro | Optional for docs/marketing-only sites | Excellent static performance; React islands can host these components |
| Tailwind CSS v4 | Not adopted for the system; allowed in apps if mapped to tokens | The system's tokens are CSS variables, which Tailwind v4 can consume via `@theme`. Adopting it here would duplicate the styling API |
| shadcn/ui | Not adopted | Copy-in components are a good starting point, but our components already wrap Radix with WOETECH tokens; adopting both would create two sources of truth |
| React Aria Components | Strong alternative; not adopted | Excellent a11y and i18n (date pickers!). Chosen later if we need complex date/time or virtualised collections |
| Base UI | Watch | Promising headless library from the Radix/MUI authors; revisit when ecosystem is mature for our needs |
| CVA / tailwind-variants | Not needed | We express variants as `data-*` attributes + CSS, typed in TS unions |
| Motion (motion.dev) | Approved when needed | For orchestrated or gesture-driven motion (drag in workflow builder). CSS covers all current needs |
| GSAP | Marketing only, case by case | Powerful timeline tool; heavy for product UI; now free for commercial use |
| React Hook Form + Zod | **Recommended for app forms** | Our Field/Input are uncontrolled-friendly and forward refs, so they work with RHF `register`; Zod schemas can be shared with APIs |
| TanStack Query | **Recommended for server state in apps** | Caching, retries, optimistic updates for runs/agents lists |
| Zustand | Optional for client state | Small; only where React state + context get awkward (workflow builder) |
| Playwright Test | Recommended for app e2e | We use playwright-core for checks; full test runner in product repos |
| Storybook | Optional | The showcase already renders every component; add Storybook if a team needs isolated stories and visual-diff SaaS |
| Chromatic / visual-diff service | Optional | Our screenshots are stored in `reports/visual/`; a hosted diff adds review workflow |
| Vercel Speed Insights / `web-vitals` | **Recommended in production** | Field CWV data (p75 LCP/INP/CLS) per route; `web-vitals` library if not on Vercel |
| react-email + Resend | Recommended for transactional email | React components for email, can reuse tokens (resolved values from `tokens.generated.ts`) |

## Rules

- Don't add a dependency for something CSS or the platform already does.
- Every new runtime dependency needs: bundle cost (gzip), maintenance status, licence, and a11y impact noted in the PR.
- Prefer one library per concern.
