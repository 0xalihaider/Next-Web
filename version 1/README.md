# WOETECH website

Next.js 16.5 (App Router), React 19.3, TypeScript 6. The visual direction is explained in `Design System/docs/brand/ART-DIRECTION.md`. Styling and components come from `Design System/` in this folder (no Tailwind). Every page is statically generated.

## Setup

```bash
npm ci                       # Node 22 or newer
cp .env.example .env.local   # fill in to enable the contact form (see below)
npm run dev                  # http://localhost:3000
```

Do not run `npm install` inside `Design System/` in this folder: a second copy of React and Radix there would be picked up by the website build. Run the design system's own checks from a copy.

## Commands

| Command | Does |
|---|---|
| `npm run dev` | development server |
| `npm run check` | typecheck, lint, unit tests, production build |
| `npm run build && npm start` | production build and server |
| `npm run build && npm run qa` | browser QA in system Chrome (ports 4100 to 4102), screenshots to `reports/qa/shots/` |
| `npm run art` | re-render the social cards and example screens into `public/images/` (needs Chrome) |

## Environment variables

See `.env.example`. `NEXT_PUBLIC_SITE_URL` sets canonical URLs and the sitemap. `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` enable the contact form; until all three are set the form tells visitors it cannot send.

## Production build and deployment

1. Set the environment variables in the host (Vercel or any Node 22 host).
2. `npm ci && npm run build`, then `npm start` (or let the host run the build).
3. The deployment must include `Design System/`, because the app imports it at build time.

## Where to change things

| To change | Edit |
|---|---|
| Service page copy and diagrams | `src/content/services.ts` |
| Page titles and descriptions, footer links | `src/content/site.ts` |
| System kinds on `/products` | `src/content/systems.ts` |
| Home, about, contact copy | `src/app/**/page.tsx` |
| Line drawings for services and pages | `src/content/figures.json` |
| Home page chart | `src/components/chart/morning.ts` |
| Social cards and example screens | `scripts/generate-og.mjs`, `scripts/generate-concepts.mjs` |
| Layout styling | `src/app/site.css` (tokens only) |

## Claude Code skills

`.claude/skills/` holds twelve project skills (design, Next.js, design system, responsive, motion, accessibility, performance, SEO, imagery, code quality, UI audit, QA). `CLAUDE.md` says when to use each.

Documentation is in `docs/`.
