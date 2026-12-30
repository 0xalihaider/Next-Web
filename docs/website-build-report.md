# Website build report

> Written before the version 2 redesign of 22 December 2026. Kept as a record; screenshots and measurements describe the earlier site.

13 December 2026.

## Delivered

Home, products, services index, eight service pages, about, contact, 404, error page, sitemap, robots and manifest. All on the existing design system. See `website-architecture.md`.

## Design system

Used as the only source of colour, type, spacing and components. Changes and extensions are listed in `design-system-audit.md`.

## Skills

| Skill | Use |
|---|---|
| brainstorming | Questions and plan before building |
| woetech-visual-art-direction, frontend-design | Visual direction |
| copywriting | Page copy |
| test-driven-development | Contact flow and the fixes |
| web-design-guidelines, vercel-react-best-practices, vercel-composition-patterns | Review after building |
| impeccable | Its craft checklist only; its full workflow and scripts were not run |
| schema, seo-audit, site-architecture, cro, copy-editing | Read after building, as a check on decisions already made. No full audit was run |

Missing: `agent-browser`, `woetech-design-system`, `woetech-content-voice`, `woetech-website-quality`. `product-marketing` was not run; `.agents/product-marketing.md` was written by hand. `writing-plans` was not used.

## Known departures from the review guidance

- Headings and buttons use sentence case (the design system's rule), not title case.
- The brand name is not marked `translate="no"`.
- Leaving the contact page with unsent text gives no warning.

## Remaining

### Needed before launch

1. Resend: API key, verified sender domain and recipient, set as in `.env.example`. Until then the form tells visitors it cannot send.
2. Confirm the statements listed in `content-strategy.md`.
3. A privacy notice reviewed by someone qualified. The form collects personal data and none exists.
4. Rate limiting on the contact form. It has a honeypot and length limits only.
5. Hosting and domain. The deployment must include the `Design System/` folder.

### Worth doing soon

- Content Security Policy (basic security headers are set).
- Real device and screen reader testing.
- Analytics and Search Console.
- Structured data validators once online.
- Reduce or re-set the JavaScript budget.

### When they exist

Case studies, testimonials, products, a public email address, social profiles.

## Repository

Local git on `main`. Nothing has been pushed or deployed.
