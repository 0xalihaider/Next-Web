# WoeTech: complete website UX audit and redesign plan

**Date:** 23 December 2026. **Scope:** all 13 public pages, the 404 page, shared header, menus and footer. **Status:** audit and plan only. No page, style, image, copy or package was changed.

Screenshots are in [`docs/website-audit/screenshots/`](website-audit/screenshots/). File paths are relative to `Next Web/`.

**Contents:** [1 Summary](#1-executive-summary) · [2 Current state](#2-current-website-assessment) · [3 Sitemap](#3-complete-sitemap) · [4 Inventory](#4-routes-and-sections-inventory) · [5 Page audits](#5-page-by-page-ux-audit) · [6 Section decisions](#6-section-by-section-decisions) · [7 Content](#7-content-clarity-audit) · [8 Research](#8-website-research-and-references) · [9 Service cards](#9-services-card-redesign-plan) · [10 Technical grid](#10-technical-grid-improvement-plan) · [11 Mobile](#11-mobile-responsiveness-audit) · [12 Architecture](#12-proposed-information-architecture) · [13 Accessibility](#13-accessibility-audit) · [14 Performance and SEO](#14-performance-and-seo) · [15 Priorities](#15-priority-matrix) · [16 Roadmap](#16-phased-implementation-roadmap) · [17 Risks](#17-dependencies-risks-and-decisions-needed) · [18 Acceptance](#18-acceptance-criteria)

---

## 1. Executive summary

The site is well built. It passes its own 2,462 browser checks and scores 100 for accessibility and SEO in Lighthouse on the three pages tested. Nothing overflows at any of the eight widths. **Its problems are in what it says and shows, not in how it is coded.**

### The six findings that matter most

| # | Finding | Evidence | Fix |
|---|---|---|---|
| 1 | **The homepage opens on an empty burgundy block.** The hero picture is an unfinished placeholder: 580px tall on a 1440px desktop, 320px on phones. Version 1 had its explanatory chart there. | [`hero-compare-desktop`](website-audit/screenshots/findings/hero-compare-desktop.webp), [`hero-compare-phone`](website-audit/screenshots/findings/hero-compare-phone.webp). `MEDIA_ASSET_PLAN.md` says "Do not publish until it is replaced" | Bring back Version 1's running chart (H-1) |
| 2 | **The first screen never says what WoeTech sells.** "Intelligent systems, built to run" and "Software moves the work" name none of the four services. | [`home-first-1440`](website-audit/screenshots/findings/home-first-1440.webp), [`home-first-390`](website-audit/screenshots/findings/home-first-390.webp) | Keep the headline and layout. Change the one supporting sentence (H-2) |
| 3 | **You have four services; the site presents eight, plus three "products".** The homepage says "Four kinds of work", then lists eight. "Products" opens by saying there are no products. | Menu, homepage, `/services`, `/products`, footer | One model everywhere: four services (IA-1, IA-2) |
| 4 | **One idea is told in four homepage sections.** Hero, technical grid, chooser and request relay all say "software works, a person decides". "Any screen" and "entered once" are each told twice. | Section 7.2 | Eight homepage sections become six (IA-3) |
| 5 | **The technical grid takes 29% of the homepage on a phone and 37% on a tablet.** It is 3,110px and 4,062px tall. | [`home-390`](website-audit/screenshots/pages/home-390.webp), [`home-768`](website-audit/screenshots/pages/home-768.webp) | Four panels instead of six, two columns from 768px (G-1 to G-5) |
| 6 | **The service cards use stock photographs that do not explain the services.** The AI agents card shows a code editor. The automation card shows a glowing laptop. | [`services-1440`](website-audit/screenshots/findings/services-1440.webp) | Larger 4:5 cards with one purpose-made scene each (S-1 to S-3) |

### A correction to the brief

The brief says there is too much text. The measurements only partly agree. The homepage has 691 words. Linear's has about 540, Notion's 530 and Stripe's 1,380. The real causes of the "too much reading" feeling are:

- **Abstract wording.** A visitor has to work out what a heading means before the text helps.
- **Repetition.** The same point returns in new words.
- **Too little to look at.** Linear, Notion and Stripe spend their space on pictures of the thing. WoeTech spends it on ruled rows of text.

Cutting words alone would not fix this. Cutting repeats and giving each section one clear picture will.

### What to do first

Phase 1 is six small tasks. It fixes the hero, the first sentence, the contact form and the smallest drawing labels. It needs no new artwork. See [section 16](#16-phased-implementation-roadmap).

### Three decisions we need from you

1. **Hero picture.** Version 1's chart without its "With a system / By hand" switch (recommended), the chart with the switch, or a finished rendered scene. A current test forbids the switch, so it looks as if it was removed on purpose.
2. **Four services.** Do SaaS, AI integrations and consulting become part of the four, as proposed in [section 12](#12-proposed-information-architecture)?
3. **Products page.** Merge it into Services (recommended), or keep it under a truer name?

---

## 2. Current website assessment

### 2.1 How this was done

| Step | What was done |
|---|---|
| Code and content | Every route, section component and content file in `src/` was read |
| Rendering | The project was copied to a temporary folder and built there with `next build`. Your `.next`, `reports/` and source were not touched |
| Screenshots | Chrome through Playwright: 13 routes at 360, 375, 390, 430, 768, 1024, 1280 and 1440px (104 full pages) |
| Interaction | Mobile menu, services panel, carousel measurements, task chooser and contact links were operated |
| Version 1 | `version 1/` was also built and captured for comparison |
| Existing tools | `scripts/qa.mjs` (both halves), Vitest, ESLint, Lighthouse 13.8 |
| Research | Current reference sites opened in Chrome; NN/g, Baymard and W3C articles read at source |

**Limits.** This is expert review, not user testing. "Clear in five seconds" is our judgement. We had no analytics. Real phones, Safari, Firefox and screen readers were not tested in this audit.

### 2.2 What already works. Keep it

- **Type, colour, buttons and spacing.** Consistent and distinctive.
- **The voice.** Specific and honest. The chooser even answers one task with "Change nothing", which is better than most agency copy.
- **Service pages lead with real situations** ("The same record lives in three places").
- **No invented proof.** Examples are labelled as fictional.
- **The carousel's behaviour.** Native scrolling, arrows, mouse drag, keyboard, visible next card, no autoplay.
- **The contact form.** Three required fields, clear errors, text kept after a failure.
- **The About opening.** It matches Version 1's drawing exactly.

### 2.3 What holds it back

| Theme | What the visitor experiences |
|---|---|
| Unfinished first impression | A large blank area where the main picture should be |
| Unclear offer | Eight services, three kinds of system, four cards and a Products page with no products |
| Clever headings | "The part rules could never reach", "What we put underneath", "What the integration layer does" need decoding |
| Repetition | The human-approval idea appears so often that it stops being noticed |
| Little proof | No projects, people, screenshots or client names. The site is honest about this, but a buyer comparing suppliers has nothing to compare |
| Long phone pages | 13 phone screens for the homepage; 9 to 10 for every service page |

---

## 3. Complete sitemap

Current, from `src/app/` and the generated `sitemap.xml`:

```
/                                        Home
├── /services                            Services overview
│   ├── /services/ai-agent-development           AI agent development
│   ├── /services/ai-automation                  AI automation solutions
│   ├── /services/business-process-automation    Business process automation
│   ├── /services/ai-integrations                AI integrations and intelligent workflows
│   ├── /services/custom-software-development    Custom software development
│   ├── /services/web-application-development    Custom web applications
│   ├── /services/saas-development               SaaS product development
│   └── /services/technical-consulting           Digital transformation and technical consulting
├── /products                            "We build systems to order"
├── /about
└── /contact
```

Not in the sitemap: the 404 page, `error.tsx`, `robots.txt`, the web manifest. There is **no privacy page**, although the contact form collects names and email addresses.

---

## 4. Routes and sections inventory

### 4.1 Purpose of each route

| Route | Purpose | Audience | Primary message now | Action wanted | Repeated or unnecessary | Missing |
|---|---|---|---|---|---|---|
| `/` | Say what WoeTech does and start a conversation | First-time visitor | "Intelligent systems, built to run" | Discuss your project | Human approval ×4, any screen ×2, entered once ×2 | The four services in the first screen; proof |
| `/services` | Match a problem to a service | Knows the problem, not the answer | "Software and AI engineering services" | Open a service | Repeats the menu almost word for word | How the services work together |
| `/products` | Show kinds of system | Someone looking for a product | "We build systems to order" | Contact | Same three items as the homepage; links to the same services | Any product |
| `/about` | Due diligence | Someone comparing suppliers | "Uses AI where it is the right tool" | Contact | "Quality standards" repeats the service pages | People, location, history |
| `/contact` | Send a useful enquiry | Ready to talk | "Tell us what is slowing you down" | Send the form | "What happens next" overlaps the homepage process | Another way to make contact; privacy notice |
| `/services/*` (8) | Decide if a service fits | Comparing options | One claim each | Discuss your project | Before/after told two or three times per page | Real examples; the chosen service carried to the form |

### 4.2 Section order

| Route | Sections, in order |
|---|---|
| `/` | Hero → What we build → Technical grid → A rule, a model or a person? → One request → Applications → Process → Closing |
| `/services` | Opening → Agents and automation (4) → Software and products (3) → Advice (1) → Closing |
| `/products` | Opening → Agent and automation systems → Internal software and portals → SaaS products → How a build is scoped → Closing |
| `/about` | Opening → What we hold ourselves to → Built for an ordinary Monday → Quality standards → Closing |
| `/contact` | Heading, form and next steps → A useful first message |
| `/services/*` | Opening → Problem → What goes in → Example → How it works → Handover and questions → Related → Closing |

### 4.3 Measured page heights

Heights in pixels. A "phone screen" is 800px.

| Route | Words | 360px | 375px | 390px | 430px | 768px | 1024px | 1280px | 1440px | Phone screens (390) | Overflow |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | 691 | 10,629 | 10,625 | 10,586 | 10,791 | 11,128 | 7,659 | 8,120 | 8,531 | 13.2 | none |
| `/services` | 254 | 4,939 | 4,879 | 4,811 | 4,775 | 4,791 | 3,537 | 3,502 | 3,477 | 6.0 | none |
| `/products` | 294 | 5,598 | 5,548 | 5,557 | 5,560 | 5,945 | 4,043 | 4,181 | 4,331 | 6.9 | none |
| `/about` | 287 | 4,855 | 4,860 | 4,854 | 4,876 | 4,671 | 4,008 | 4,288 | 4,462 | 6.1 | none |
| `/contact` | 230 | 3,621 | 3,559 | 3,541 | 3,518 | 3,172 | 2,180 | 2,188 | 2,221 | 4.4 | none |
| `/services/ai-agent-development` | 507 | 7,519 | 7,434 | 7,354 | 7,173 | 6,600 | 5,153 | 5,241 | 5,385 | 9.2 | none |
| `/services/ai-automation` | 480 | 8,153 | 8,090 | 8,074 | 8,007 | 7,166 | 5,660 | 5,782 | 5,925 | 10.1 | none |
| `/services/ai-integrations` | 489 | 7,999 | 7,968 | 7,925 | 7,863 | 7,141 | 5,566 | 5,730 | 5,907 | 9.9 | none |
| `/services/business-process-automation` | 442 | 7,702 | 7,480 | 7,372 | 7,233 | 6,486 | 4,993 | 5,142 | 5,320 | 9.2 | none |
| `/services/custom-software-development` | 408 | 7,488 | 7,382 | 7,375 | 7,358 | 7,229 | 5,483 | 5,857 | 6,033 | 9.2 | none |
| `/services/saas-development` | 439 | 8,068 | 8,063 | 7,865 | 7,751 | 7,178 | 5,519 | 5,677 | 5,806 | 9.8 | none |
| `/services/technical-consulting` | 426 | 7,418 | 7,226 | 7,169 | 7,016 | 6,269 | 4,861 | 4,927 | 5,098 | 9.0 | none |
| `/services/web-application-development` | 467 | 7,781 | 7,684 | 7,665 | 7,599 | 6,890 | 5,266 | 5,548 | 5,570 | 9.6 | none |

### 4.4 Interaction patterns

| Pattern | Where | Component |
|---|---|---|
| Full-width services panel (native popover) | Header, from 1024px | `src/components/site/SiteHeader.tsx` |
| Full-screen menu (native dialog) | Header, below 1024px | same |
| Card carousel | Home | `src/components/sections/Carousel.tsx` |
| 32-second animated story with a pause button | Home | `src/components/grid/Motion.tsx` |
| Task chooser (radio buttons, no script) | Home | `src/components/sections/Chooser.tsx` |
| Play-once drawing | Five service pages | `src/components/grid/ServiceDrawing.tsx` |
| Line that draws itself | Process lists | `src/components/sections/DrawnList.tsx` |
| Question accordion | Service pages | `src/components/sections/Faq.tsx` |

---

## 5. Page-by-page UX audit

### 5.1 Home

**Now.** A strong headline sits over a blank block. The four cards look good but explain little. Next comes the most technical section on the site. The visitor reaches it before learning how a project works, or whether AI is even right for them.

**Better.** What we do → the four services → how one request moves through a system → where AI fits → how a project runs → start.

**What to change:** H-1, H-2, IA-3, S-1 to S-3, G-1 to G-5.

### 5.2 Services

**Now.** Eight rows in three groups. Each row has a name, a summary and a "You may recognise" line. The idea is excellent. The lines are too short to recognise: "Slow first load", "Requests arrive in a hundred shapes".

**Better.** Four blocks, one per service. Each has the problem in a full sentence, one picture, and its related capabilities listed underneath. After them, one section shows how the four work together. This is where the homepage's "One request" section belongs.

### 5.3 Products

**Now.** The menu says "Products". The page says "WOETECH does not sell a packaged product today." That is honest, but it costs the visitor a click and some trust. Its three kinds of system are the services again, in different groups. Two of its photographs also open service pages.

**Better.** Merge. Move "Typical requests" and the parts lists to the matching service pages. Move "How a build is scoped" into the homepage process and `/services`. Redirect the address.

### 5.4 About

**Now.** The opening is clear and its drawing is approved. Below it, the four value names ("Exceptional experiences", "Real business impact") could belong to any company, while the sentence beside each one is specific and good. "Built for an ordinary Monday" is the best idea on the page, but two of its four rows use technical language ("arrives malformed", "The accounting API times out").

**Better.** Keep the opening untouched. Lead each value with its specific sentence. Say the Monday rows in plain words. Add the team when real names and photographs exist.

### 5.5 Contact

**Now.** This is the best page on the site. The form starts 376px down on a phone. But the helpful example message comes *after* the form, so a phone user sees it once it is no longer useful. A visitor arriving from a service page has to choose that service again: we opened AI automation, pressed "Discuss your project", and the service field said "Not sure yet".

**Better.** Carry the service across. Put a one-line example inside the message field's help text. Add a privacy link and a second contact route once you confirm them.

### 5.6 Service pages

All eight share one order. This helps comparison, but three problems repeat.

1. **The story is told twice or three times.** On AI automation, "retype" appears in the problem table, the before/after list and the closing question. The drawing then shows it again. The problem and example sections together take 2,553px on a phone.
2. **Some drawings do not match their text.** SaaS shows "Reusable parts" under "One new customer, before and after". AI integrations shows a website form and accounts under "One support reply".
3. **"How it works" describes the project, not the service.** The hero button "See how it works" promises an explanation of agents and delivers a project plan.

| Page | Clear in five seconds? | Specific problem | Specific change |
|---|---|---|---|
| AI agent development | Yes: "job description, limits and a log" is an excellent headline | "Evaluation cases" and "Scoped tools" are engineer's terms. The limits table is the clearest exhibit on the site but sits fourth | Move the limits table to second place. Rename to "Tested on your real examples" and "Only the tools it needs" |
| AI automation | Partly | Headline "Automation for work that starts with reading something" takes two readings | Merge into Business Automations. Lead with the supplier invoice example |
| Business process automation | Yes | "Governed workflow" is jargon | Becomes the Business Automations page |
| AI integrations | Yes | "Grounding", "Fallbacks", "integration layer". Mismatched drawing | Plain names. Remove the drawing. Link from AI Agents |
| Custom software | Yes | "What we put underneath" is vague. A photograph and a drawing stack into a 1,468px section on desktop. Drawing labels shrink to 10.3px at 1024px | Keep the drawing, drop the photograph, fix the label size |
| Web applications | Partly | The headline "Web applications people can use on a bad connection" is built on one feature. "Check it on this website" suits developers | Lead with portals, dashboards and tools. Keep the self-test as a short list |
| SaaS development | For founders, yes | "Tenant isolation", "Observability". Mismatched drawing | Plain names. Remove the drawing. Link from Web Applications |
| Technical consulting | Yes | "What a ranked answer looks like" hides a very useful example | "Fix, buy, build or leave: an example" |

---

## 6. Section-by-section decisions

Each section was tested on four questions: why it exists, whether a newcomer gets it in about five seconds, whether it is too dense, and whether it leads somewhere.

### 6.1 Home

| Section, component | Phone / desktop height | Five-second test | Decision | Reason and evidence |
|---|---|---|---|---|
| Hero, `src/app/page.tsx` `.h-hero` | 750 / 952 | **Fails.** The offer is not named and the picture is blank | **KEEP** layout, **IMPROVE** content | Version 1's composition is right and is preserved. Its picture is missing and its supporting sentence is abstract |
| What we build, `ServiceGallery.tsx` | 1,159 / 1,124 | Passes on names, fails on pictures | **IMPROVE** | Stock photographs do not explain. "Four kinds of work" is followed by eight links |
| More services row, `.h-also` | 237 / 69 | Contradicts the heading | **REMOVE** | Replace with one "See all services" link |
| Technical grid, `TechnicalGrid.tsx` | 3,110 / 2,352 | Four of six panels pass | **SIMPLIFY** | See [section 10](#10-technical-grid-improvement-plan) |
| "How we approach engineering" row | – | Passes | **SIMPLIFY** | An ordinary text link after the grid is enough |
| A rule, a model or a person?, `Chooser.tsx` | 1,100 / 896 | The interaction passes, the heading fails | **IMPROVE** | The best interactive idea on the site. "Model" means nothing to most buyers |
| One request, passed along, `Relay.tsx` | 893 / 792 | Passes | **MERGE** | The reordered grid tells the same story. The photograph shows someone typing beside a heading about not retyping. Reuse `Relay` on `/services` |
| Applications on any screen, `Anatomy` | 919 / 711 | **Fails** | **REMOVE** | The heading promises applications; the first row is "Agent and automation systems". Same data as `/products` |
| First conversation to running system, `Steps` | 1,057 / 598 | Passes after the lead is read | **IMPROVE** | "You get" is very good. The heading needs to say this is about a project |
| Closing question, `CtaBand` | 570 / 579 | Passes | **KEEP** | Concrete and low effort. The answer carries into the form |
| Client proof | none | – | **CREATE NEW**, later | Only when a real, approved project exists. Do not leave an empty space for it |

### 6.2 Services, Products, About, Contact

| Page, section | Five-second test | Decision | Reason |
|---|---|---|---|
| Services, opening | Passes | **IMPROVE** | "Start with the problem you recognise" is good. The glowing laptop says nothing about the four services |
| Services, three groups | Partly | **REPLACE** | Eight rows become four service blocks |
| Services, how they work together | none | **CREATE NEW** | Receives `Relay` from the homepage |
| Services, closing | Passes | **KEEP** | "Not sure where it fits?" answers a real worry |
| Products, opening | Fails: it contradicts the menu | **MERGE** | Into `/services` |
| Products, three kinds of system | Passes | **MERGE** | Parts and typical requests move to service pages |
| Products, how a build is scoped | Passes | **MERGE** | Into the process section. "Take the scope elsewhere or stop" is a strong promise; keep the sentence |
| Products, closing | Passes | **REMOVE** | Goes with the page |
| About, opening | Passes | **KEEP** | Approved Version 1 drawing. Do not touch |
| About, what we hold ourselves to | Titles fail, sentences pass | **IMPROVE** | Swap generic titles for the specific statements |
| About, ordinary Monday | Partly | **IMPROVE** | Plain words in two rows |
| About, quality standards | Passes | **SIMPLIFY** | Six items to four; keep those a buyer would ask about |
| About, team | none | **CREATE NEW**, later | Slot `about-team` already exists in `src/content/media.ts` |
| About, closing | Partly | **KEEP** | Memorable, and the sentence beside it explains it |
| Contact, heading and form | Passes | **KEEP**, **IMPROVE** handover | Prefill the service |
| Contact, what happens next | Passes | **KEEP** | Reduces worry at the right moment |
| Contact, a useful first message | Partly | **REORDER** | 765px on a phone, after the form. Turn into help text above the message field |
| Header | Passes | **SIMPLIFY** | Four services, no Products |
| Footer | Passes | **SIMPLIFY** | 956px on a phone, mostly eight long names |
| 404 | Passes | **KEEP** | Clear, with two ways out |

### 6.3 Service pages

| Section | Agents | AI automation | Process automation | Integrations | Custom software | Web apps | SaaS | Consulting |
|---|---|---|---|---|---|---|---|---|
| Opening | IMPROVE picture | MERGE | KEEP | IMPROVE picture | KEEP | IMPROVE headline | KEEP | KEEP |
| Problem (today / once built) | KEEP | MERGE | MERGE with example | MERGE with example | KEEP | SIMPLIFY | MERGE with example | KEEP |
| What goes in | SIMPLIFY terms | MERGE | SIMPLIFY terms | SIMPLIFY terms | IMPROVE heading | KEEP | SIMPLIFY terms | KEEP |
| Example | REORDER to second | MERGE | KEEP | SIMPLIFY (no drawing) | SIMPLIFY (one picture) | SIMPLIFY | SIMPLIFY (no drawing) | IMPROVE heading |
| How it works | IMPROVE heading | MERGE | IMPROVE heading | IMPROVE heading | IMPROVE heading | IMPROVE heading | IMPROVE heading | IMPROVE heading |
| Handover | KEEP | MERGE | KEEP | KEEP | KEEP | KEEP | KEEP | KEEP |
| Common questions | KEEP | MERGE best three | KEEP | KEEP | KEEP | KEEP | KEEP | KEEP |
| Related services | SIMPLIFY to one line of links on phones: all eight pages | | | | | | | |
| Closing question | KEEP | MERGE | KEEP | KEEP | KEEP | KEEP | KEEP | KEEP |

"MERGE" in the AI automation column means its best content moves into the Business Automations page. The page itself then goes, if you approve decision 2.

**Reasons.** *How it works:* rename to "How the project runs", because that is what it describes. *Related services:* 736 to 763px on a phone for three links. *Problem and example:* on four pages both tell the same before and after.

---

## 7. Content clarity audit

Wording below is **direction, not final copy**. It uses only things the current site already says.

### 7.1 The pattern to adopt

Linear and Stripe pair a short claim with a plain explanation right beside it. WoeTech already has a heading and a lead in every section. The rule is:

> **The heading may have character. The first sentence under it must say, in ordinary words, what this section shows and why it matters to the reader.**

### 7.2 Repeated ideas

| Idea | Where it appears now | Keep it here |
|---|---|---|
| Software works, a person decides | Hero, grid panel 6, chooser, relay, About ×2, AI agent page | Hero in half a sentence, the grid's last panel, the AI agent page |
| Entered once, no retyping | Grid panel 1, relay, AI automation ×3, integrations | Grid panel 1, Business Automations page |
| Any screen | Grid panel 4, Applications section, web applications page | Web Applications page and its service card |
| Agent systems / internal software / SaaS | Homepage Applications section, `/products`, `/services` | `/services` |
| How a project runs | Homepage process, `/products`, eight service pages, `/contact` | Homepage in full, a short version on service pages, next steps on contact |

### 7.3 Homepage, section by section

| Section | Message now | Problem | Recommended direction | Keep | Remove or simplify | Show visually |
|---|---|---|---|---|---|---|
| Hero | "Intelligent systems, built to run." / "Software moves the work. Your people keep the decisions. We design, build and run it." | Names no service. "Moves the work" is abstract | Same headline. Supporting line such as: *"We build AI agents, business automations, web applications and custom software that help your business operate better."* | Headline, both buttons | "Software moves the work" as the only explanation | One morning of invoices: most go straight through, some wait for a person |
| What we build | "Four kinds of work, on their own or joined into one system." | Clear, but eight links follow it | Heading stays. Lead: say each service starts from a problem | Heading | The four extra links | One scene per service |
| Technical grid | "Software built as a system, not a pile of screens" / "The rules that matter are written down as tests. Actions leave a log. Another engineer can pick it up." | Heading and lead both speak to engineers. A buyer does not ask about tests and logs | Heading such as *"How the pieces work together."* Lead: *"Follow one request from the moment it arrives to the moment it is done."* | The distinctive line can move to the custom software page | The lead about tests and logs: it moves with the heading | One request moving through four panels |
| Chooser | "A rule, a model or a person?" / "Every task goes to the simplest thing that does it well. What is costly or hard to undo waits for a person. Try one." | "Model" is jargon. It is not clear this is about whether AI is needed | Heading such as *"Does this job need AI?"* Lead: *"Sometimes a simple rule is better. Pick a task to see what we would use."* | All six tasks and answers, including "Change nothing" | The word "model" in the heading | The three answers as options, one chosen |
| Relay | "One request, passed along without retyping." | Clear, but repeats grid panel 1 | On `/services`: *"One request, four services working together."* | The four stops | The keyboard photograph | The line passing four stops |
| Applications | "Applications people can use on any screen" | The first row is about agents | Remove from home | "Typical requests" go to service pages | Whole section | – |
| Process | "First conversation to running system" / "You decide at the end of every stage whether to go on." | Reads like a fragment. Does not say it is about a project | Heading such as *"How a project runs."* Lead: *"From the first conversation to a working system, in four steps."* | Every "You get" line, and the promise that the client decides at each stage | – | A line with four stops |
| Closing | "Which process would you fix first?" | None | Keep | All | – | The question field |

### 7.4 The four headings you named

| Heading | Verdict | Why |
|---|---|---|
| "A rule, a model or a person?" | **Change the heading, keep the line as the lead's idea** | A buyer thinks "do I need AI?", not "rule or model". Version 1 used "Would we use AI for this? Sometimes not.", which is also clearer |
| "One request, passed along without retyping." | **Keep the words, move the section** | It is understandable. Its problem is repetition |
| "Software built as a system, not a pile of screens." | **Move to the custom software page** | It has character, but only makes sense once the visitor knows the subject |
| "First conversation to running system." | **Demote to the lead** | Good once "How a project runs" has set the subject |

### 7.5 Inner pages

| Page and heading | Problem | Direction |
|---|---|---|
| Services, "You may recognise: Slow first load" | Too short to recognise | Full sentences: *"Customers email you for things they should be able to see themselves."* |
| Services, "Requests arrive in a hundred shapes" | Figurative | *"Every request is worded differently, so someone has to read each one."* |
| AI automation, "The part rules could never reach" | Needs decoding | *"Work that used to need someone to read it"* |
| AI agents, "AI agents with a job description, limits and a log" | None. The clearest headline on the site | Keep |
| Process automation, "What a governed workflow includes" | Jargon | *"What the new process includes"* |
| AI integrations, "What the integration layer does" | Jargon | *"What sits between the AI and your software"* |
| Custom software, "What we put underneath" | Vague | *"What every system includes"* |
| Web applications, "Web applications people can use on a bad connection" | One detail used as the headline | *"Portals, dashboards and tools your customers and staff will use"* |
| SaaS, "Build the SaaS foundations once, properly" | "Foundations" suits engineers, not founders | *"Turn your product idea into something customers can pay for"* |
| Consulting, "What a ranked answer looks like" | Hides a very good example | *"Fix, buy, build or leave: an example"* |
| About, "Exceptional experiences" | Generic; the sentence beside it is stronger | Lead with that sentence |
| About, "The accounting API times out" | Technical | *"The accounting system stops responding"* |
| About, "An attachment arrives malformed" | Technical | *"An attachment arrives that cannot be read"* |
| Contact, "A useful first message" | Arrives too late on phones | Help text beside the message field |

### 7.6 Facts we cannot supply

Nothing below may be written until you confirm it.

| Missing fact | Where it would help |
|---|---|
| Real projects, clients or measured results | Homepage, service pages |
| Names, roles and photographs of the team | About |
| Contact email, phone, location, languages | Contact, footer |
| How soon enquiries are answered | Contact |
| How projects are priced, or a usual starting size | Process, contact |
| Privacy notice and how long enquiries are kept | Contact, footer |
| The eight statements listed as unconfirmed in `docs/content-strategy.md` (for example, that every build includes monitoring) | Service pages |

---

## 8. Website research and references

**All sites below were opened on 23 December 2026** in Chrome at 1440 and 390px, unless stated. Word counts are approximate visible words. Reference captures are in `screenshots/references/`. They are for internal comparison only and must not be published.

### 8.1 Company websites

| Company and link | What it does | Relevant pattern | What it communicates well | How it handles density | On mobile | WoeTech can learn | Do not copy |
|---|---|---|---|---|---|---|---|
| [Linear](https://linear.app/) | Product planning software | Short claim plus grey plain explanation. Four named steps: intake, plan, build, review | "Where your teams plan, build, and review software" says what it is in one line | About 540 words over 8,800px. Space goes to the product | Cells stack; quotes peek at the edge | The two-part heading, and one flow told in order | Issue-tracker language; tiny interface text. Some panels were blank in our capture until scrolled, so never hide pictures behind scroll effects |
| [Vercel](https://vercel.com/home) | Cloud platform | Very short page, one picture, two buttons | Who it is for, in three plain lines | About 120 words | Picture moves above the headline; full-width buttons | How little a hero needs | "Agentic Infrastructure" works only because Vercel is already known. WoeTech is not |
| [Stripe](https://stripe.com/) | Payments | **Tall story cards with full-height art**, arrows at top right, next card visible | Each card is one picture, one name, one line | 1,380 words, broken up by large pictures | One 358×477px card with a slight peek; headline shortened | The best model for service cards: 332×552px on desktop | Customer logos and figures WoeTech cannot back up; the length of the page |
| [Notion](https://www.notion.com/) | Workspace with AI agents | Hero demonstration with a pause button on it | Benefit headings: "Do the work once" | 530 words; the phone page is shorter than desktop | Fewer sections, swipeable cards with arrows beneath | Put the pause control on the picture. Make the phone page shorter | Cartoon illustration style |
| [Resend](https://resend.com/) | Email service | Dark 3D objects with controlled light | "Email for developers" is impossible to misread | Very long: 13,000px | Everything stacks and gets longer | Plain headline; dark, precise objects are close to your approved direction | Length; code samples |
| [Raycast](https://www.raycast.com/) (desktop only) | Launcher app | Clever headings, each followed by an explanation | Personality without confusion | 1,570 words | **Not inspected.** The phone capture failed twice | Creative language works when the next line explains it | Glow effects; feature quantity |
| [Framer](https://www.framer.com/) | Website builder | Cuts words on phones | Headline names the product category | 900 words on desktop, 330 on phone | Shows only the essentials | Show less on phones, not only smaller | The template gallery |
| [Intercom](https://www.intercom.com/) | Customer service with AI | Headline names both the AI and the people | "A complete system for AI and human customer service" | 1,220 words with clear headings | Single column | How to say "AI and people" once, plainly | Pricing detail |
| [thoughtbot](https://thoughtbot.com/) | **Software consultancy: the closest business model** | One main action, "Let's talk". A case study comes second | The service and the experience behind it | 580 words | Long but simple | Order: offer, proof, services, contact | Client outcomes, until WoeTech has its own |
| [n8n](https://n8n.io/) | Workflow automation | "Build the agent. Understand its workflow." | Control over AI, as a benefit | 830 words | Stacks | Show control as a workflow, not a slogan | Node diagrams with small labels |

Also opened: [Retool](https://retool.com/) and [Anthropic](https://www.anthropic.com/). Both use few words (about 210 and 260). They added no pattern beyond those above.

### 8.2 Usability evidence

All opened on 23 December 2026. Several studies are old, so they are used for direction, not exact figures.

| Source | Published | What it says | Used for |
|---|---|---|---|
| [NN/g: How users read on the web](https://www.nngroup.com/articles/how-users-read-on-the-web/) | 1997 | 79% of test users scanned a new page. Concise text measured 58% better for usability | Plain first sentences |
| [NN/g: How little do users read?](https://www.nngroup.com/articles/how-little-do-users-read/) | 2008 | Visitors read at most 28% of the words on an average visit; 20% is more likely | Cutting repetition |
| [NN/g: Designing effective carousels](https://www.nngroup.com/articles/designing-effective-carousels/) | 2013, reviewed Aug 2026 | Five frames or fewer; no automatic movement on mobile | Four cards |
| [NN/g: Mobile carousels](https://www.nngroup.com/articles/mobile-carousels/) | 2018 | A cut-off next item signals more. Dots are weak signals. Support swipe | The visible next card |
| [Baymard: Homepage carousels](https://baymard.com/blog/homepage-carousel) | 2019, updated Apr 2025 | Most users will not see every slide. Never make a vital feature available only there | Services are also in the menu, `/services` and the footer |
| [W3C: Pause, stop, hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) | WCAG 2.2, level A | Automatic movement over five seconds needs a way to pause | The grid's pause button |
| [W3C: Target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) | WCAG 2.2, level AA | At least 24×24px, with exceptions | Small links |
| [W3C: Dragging movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) | WCAG 2.2, level AA | Anything dragged needs a simple tap alternative | Carousel arrows |

### 8.3 What the research says about WoeTech

1. **Plain headline or plain second line. Never neither.** WoeTech's first screen currently has neither.
2. **One large picture beats several small ones.** This applies to both the cards and the grid.
3. **Good phone pages are shorter, not just narrower.** Notion and Framer remove content on phones.
4. **Consultancies put proof early.** WoeTech cannot do this yet. Until it can, clear examples and the "You get" list are the honest substitute.

---

## 9. Services-card redesign plan

### 9.1 Where it stands

The mechanics are good and should stay. The pictures and proportions are the problem.

| Width | Card now | Picture now | Next card visible |
|---|---|---|---|
| 360 | 295×501 | square | 37px |
| 390 | 320×526 | 318px square | 42px |
| 768 | 323×536 | square | 52px |
| 1024 | 291×546 | square | 51px |
| 1280 | 364×563 | square | 78px |
| 1440 | 409×608 | 407px square | 97px |

![Current service cards at 1440px](website-audit/screenshots/findings/services-1440.webp)

- **It looks like a standard card.** Picture on top, dark text box beneath, three alike in a row.
- **The pictures are mood, not meaning.** Cover the titles and nobody could match picture to service.
- **At tablet width the cards are no larger than on a phone.**
- **On phones the arrows sit above the cards**, taking a full row before any content.

**Your earlier reference images were not found** in the project or its backups. The plan follows your written description. Please add them to `docs/service-carousel/references/` before the artwork is made.

### 9.2 The proposal: four large scenes on one stage

Each card becomes one tall scene that fills the whole card. The title sits on a calm dark area *that is part of the picture*.

| Property | Desktop 1280+ | Small desktop 1024 | Tablet 768 | Phone 360–430 |
|---|---|---|---|---|
| Card width | 520px at 1440, 460 at 1280 | 420px | 400px | 84% of the screen (328px at 390) |
| Card height | 650 / 575px | 525px | 500px | 410px at 390 |
| Shape | 4:5 | 4:5 | 4:5 | 4:5 |
| Cards visible | about 2½ | about 2¼ | about 1¾ | 1, plus the next card's edge |
| Gap | 24px | 20px | 16px | 12px |
| Next-card cue | About half a card | About a quarter | About three quarters | About 30 to 40px |
| Text area | Bottom 34% | same | same | Bottom 38% |

**Why 4:5.** It is taller than the square pictures now, so it feels immersive. At 390px the card is 116px shorter than today's, so heading, card and next edge fit in one phone screen.

### 9.3 What is on each card

1. **Scene**, filling the card.
2. **Service name**, at the current `h-card` heading size, on one or two lines.
3. **One sentence** saying what the customer gets, at most 12 words.
4. **Action:** the word "Explore" and an arrow, bottom left. The arrow alone does not say what it does. The whole card stays one link.

No numbers, badges, tags, bullet lists or second button.

### 9.4 The scenes

One set, one camera angle, one light direction. This follows your approved direction: dark burgundy-black, a fine pink edge light, real materials, precise geometry. **Exactly one coral element per card**, at the point where a person decides or the result arrives.

| Service | Scene | What the visitor understands | Avoid |
|---|---|---|---|
| **AI Agents** | A dark screen with one incoming message. Three source records open beside it, a drafted reply forms, and it stops at one coral approve control | It reads, checks, prepares, then asks | Robots, faces, brains, chat bubbles alone |
| **Business Automations** | A document slides through a thin plane of light. Its three key values lift out and settle into a clean row | A document becomes a finished entry | Factory belts, gears, cogs |
| **Web Applications** | One order screen in a large, a medium and a phone-sized frame, aligned exactly, with the same row lit in each | One application, every device | Hands holding phones, invented dashboards full of charts |
| **Custom Software** | Separate dark modules slide together into one solid system, with one opening shaped like the company's own process | Built around how you work | Jigsaws, toy blocks, code photographs |

Interface details must be simple shapes with generic words. They must never look like a real client's product.

**Production route.** `scripts/renders/scenes.py` already contains functions for a hero, agents, automation, applications and software scene, and the project's image pipeline expects 1200×1600 files. The files saved in the backup folders are only plain placeholders, and Blender's Python module is not installed here, so we could not judge the scenes. Phase 3 starts with quick low-quality previews before any full render.

### 9.5 A conflict with your design system, and how to solve it

You asked for dreamy lighting and depth. Your design system forbids decorative gradients, glows and shadows on things that do not float (`Design System/docs/brand/ART-DIRECTION.md`, `ELEVATION-AND-SURFACES.md`).

**Both can be true: put the light inside the artwork.** The scene carries the depth and glow. The card itself stays flat, square-cornered and token-based. No design system change is needed.

### 9.6 Behaviour

| Topic | Specification |
|---|---|
| Hover (mouse only) | The scene scales to 1.03 over 400ms and the arrow moves 6px. Title and card do not move. No lift, no shadow |
| Keyboard focus | The existing 2px focus ring on the whole card, 3px outside it. Same picture change as hover. The card scrolls fully into view |
| Press | The arrow moves; navigation starts at once |
| Reduced motion | No scale. The arrow underline changes instead |
| Swipe and drag | Keep native scrolling and `scroll-snap`. Keep mouse drag. A drag must not open the link |
| Arrows | Keep "Previous services" and "Next services". Desktop: beside the heading. Phone: **below** the cards, right aligned, 48px |
| Autoplay | Never |
| Dots | None. The cut-off card is the cue |
| Edge | First card lines up with the page's text edge. Cards run off the right edge of the window |
| Without JavaScript | Cards still scroll and link, as now |
| Loading | First card loads early; others lazily. Keep dimensions set so nothing moves |
| Large screens (1920+) | Show all four in one row, each about 430px wide, and hide the arrows |

**CTA placement.** One text link under the carousel: "See all services". The main "Discuss your project" button stays out of this section, because the visitor is still choosing.

### 9.7 Alternatives considered

| Option | Verdict |
|---|---|
| **Large 4:5 stage** | **Recommended.** Immersive, reuses the current component, four cards suit a carousel |
| Four wide panels, one opening at a time | Attractive on desktop, but poor on touch and hides text |
| Four full-width sections | Clearest, but adds over 2,000px on phones |
| Static 2×2 grid | Simplest. **Use this if the artwork is not ready**, since large weak pictures are worse than small ones |

**Files:** `src/components/sections/ServiceGallery.tsx`, `Carousel.tsx`, `carousel.css`, `src/app/home.css` (`.h-card`), `src/content/media.ts`, `src/content/renders.json`.

---

## 10. Technical-grid improvement plan

### 10.1 What the visitor experiences

![The technical grid on a phone, cut into three columns](website-audit/screenshots/findings/grid-390.webp)

- Six equal panels, with no starting point and no order.
- One 32-second loop. Each panel moves for only about four seconds, so a phone user usually sees a still panel.
- The pause button is **2,676px below** the top of the grid on phones, more than three screens from the first moving panel.
- A mouse can jump to a panel's story. Touch cannot.
- From 768 to 1023px the panels are still in one column, making the section 4,062px tall.
- Labels stay readable on the homepage (13 to 14px), but there are up to five in one panel.

### 10.2 Panel by panel

| Panel now | Five-second test | Decision | Reason and change |
|---|---|---|---|
| **Connected systems.** "Entered once. Every tool that needs it receives the same record." | Passes | **KEEP, simplify** | Best opening. Labels from five to three: Website, Accounts, One record |
| **Clear architecture.** "Screens, rules, data and records stay separate, so one can change without the rest." | **Fails.** Explains how engineers think | **REMOVE from home** | Already on the custom software page as a drawing. That is where it belongs |
| **Intelligent automation.** "Documents are read into fields, then checked against your rules." | Passes: the clearest panel | **KEEP** | Three labels: Supplier, Amount, Date |
| **Any screen.** "One application, laid out for a desk, a tablet and a phone." | Passes | **MOVE** | It is not a step in the story. Becomes the Web Applications card and page picture |
| **Reusable parts.** "Built once, tested once and used on every screen." | **Fails.** A benefit to developers | **REMOVE** | Buyers do not ask for this. Also remove from the SaaS page, where it does not match the text |
| **Supervised by people.** "What is costly or hard to undo waits for someone. Nothing goes on until they decide." | Passes | **KEEP, make it the ending** | The strongest difference WoeTech has. Two labels: Prepared, Approved |
| *(new)* **The work gets done** | – | **CREATE** | Shows the result: a confirmed order, a sent reply. Every current panel stops before the outcome |

### 10.3 The new version: one request, four panels

Six are not necessary. Four panels in order tell a story:

| Step | Title direction | What moves | Labels |
|---|---|---|---|
| 1 | It arrives once | A request lands and the same record lights up in two places | Website, Accounts, One record |
| 2 | The system reads it | Three values lift off a page into a form | Supplier, Amount, Date |
| 3 | A person approves | The line stops, turns coral, then continues | Prepared, Approved |
| 4 | The work gets done | The record closes and a confirmation leaves | Sent |

**Heading direction:** "How the pieces work together." **Lead:** "Follow one request from the moment it arrives to the moment it is done."

### 10.4 Layout, motion and mobile

| Topic | Specification |
|---|---|
| 1024px and up | 2×2 grid, reading left to right. A fine line links the panels in order |
| 768 to 1023px | Also 2×2. Target height 1,000px or less, from 4,062px |
| Phone | One column. Drawing 200px high, title and one sentence beneath. Target 1,600px or less, from 3,110px |
| When it plays | Each panel plays **once, for three to four seconds, when half of it is visible**, then rests on its finished state. `ServiceDrawing.tsx` already works this way |
| Replay | One "Play again" button at the **top right of the section**, 44px |
| Pause | Not needed once nothing loops. If any loop stays, its pause button goes beside the heading |
| Reduced motion | Show the finished state, as now |
| Never | Hide a panel until it scrolls into view. The still picture must explain itself |
| Style | One family: near-black burgundy, fine lines, dark realistic surfaces. No jigsaws, cartoon 3D, hands or fake dashboards |

**The test for each panel:** show the still picture without its title to three people who do not work in software. If two can say what is happening, it passes. If not, simplify the drawing, not the caption.

**Files:** `src/components/grid/TechnicalGrid.tsx`, `panels.tsx`, `Motion.tsx`, `technical-grid.css`, `src/content/systems.ts`. `ServiceDrawing.tsx` shares these panels, so check all five service pages afterwards.

---

## 11. Mobile responsiveness audit

All 13 pages were captured at 360, 375, 390, 430, 768, 1024, 1280 and 1440px. **No page scrolls sideways at any width, no text is cut off, and no console errors appeared.** The issues below are about length, order and comfort.

| ID | Width | Where | Issue | Evidence | Change | Priority |
|---|---|---|---|---|---|---|
| M-1 (H-1) | All | Home hero | Blank block, 320px on phones | [`home-first-390`](website-audit/screenshots/findings/home-first-390.webp) | H-1 | P0 |
| M-2 (G-1, IA-3) | 360–430 | Home | 13 phone screens, nearly four of them the grid | [`home-390`](website-audit/screenshots/pages/home-390.webp) | G-1, IA-3. Target 7,500px or less | P1 |
| M-3 (G-2) | 768 | Home | Taller than on a phone (11,128px) | [`home-768`](website-audit/screenshots/pages/home-768.webp) | Two-column grid from 768px | P1 |
| M-4 (N-1) | 360–430 | Menu | Opening Services lists eight items with descriptions. Products, About and Contact move to 1,035px and below on an 800px screen | [`menu-open-390`](website-audit/screenshots/findings/menu-open-390.webp) | Four services, names only | P1 |
| M-5 | 768 | Home hero | Supporting sentence squeezed into a narrow four-line column beside the buttons | [`home-first-768`](website-audit/screenshots/findings/home-first-768.webp) | Stack text above buttons until 1024px | P2 |
| M-6 (S-1, S-3) | 360–430 | Service cards | Arrows use a row above the cards; the first card's text falls below the screen | [`services-390`](website-audit/screenshots/findings/services-390.webp) | Arrows below, 4:5 cards | P1 |
| M-7 (P-1) | 360–430 | Service pages | 9 to 10 screens each | [`services_ai-automation-390`](website-audit/screenshots/pages/services_ai-automation-390.webp) | Merge problem and example. Target 5,500px | P1 |
| M-8 (P-1) | 360–430 | Service pages | "Related services" uses about 750px for three links | same | Three plain rows, about 200px | P2 |
| M-9 (K-1) | 360–430 | Contact | Example message comes after the form | [`contact-390`](website-audit/screenshots/pages/contact-390.webp) | Help text above the message field | P1 |
| M-10 (A-1) | 1024 | Custom software | Drawing labels shrink to **10.3px** (13.2px at 1280) | [`services_custom-software-development-1024`](website-audit/screenshots/pages/services_custom-software-development-1024.webp) | Larger drawing or labels outside it. Minimum 13px | P1 |
| M-11 | 360–430 | Header, footer | Header "Contact" is 36px high, footer links 32px, breadcrumb and Icons8 links 24px | Measured | 44px touch height. The 24px legal minimum is already met | P2 |
| M-12 | 360–430 | Footer | 956px tall | [`home-390`](website-audit/screenshots/pages/home-390.webp) | Four services, two columns of links. Target 600px | P2 |
| M-13 (G-4) | 360–430 | Grid | Pause button 2,676px from the top | Measured | G-4 | P1 |
| M-14 (IA-2) | 768 | Products | Showcases reach 1,164–1,208px each | [`products-768`](website-audit/screenshots/pages/products-768.webp) | Solved by merging the page | P2 |
| M-15 | 360–430 | Header | Button reads "Contact" on phones and "Discuss your project" on desktop | [`home-first-390`](website-audit/screenshots/findings/home-first-390.webp) | Acceptable: space is short and the destination is the same | Keep |

### Checks that passed

| Area | Result |
|---|---|
| Navigation | Menu opens, closes with Escape and returns focus. Main action always visible in it |
| Typography | Homepage headline 46px, section headings about 33px, body 17px or more. Small print never below 13px outside M-10 |
| Chooser | The answer appears within the same screen when the question is at the top ([`chooser-tap-390`](website-audit/screenshots/findings/chooser-tap-390.webp)) |
| Touch and swipe | Cards swipe natively; no part of the page needs hover, except choosing a grid panel |
| Contact | Form begins 376px from the top on a 390px phone |

**Not tested:** real iPhones or Android phones, landscape, and on-screen keyboard behaviour.

---

## 12. Proposed information architecture

### 12.1 Recommended sitemap

```
/                                        Home
├── /services                            Four services, and how they work together
│   ├── /services/ai-agent-development           AI Agents
│   │     includes: AI integrations
│   ├── /services/business-process-automation    Business Automations
│   │     includes: AI automation of documents and messages
│   ├── /services/web-application-development    Web Applications
│   │     includes: customer portals, SaaS products
│   └── /services/custom-software-development    Custom Software
│         includes: internal tools, technical consulting
├── /about
├── /contact
└── /privacy                             New; needs your text
```

**Supporting pages stay live but leave the main navigation:** `/services/ai-integrations`, `/services/saas-development` and `/services/technical-consulting`. They have distinct content that may bring search visitors. Link them from their parent service.

**Two pages merge, with permanent redirects in `next.config`:**

| From | To | Why |
|---|---|---|
| `/services/ai-automation` | `/services/business-process-automation` | A buyer cannot tell them apart |
| `/products` | `/services` | No products exist |

Keep existing addresses. Only visible names change.

### 12.2 Navigation

| Place | Now | Proposed |
|---|---|---|
| Header | Services, Products, About, Contact, button | Services, About, Contact, button |
| Services panel | Eight items in three groups | Four services with one line each, then "All services" |
| Phone menu | Eight items with descriptions | Four names, "All services", About, Contact, button |
| Footer | Eight long names | Four services, "All services", About, Contact, Privacy |

### 12.3 Homepage order

| # | Section | Why here | Next step offered |
|---|---|---|---|
| 1 | **Hero** with the running chart | Says what WoeTech does and shows it at once | Discuss your project / See our services |
| 2 | **What we build**: four large cards | The visitor can now pick their need | A service page |
| 3 | **How the pieces work together**: one request, four panels | Explains how the solutions work, once, in order | – |
| 4 | **Does this job need AI?**: the chooser | Answers the main doubt and proves honest advice | The matching service |
| 5 | **How a project runs**: four steps, with "You get" | Removes the risk of starting | – |
| 6 | **Which process would you fix first?** | Easiest possible first step | Contact, with the answer filled in |

When a real project exists, it goes **between 2 and 3**. Until then there is no empty slot.

**One story:** *what we do → what you can buy → how it works → is it right for me → how we would work → begin.*

**Effect.** Removing the relay and Applications sections saves 1,812px on a phone. The shorter grid saves about 1,500px. The page goes from 10,586px to about 7,300px, plus whatever extra height the hero chart needs. These are estimates.

### 12.4 Six visitor journeys

| Visitor wants | Path now | Friction now | Proposed path |
|---|---|---|---|
| **AI agents** | Home card → page → contact | Card shows code; service lost at contact | Card shows an agent at work → page opens with what it may and may not do → contact, prefilled |
| **Business automation** | Home shows "AI automation solutions" and "Business process automation" | Must choose between two alike pages | One card, one page |
| **Custom software** | Custom software, or "Internal software" under Products | Two places with different content | One page, with internal tools listed on it |
| **A web application** | Web applications, SaaS, or Products | Three possible places | One page, with a link for founders building SaaS |
| **Comparing providers** | About → services → nothing | No projects, people or commercial terms | About → "You get" list → an answered question about ownership and exit. Later: team and projects |
| **Ready to talk** | Button on every page | Service must be chosen again; no email address; no privacy notice | Button → prefilled form → clear next step |

---

## 13. Accessibility audit

### Verified in this audit

| Check | Result |
|---|---|
| axe, WCAG 2.0 to 2.2 A and AA plus best practice, 13 pages at 390 and 1440px | No violations (part of 2,378 passed checks) |
| Lighthouse accessibility on three pages | 100 |
| Keyboard use of menus, carousel, drawing replay and form | Passed (part of 84 interaction checks) |
| Reduced motion, high contrast, headings, skip link | Passed |
| Target size | All at least 24px. Several under a comfortable 44px (M-11) |

### Problems found

| ID | Status | Problem | Change |
|---|---|---|---|
| A-1 | Verified | Drawing labels of 10.3px at 1024px on the custom software page | Minimum 13px |
| A-2 | Verified | The grid's pause control exists, but is over three phone screens away from the first movement | Move it to the top, or stop looping |
| A-3 | Verified | The hero placeholder has empty alternative text, so automated tests pass while the visitor sees nothing | Add a test that fails on placeholder files |
| A-4 | Suspected | The chooser's answer may not be announced clearly by every screen reader | Test it |
| A-5 | Suspected | White text over new scenes could lose contrast | Check 4.5:1 on every card at every width |

### Needs further testing

NVDA, JAWS, VoiceOver and TalkBack. 200% text-only zoom. Voice control. Real touch devices. Automated tools find only some problems, so this is **not** a certificate of WCAG conformance.

---

## 14. Performance and SEO

### 14.1 Performance: verified in the lab

Production build served locally. These are lab figures from one computer, not real visitors.

Lighthouse 13.8, mobile, one run per page:

| Page | Performance | Largest paint | Blocking time | Layout shift | Page weight |
|---|---|---|---|---|---|
| `/` | 84 | 1.2s | 640ms | 0 | 355 KB |
| `/services/ai-agent-development` | 74 | 1.5s | 1,570ms | 0 | 343 KB |
| `/contact` | 77 | 1.1s | 1,150ms | 0 | 324 KB |

- **Paint speed and stability are good.** All three load their main content in 1.5 seconds or less.
- **Blocking time is the weak point.** The browser is busy for too long after the first paint. The computer was running other work, and a single run varies, so treat these as a signal and repeat them. Our separate six-page test (median of three) also found 439 to 751ms.
- Every page loads about 155 to 168 KB of script. Lighthouse estimates 30 KB of it unused.

| ID | Status | Issue | Action |
|---|---|---|---|
| F-1 | Verified, size uncertain | High main-thread blocking | Profile start-up. Measure three or more runs on a quiet machine |
| F-2 | Suspected | The looping grid keeps the browser working | Play once (G-3) |
| F-3 | Risk | Four large scenes could add weight | At most 90 KB each on phones, lazy after the first |
| F-4 | Needs testing | Real speed on the live site | Measure after deployment |

### 14.2 SEO

| Status | Finding |
|---|---|
| Verified | Unique titles, descriptions, canonical addresses and social images on all 13 pages. Sitemap, robots file and structured data present. Lighthouse SEO 100 on three pages |
| Verified | The homepage's main heading does not name a service. The new supporting sentence does |
| Verified | Site description and tests refer to eight services. Update with IA-1 |
| Verified | Two pages target nearly the same subject: AI automation and business process automation. Merging removes the overlap |
| Verified | The sitemap has no last-modified dates. Optional |
| Suspected | `https://woetech.com` is the default address in code. Confirm it is yours and correct |
| Needs testing | Search Console, current rankings and traffic. **Check these before redirecting any page** |

---

## 15. Priority matrix

**P0** critical clarity or usability · **P1** high impact · **P2** important refinement · **P3** optional.

| ID | Recommendation | Priority | Effort | Expected impact |
|---|---|---|---|---|
| H-1 | Replace the blank hero with Version 1's running chart | **P0** | Low | Visitor understanding, visual hierarchy |
| H-2 | Name the four services in the hero's supporting sentence | **P0** | Low | Visitor understanding, conversion |
| IA-1 | Use the same four service names everywhere | **P0** | Medium | Visitor understanding, navigation |
| C-1 | Confirm the form can deliver email before launch (it needs Resend settings) | **P0** | Low | Conversion |
| C-2 | Carry the chosen service into the contact form | **P1** | Low | Conversion |
| T-1 | Rewrite section headings and first sentences (7.3 to 7.5) | **P1** | Low | Visitor understanding |
| IA-2 | Merge `/products` and `/services/ai-automation`, with redirects | **P1** | Medium | Navigation, maintainability |
| IA-3 | Reorder home to six sections | **P1** | Medium | Visitor understanding, mobile usability |
| G-1 | Grid: four panels in story order | **P1** | Medium | Visitor understanding, mobile usability |
| G-2 | Grid: two columns from 768px | **P1** | Low | Mobile usability |
| G-3 | Grid: each panel plays once when seen | **P1** | Medium | Accessibility, visual hierarchy |
| G-4 | Grid: replay control at the top | **P1** | Low | Accessibility |
| G-5 | Grid: fewer labels | **P1** | Low | Visitor understanding |
| S-1 | Cards: 4:5 stage, larger on tablet and desktop | **P1** | Medium | Visual hierarchy, mobile usability |
| S-2 | Cards: four matching original scenes | **P1** | High | Visitor understanding, visual hierarchy |
| S-3 | Cards: arrows below on phones, "Explore" label | **P1** | Low | Mobile usability, conversion |
| N-1 | Phone menu: four services, names only | **P1** | Low | Navigation, mobile usability |
| P-1 | Service pages: merge the repeated before/after stories; shorten "Related services" on phones | **P1** | Medium | Mobile usability, visitor understanding |
| P-2 | Services overview: four blocks and one connected flow | **P1** | Medium | Navigation, visitor understanding |
| L-1 | Privacy notice, once you supply it | **P1** | Low | Conversion |
| A-1 | Fix 10.3px drawing labels | **P1** | Low | Accessibility |
| K-1 | Contact: move the example into help text | **P1** | Low | Conversion, mobile usability |
| F-1 | Investigate main-thread blocking | **P2** | Medium | Mobile usability |
| P-3 | Replace repeated stock photographs | **P2** | Medium | Visual hierarchy |
| P-4 | Remove two mismatched drawings (SaaS, integrations) | **P2** | Low | Visitor understanding |
| B-1 | About: specific value titles, plain Monday rows | **P2** | Low | Visitor understanding |
| M-5 | Tablet hero: stack text and buttons | **P2** | Low | Visual hierarchy |
| M-11 | 44px touch height in header and footer | **P2** | Low | Accessibility |
| M-12 | Shorter phone footer | **P2** | Low | Mobile usability |
| Q-1 | Tests: fail on placeholder images; update counts of eight services | **P2** | Low | Maintainability |
| D-1 | Update outdated `docs/website-architecture.md` | **P2** | Low | Maintainability |
| X-1 | Project story, when a real one is approved | **P2** | Medium | Conversion |
| X-2 | Team section, when real details exist | **P2** | Medium | Conversion |
| G-6 | Grid: higher-quality rendered version | **P3** | High | Visual hierarchy |
| X-3 | Sitemap last-modified dates | **P3** | Low | Maintainability |

F-2 to F-4 in section 14 are risks and tests, not separate changes. F-2 is solved by G-3; F-3 is a limit on S-2; F-4 belongs to Phase 6.

### Repeated photographs (P-3)

| Photograph | Used on |
|---|---|
| Checking the work | AI agents page, Products |
| Writing software | Home card, custom software, Products |
| One entry | Home, business process automation |
| Code and documentation | Home AI agents card, AI integrations |
| Lit screen | Home automation card, Services |
| App in hand | Home web applications card, web applications |
| Designing the product | SaaS, Products |

Where nothing relevant is available, use no picture. A clean text section is better than an unrelated photograph.

---

## 16. Phased implementation roadmap

Each phase can be released on its own.

| Phase | Goal | Tasks | Depends on |
|---|---|---|---|
| **0. Decide** | Remove open questions | Three decisions in section 17. Back up the project; it has no Git history here | You |
| **1. First impression** | A visitor knows what WoeTech does | H-1, H-2, C-1, C-2, A-1, Q-1 (placeholder test) | Decision 1 |
| **2. One clear structure** | Four services everywhere, shorter homepage | IA-1, IA-2, IA-3, T-1, N-1, P-2, M-12, L-1, Q-1 (counts), D-1 | Decisions 2 and 3; search data |
| **3. Service cards** | The premium card stage | S-1, S-3 first; then S-2 previews, approval, final scenes | Phase 2 names; your reference images |
| **4. Technical grid** | Understood without reading labels | G-1 to G-5 | Phase 2 order |
| **5. Inner pages** | Shorter and clearer | P-1, P-3, P-4, K-1, B-1, M-5, M-11 | Phase 2 |
| **6. Speed and real devices** | Proven quality | F-1, screen readers, real phones | Phases 3 to 5 |
| **7. Proof** | Trust | X-1, X-2 | Real material from you |

### Notes for whoever builds it

**H-1, running chart**
- Copy `RunningChart.tsx`, `morning.ts` and `running-chart.css` from `version 1/src/components/chart/` into `src/components/chart/`. Bring `version 1/tests/chart.test.ts` too.
- Use it in the `.h-hero` scene of `src/app/page.tsx`, in place of `<Photo name="hero">`.
- It needs no client JavaScript and has a separate tall drawing for phones.
- Keep the caption saying the morning is invented and not client data.
- **Recommended form:** no "With a system / By hand" switch. `scripts/qa.mjs` contains the check "home opening has no comparison control". If you want the switch, that check must change.
- On phones, limit its height so "What we build" begins within about two screens. The full drawing made Version 1's page longer.

**C-2, service handover**
- Add `?service=<slug>` to service page buttons (`src/app/services/[slug]/page.tsx`).
- `/contact` already reads `?about=` from the homepage question. Follow the same method, and accept only known service names.

**IA-1, names**
- Start in `src/content/services.ts` and `src/content/site.ts`. The menu, footer, cards, sitemap and contact list read from there.
- `scripts/qa.mjs` expects exactly eight services in the phone menu and on the homepage, six named homepage sections, and six homepage pictures. Update these on purpose, in the same change.

**General**
- Read the relevant guide in `node_modules/next/dist/docs/` first, as `AGENTS.md` requires.
- Use design tokens only. No new colours, fonts or button styles.

---

## 17. Dependencies, risks and decisions needed

### Decisions

| # | Question | Recommendation | Effect |
|---|---|---|---|
| 1 | What goes in the hero? | Version 1's chart, without the switch | Unblocks Phase 1 |
| 2 | Do eight services become four? | Yes, with three supporting pages kept | Unblocks Phase 2 |
| 3 | Does `/products` merge into Services? | Yes, unless a real product is coming soon | Unblocks Phase 2 |

### Risks

| Risk | Likelihood | Prevention |
|---|---|---|
| Redirecting a page that brings search traffic | Unknown | Check Search Console first |
| Artwork turns out generic or inconsistent | Medium | Approve one scene before making four. Fall back to the 2×2 layout |
| The hero chart reads as a dashboard | Low | It is labelled, simple and tested in Version 1. Show it to five people first |
| Shared grid drawings break service pages | Medium | Check all five pages after each grid change |
| Tests are loosened to make changes pass | Medium | Change only the checks named above |
| Losing current work | Medium | No Git repository was found in the project folder. Create one or back up first |
| Unconfirmed claims go live | Medium | Clear the list in 7.6 |

### Kept out on purpose

No new colours, fonts, button styles, logo changes, About hero changes, framework changes, chat widgets, pop-ups, blog, invented testimonials or logo walls.

---

## 18. Acceptance criteria

**Every phase:** `npm run check` and `npm run qa` pass. No sideways scrolling at the eight widths. No new axe violations. Screenshots at 390, 768 and 1440px are reviewed by eye. Nothing is claimed that you have not confirmed.

| Phase | Done when |
|---|---|
| **0** | Three decisions are written down. A restorable backup exists |
| **1** | No placeholder is visible on any page. All four services are named in the first screen at 390 and 1440px. Four of five people outside the company can say what WoeTech does after five seconds. A test enquiry reaches the real inbox. From each service page, the contact form opens with that service selected. No text is under 13px at any width |
| **2** | The same four names appear in the menu, homepage, services page, footer and form. `/products` and `/services/ai-automation` redirect permanently. Home has six sections. With the phone menu open on Services, every link is visible within 800px. Every section's first sentence passes the plain-words rule in 7.1 |
| **3** | Cards match the sizes in 9.2 within 5%. Part of the next card is visible from 360 to 1440px. Swipe, arrows, drag, keyboard and no-JavaScript all work. Card text has 4.5:1 contrast. With titles covered, four of five people match each scene to its service. Card pictures are 90 KB or less on phones |
| **4** | Four panels, at most three labels each. Grid is 1,600px or less at 390px and 1,000px or less at 768px. Nothing loops, or its pause control is beside the heading. With reduced motion, the finished picture shows. Two of three non-technical people can explain each still panel |
| **5** | Home is 7,500px or less at 390px. Service pages are 5,500px or less. No photograph appears on more than one page. No page tells the same before/after story twice. About's opening is unchanged |
| **6** | Blocking time is under 200ms on the homepage, as a median of five quiet runs. Largest paint stays under 2.5s and layout shift under 0.1. VoiceOver and TalkBack complete the menu, cards, chooser and form. One real iPhone and one Android phone are checked |
| **7** | Every project, person and figure has written approval |

---

## Appendix: checks run for this audit

| Check | Date | Result |
|---|---|---|
| `next build` on a copy, including TypeScript | 23 Dec 2026 | Passed |
| Vitest | 23 Dec 2026 | 36 of 36 passed |
| ESLint | 23 Dec 2026 | No errors |
| `scripts/qa.mjs`, page sweep, 13 pages at nine widths | 23 Dec 2026 | 2,378 passed, 0 failed |
| `scripts/qa.mjs`, interactions | 23 Dec 2026 | 84 passed, 0 failed |
| Lighthouse 13.8 on three pages | 23 Dec 2026 | See 14.1 |
| Our captures, 13 pages at eight widths | 23 Dec 2026 | No overflow, no console errors |
| Real devices, Safari, Firefox, screen readers, real email, live site | – | **Not tested** |

**Screenshot folders** in `docs/website-audit/screenshots/`: `pages/` (every page at every width, named `<page>-<width>.webp`), `findings/` (close-ups and interactions), `version-1/`, `references/` (other companies; internal use only).
