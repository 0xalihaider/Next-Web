# Website architecture

## Sitemap

```
/                                   Home
├── /products                       Kinds of system built to order
├── /services                       Grouped index
│   ├── ai-agent-development
│   ├── ai-automation
│   ├── custom-software-development
│   ├── web-application-development
│   ├── business-process-automation
│   ├── ai-integrations
│   ├── saas-development
│   └── technical-consulting
├── /about
└── /contact
```

Thirteen indexable pages, all within two clicks of home. Unknown service slugs return 404 (`dynamicParams = false`).

## Navigation

Header: Services (menu with all eight and the index), Products, About, Contact, and "Discuss your project". Below 64rem it becomes a full-screen menu. Footer: services in two columns and company links. Breadcrumbs on every page below home.

## Internal linking

Home links to the services, the index and each system kind. System kinds link to their services. Each service links to three related ones. Every page ends with a route to `/contact` except contact itself.

## Rendering

All pages are static. The one server action is the contact form.

| Client component | Why |
|---|---|
| `SiteHeader` | Menu state and current-page marking |
| `RunApproval` | Approve or reject in the home page example |
| `ContactForm` | Pending, error and focus handling |
| `error.tsx` | Required by Next.js |

The running chart and the service examples are not client components: they switch with radio buttons and CSS, so they work without JavaScript. Page copy is kept out of client components; `tests/client-bundle.test.ts` enforces it.

## Source layout

```
src/app/          routes, metadata files, site.css, contact/actions.ts
src/components/   site/, sections/, chart/, figure/, demos/, scenes/, diagrams/, hero/, art/, contact/
src/content/      services, pages, system kinds (typed data), figures.json
src/lib/          seo.ts, contact/{limits,validate,send}.ts
tests/            contact, content and SEO, client bundle, chart, images and drawings
scripts/qa.mjs    browser checks
```

## Homepage composition

Statement and running chart, the approval a visitor settles, four kinds of work each with a working example, which tool fits, process, builds, closing band. No case studies section, because none are verified.

## Contact flow

Browser form, then server action, then validation, honeypot check and Resend. Success is shown only if Resend returns 2xx. Missing configuration and provider failures show distinct errors and keep the typed text. Validation also works with JavaScript disabled.
