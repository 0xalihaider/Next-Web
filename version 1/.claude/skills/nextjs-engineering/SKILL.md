---
name: nextjs-engineering
description: Senior Next.js 16 App Router engineering for the WOETECH site: routing, Server and Client Components, Server Actions, metadata, caching, images, errors and deployment. Use for any change under src/app or any new route, data flow or build issue.
---

# Next.js engineering (WOETECH)

## When to activate

- Adding or changing a route, layout, metadata, sitemap, robots or manifest.
- Deciding whether something is a Server or Client Component.
- Forms, Server Actions, caching, revalidation, `next/image`, `next/font`, build or deployment issues.

## Ground truth first

This project runs **Next.js 16.5 with React 19.3 and TypeScript 6**. APIs changed in 16. Before writing code, read the matching guide in `node_modules/next/dist/docs/` (for example `app/api-reference/components/image.md`). Do not rely on memory of Next 13 to 15.

Facts verified in this project's docs:

- `next/image`: `priority` is deprecated. Use `preload` for a known LCP image, `loading="eager"` to disable lazy loading, and add `fetchPriority="high"` when needed.
- `images.qualities` is required in `next.config.ts` for any quality other than 75.
- Dynamic route props: use the global `PageProps<'/services/[slug]'>` helper; `params` is a Promise and must be awaited. Run `npm run typecheck` (`next typegen && tsc`) to regenerate route types.
- `dynamicParams = false` plus `generateStaticParams` keeps service pages fully static.

## Architecture of this site

- `src/app/` routes: `/`, `/products`, `/services`, `/services/[slug]`, `/about`, `/contact`, plus `not-found.tsx`, `error.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts`.
- `src/content/` holds all copy as typed data (`services.ts`, `site.ts`, `systems.ts`). Pages render content; they do not own it.
- `src/lib/seo.ts` builds metadata and JSON-LD. `src/lib/contact/` validates and sends the contact form.
- `src/app/contact/actions.ts` is the only Server Action. It validates on the server and never trusts the client.
- Design system components are imported through `@ds/*` (`Design System/src/*`).

## Rules

1. **Server Components by default.** Add `'use client'` only for state, effects, browser APIs or event handlers, and push the boundary as deep as possible. Pass only serialisable, minimal props (see `serviceLinks` in `layout.tsx`).
2. **Static first.** Every page here is static. Do not introduce `cookies()`, `headers()` or uncached fetches into a page without a reason written in the PR.
3. **Metadata via `pageMetadata()`** in `src/lib/seo.ts` so canonical, Open Graph and Twitter stay consistent. Add new pages to `pages` in `src/content/site.ts`; the sitemap reads from there.
4. **Server Actions** validate with `src/lib/contact/validate.ts`-style pure functions that are unit tested; return typed state for `useActionState`; never throw raw errors at the user.
5. **Errors and loading:** keep `error.tsx` (client) and `not-found.tsx` meaningful. Add `loading.tsx` only for segments that actually suspend.
6. **Images:** `next/image` with explicit `width`/`height` or `fill` + `sizes`. Decorative art gets `alt=""`. See `frontend-performance`.
7. **Fonts:** `next/font/local` from `@fontsource` files, already set up in `layout.tsx`. Do not add Google Fonts requests.
8. **Environment:** server-only secrets (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) never get a `NEXT_PUBLIC_` prefix. Document new variables in `.env.example`.
9. **Security headers** live in `next.config.ts`. Keep them when editing.

## Deployment

- `npm run check` must pass (typecheck, lint, unit tests, build).
- The deployment must include `Design System/`, because the app imports it at build time.
- Set `NEXT_PUBLIC_SITE_URL` to the production origin so canonical URLs and the sitemap are correct.
- Node 22 or newer.

## Common mistakes

- Marking a whole page `'use client'` for one toggle.
- Importing a large client library into a shared layout.
- Using `priority` on images (deprecated) or a quality not in `images.qualities`.
- Hard-coding titles in pages instead of `src/content/site.ts`.
- Reading `process.env` in client components.

## Verification checklist

- [ ] Read the relevant guide in `node_modules/next/dist/docs/`.
- [ ] `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` pass; build output shows routes as static.
- [ ] No new client component without a reason.
- [ ] New pages appear in the sitemap and have unique metadata.
