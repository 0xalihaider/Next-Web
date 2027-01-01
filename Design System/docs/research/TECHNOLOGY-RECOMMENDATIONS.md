# Technology recommendations

> Research behind version 1 of the system. The current look is explained in [Art direction](../brand/ART-DIRECTION.md); findings on usability, engineering and performance still apply.

A short decision page for WOETECH teams. Detail and reasoning: [Tech stack decisions](../engineering/TECH-STACK-DECISIONS.md), [Frontend architecture](../engineering/FRONTEND-ARCHITECTURE.md), evidence: [Competitor engineering](COMPETITOR-ENGINEERING-AND-PERFORMANCE.md).

## Default stack for a new WOETECH project

| Layer | Use |
|---|---|
| Framework | Next.js App Router (TypeScript strict) |
| UI | `@woetech/design-system` (this package): Radix-based components, CSS-variable tokens |
| Styling | Design-system CSS; app-level CSS Modules or Tailwind v4 mapped to `--wt-*` tokens |
| Icons | Icons8 Forma Light Sharp (see ICONOGRAPHY.md) |
| Forms | React Hook Form + Zod |
| Server state | TanStack Query (client) / Server Components (server) |
| Client state | React state; Zustand only for complex editors |
| Motion | CSS; Motion (motion.dev) for gestures/orchestration |
| Email | react-email + Resend (or provider of choice) |
| Testing | Vitest + Testing Library + axe-core; Playwright for e2e |
| Quality | ESLint (typescript-eslint, jsx-a11y strict), Lighthouse CI |
| Monitoring | Vercel Speed Insights or `web-vitals`; error tracking (e.g. Sentry) |
| Hosting | Vercel (marketing, apps) or equivalent with edge caching |

## Decision table by situation

| If you are building… | Choose |
|---|---|
| A marketing site | Next.js static/PPR, near-zero client JS, ImageFrame with explicit sizes |
| An internal tool behind login | Vite SPA is fine |
| An AI chat/agent product | Next.js streaming routes + Conversation/AIResponse/ToolCall components |
| A workflow editor with drag and drop | Client route + Zustand + dnd-kit or Motion; WorkflowCanvas model |
| Documentation | Next.js static or Astro + MDX, Shiki at build time |
| A dashboard | Server shell + TanStack Query, DataTable (virtualise > 200 rows), BarChart/ChartContainer |

## Revisit dates

- TypeScript 7 native compiler: when typescript-eslint supports it (check Q1 2027).
- Base UI as a Radix alternative: re-evaluate mid-2027.
- StyleX: only if CSS performance becomes measurable at app scale; our CSS-variable approach is already zero-runtime.
