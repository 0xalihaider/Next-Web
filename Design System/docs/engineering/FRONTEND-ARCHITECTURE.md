# Frontend architecture

How WOETECH products should be built with this system. The rendering strategy depends on the product type.

| Product type | Framework | Rendering | Data | Notes |
|---|---|---|---|---|
| **Marketing website** | Next.js App Router | Static (SSG) with ISR for CMS content; Partial Prerendering where a personalised hole exists | Headless CMS fetched at build/revalidate | Ship near-zero client JS: Header/MobileNavigation and forms are the only client components. LCP image preloaded with `fetchpriority="high"` |
| **SaaS application** | Next.js App Router (or Vite SPA for authenticated-only tools) | Server Components for shells and first data; client components for interactive regions | TanStack Query for mutable server state; Server Actions or REST/RPC for writes | Route-level code splitting; Suspense boundaries per panel, not per page |
| **Documentation** | Next.js (static) or Astro | Fully static | MDX | CodeBlock highlighting at build time (Shiki) — no client highlighter |
| **AI application** | Next.js | Server Components + streaming responses (Route Handlers / server-sent events) | Streaming text into AIResponse; tool calls as structured events | Never block first paint on a model call. Show run state immediately; stream tokens; keep `aria-busy` until complete |
| **Dashboard** | Next.js or Vite SPA | Shell server-rendered, data client-fetched with polling or WebSocket | TanStack Query with background refetch | Virtualise tables > 200 rows; charts render SVG on server when static |
| **Automation/workflow builder** | Vite SPA or Next.js client route | Client-heavy | Local state (Zustand) + sync to API; optimistic updates | Canvas uses the WorkflowCanvas model; add drag via Motion or dnd-kit when editing is needed |

## Layering inside an app

```
app/ (routes, layouts, data loading)
  └─ features/<domain>/ (agents, runs, workflows: composed screens + hooks)
       └─ @woetech/design-system (components, tokens, styles)  ← this package
```

Features compose components; they don't restyle them. If a feature needs a new look, that's a design-system change.

## Packaging this system

Current state: source package (copy `src/components`, `src/styles`, `tokens/`). Next step: Vite library mode build to `@woetech/design-system` with `exports` for `./components`, `./styles.css`, `./tokens`, published to a private registry. Components are ESM, side-effect-free except CSS imports.

## Theming in apps

Set `data-theme` on `<html>` server-side from a cookie to avoid a flash; fall back to `prefers-color-scheme`. The showcase uses a localStorage inline script because it is static.

## Server Components compatibility

Components without state or effects (layout, Badge, Card, Metric, etc.) are server-safe. Interactive components use hooks or Radix and must be in client boundaries; mark the barrel exports accordingly (`'use client'` at the top of interactive modules) when packaging for Next.js.
