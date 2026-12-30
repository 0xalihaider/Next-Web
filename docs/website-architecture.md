# Website architecture

Updated 22 December 2026. The audit that led here is in `architecture-audit.md`.

## Sitemap and page jobs

| Page | Its one job | For | Ground it opens on |
|---|---|---|---|
| `/` | Say what WOETECH does, show how its systems behave, start a conversation | Someone who has just arrived | Ink |
| `/services` | Find the service that matches a problem | Someone who knows the problem, not the answer | Ink |
| `/services/<slug>` (8) | Decide whether this service fits, and what comes with it | Someone comparing options | Ink |
| `/products` | Show the three kinds of system the services add up to, and say plainly that nothing is sold off the shelf | Someone looking for a product | Paper |
| `/about` | Show how WOETECH thinks and what it holds itself to | Someone doing due diligence | Paper |
| `/contact` | Send a useful first message | Someone ready to talk | Paper |

Thirteen indexable pages, all within two clicks of home. Unknown service slugs return 404 (`dynamicParams = false`).

Services are grouped one way everywhere (`serviceGroups` in `src/content/services.ts`): the menu, the services page and the footer all read from it.

## Home: one story

| # | Section | What it answers | Composition | Ground |
|---|---|---|---|---|
| 1 | Hero | What is this company? | Words over the dark side of one full-width photograph | Ink |
| 2 | What we build | Which kinds of work? All eight services, each once | Four identical cards, then four links | Paper |
| 3 | A rule, a model or a person? | How do the systems decide, and when is a person asked? | Interactive, half and half | White |
| 4 | One request, passed along | How do applications, automation, agents and people work together? | Editorial split, picture to the window edge | Ink |
| 5 | Applications on any screen | What kinds of application? To `/products` | Heading beside ruled rows, no picture | Paper |
| 6 | A system, not a pile of screens | Why trust it? Rules written as tests. To `/about` | Full-width visual | Ink |
| 7 | First conversation to running system | What happens if I start? | Numbered process | White |
| 8 | Which process would you fix first? | How do I start? | Closing invitation | Coral |

## Service pages: one order, different content

Opening, problem, what goes into it, one example, how it works, handover and questions, related services, closing question. `npm run qa` checks the order on all eight.

The example is where the pages differ: a table of limits (agents), a piece of work before and after (AI automation, process automation, integrations, SaaS), a photograph of engineers reviewing code (custom software), things to try on this website (web applications), a ranked plan (consulting). Made-up cases say "An example". A recording or screenshot joins the example when it is supplied; until then nothing is missing from the page.

## Layout rules

**Width.** `Container` sets it (86rem, with the page gutter). Only home sections 1, 4 and 6 have pictures that run to the window edge; their words still start on the content line. QA checks that every section on a page starts on the same line.

**Columns.** One gap (`--_gap`) and four proportions, set at the top of `src/app/site.css`:

| Name | Columns | Used for |
|---|---|---|
| `--_lead` | 7, 5 | Heading with its sentence opposite; page openings; closing band |
| `--_aside` | 4, 8 | Heading beside a list |
| `--_pair` | 5, 7 | Text beside a picture, form or longer list |
| `--_half` | 6, 6 | Service openings, the chooser |

**Height.** Every section uses `--wt-section-padding-y`. Related services uses the compact size, because it is a way onward and not a section in its own right.

**Ground.** Paper and white alternate for reading. Ink is for openings and for showing a system at work. Coral is the closing invitation and nothing else.

**Pictures.** Service openings are 4:3. Service cards are the middle square of the same pictures.

**Neighbours.** Two sections in a row do not share a composition. The services page is the exception: its three groups are one list on one ground.

## Navigation and links

Header: Services (menu), Products, About, Contact and "Discuss your project". The current area is underlined, including Services on every service page. Below 64rem it becomes a full-screen menu. Breadcrumbs on every page below home. Every page except contact ends with one closing invitation.

## Rendering

All pages are static. The one server action is the contact form.

| Client component | Why |
|---|---|
| `SiteHeader` | Menu state and current-page marking |
| `MediaVideo` | Branded play button over the native player |
| `ContactForm` | Pending, error and focus handling |
| `error.tsx` | Required by Next.js |

The chooser is not a client component: it switches with radio buttons and CSS, so it works without JavaScript. Page copy is kept out of client components; `tests/client-bundle.test.ts` enforces it.

## Source layout

```
src/app/          routes, metadata files, site.css, home.css, contact/actions.ts
src/components/   site/, sections/, media/, contact/
src/content/      services and their groups, pages, system kinds, media (typed data)
src/lib/          seo.ts, contact/{limits,validate,send}.ts
tests/            contact, content and SEO, client bundle, media and social cards
scripts/qa.mjs    browser checks
```

## Contact flow

Browser form, then server action, then validation, honeypot check and Resend. Success is shown only if Resend returns 2xx. Missing configuration and provider failures show distinct errors and keep the typed text. Validation also works with JavaScript disabled.
