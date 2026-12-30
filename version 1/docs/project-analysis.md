# Project analysis

State of the project root before the website was built (December 2026).

## What existed

| Item | Finding |
|---|---|
| Application | None: no `package.json`, routes, `CLAUDE.md` or git repository |
| `Design System/` | Complete Vite package: tokens, 94 React components, brand assets, documentation, tests |
| `.claude/skills/` | 21 project skills, pinned in `skills-lock.json` |
| Parent folder | A second copy of the design system, identical at the time (excluding `node_modules`), and a zip of it. Neither was modified |
| Toolchain | Node 22.23.5, npm 10, system Google Chrome, git |
| Services | No email, database or image-generation credentials |

## Gaps found and how they were handled

| Gap | Handling |
|---|---|
| Design system written for Vite: no `'use client'`, `import.meta.env` in `Logo`, plain `<a>` in `Header` and `Footer` | Small compatible edits in the design system (listed in the audit) |
| Skills `agent-browser`, `woetech-design-system`, `woetech-content-voice`, `woetech-website-quality` do not exist | Used the design system's brand, content and testing documents, and Playwright |
| `woetech-visual-art-direction` points at `woetech-design-system/` and at three reference files and two scripts that are absent | Read the files that exist and used `Design System/` as the source |
| No company facts beyond services and positioning | Nothing about clients, team, history or results appears on the site |
| No products | `/products` says so and describes the kinds of system built to order |
| No image generation | All visuals are built in code, which the art direction skill requires for UI and diagrams anyway |

## Decisions taken with the owner

Contact delivery through Resend; canonical domain `https://woetech.com`; no public email address; no products yet.

## Versions installed

Next 16.5.1, React 19.3.1, TypeScript 6.0, radix-ui 1.8.4, lucide-react 1.x, Vitest 5.1, ESLint 9, playwright-core, axe-core 4.14. TypeScript stays on 6 because the lint toolchain used by the design system does not yet support 7.

## Recommendations

1. Delete or re-sync the parent-folder copy of the design system. It no longer matches the one the website uses.
2. Publish the design system as a package before a second product consumes it.
3. Fix the art direction skill's paths and add or remove the files it references.
