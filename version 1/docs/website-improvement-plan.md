# WOETECH website improvement plan

> Superseded on 22 December 2026 by the version 2 redesign. See `Design System/docs/brand/ART-DIRECTION.md`. The list of content only the business can supply still stands.

18 December 2026. Plan only: no code has changed.

## Basis

- Production build screenshotted at 1440px and 390px: home, services, AI agent service page, products, about, contact. Not every route or width.
- Stills only. Motion was judged from code, not watched.
- Comparison with Vercel, Linear and others uses `design-reference-research.md` (13 December).

## Verdict

The site is clean, honest and consistent. It is boring because it is **static, uniform and quiet**: nothing happens unless you click, every section has the same shape, and nothing stands out as the one thing to remember.

## Findings

| # | Page | Issue | Evidence | Severity | Fix |
|---|---|---|---|---|---|
| 1 | Home | The best idea, the approval demo, waits for a click and looks like a screenshot | `home-1440-fold` | High | It plays itself up to the approval, then asks the visitor to decide |
| 2 | Home, others | Section after section opens the same way: big heading left, lead text right | `home-1440` | High | Three or four different section shapes; never two alike in a row |
| 3 | All | Black ground, 1px grey boxes and grey text from top to the ivory band; brand colour is almost absent after the first screen | all shots | High | Larger artefacts, two surface levels, brand signal on the live path of each section |
| 4 | Home | "What we build" shows three small interfaces with text too small to read | `home-1440` | High | One large product stage with three tabs, cropped and readable |
| 5 | Home | Hero background lines are faint and run behind the buttons; buttons float apart from the text they belong to | `home-1440-fold` | High | Buttons under the text; artwork connected to the demo |
| 6 | All | No proof that real people or real work exist: no case study, team, founder or client | `about-1440` | High | Needs facts from you, see below |
| 7 | Home, phone | 8,163px of stacked boxes that all look alike | `home-390` | Medium | Show one panel per section, cut secondary lists |
| 8 | Home | About 690 words; Vercel's home had about 180 (counted on 13 December, possibly by a slightly different method) | measured | Medium | Cut to about 350; one sentence and a few nouns per section |
| 9 | Home, service | Comparison, choices and process are text in thin boxes | `home-1440`, `ai-agent-development-1440` | Medium | Turn each into something that moves or responds |
| 10 | Header | Two "Discuss your project" buttons in the first screen | `home-1440-fold` | Low | Show the header button after the hero scrolls away |

## The direction

One idea carries the whole site: **the run**. Work arrives, an agent reads it, a person approves, it is posted. The pink line that marks it starts in the hero and continues down the page. This is what Vercel does with its triangle and Raycast with its keyboard: one motif, repeated. It is ours and it copies nobody.

## Home page, section by section

| Section | Now | Proposed |
|---|---|---|
| Hero | Headline, floating buttons, still demo | Headline and buttons together; large demo that runs by itself and pauses at "Approve" |
| How work runs | Toggle between two rows of boxes | Scrolling turns the manual steps into the automated run, one step at a time |
| What we build | Three small cards | One full-width stage, three tabs, each playing a short scene |
| Engineering | Static layer diagram | A request travels down the layers and stops at approval; each of the three points highlights its layer |
| AI or rules | Four text columns | "Try it": pick an example task, see whether we would use a rule, a model, a person or nothing |
| Process | Four numbered columns | Timeline showing what you receive at each stage |
| Closing | Ivory band | Keep; add a one-line field "Which process is slowing you down?" that fills the contact form |

Other pages follow once the home page is approved: service pages get a playing scene at the top, About gets people, Contact stays as it is apart from small polish.

## Motion

| # | Place | Purpose | Motion | Reduced motion |
|---|---|---|---|---|
| 1 | Hero demo | Explanation | Steps light in order (about 600ms apart), line draws, stops at approval; runs once, with replay | Show the waiting state |
| 2 | Hero entrance | Spatial consistency | Demo rises 16px and fades, 400ms `cubic-bezier(0.23, 1, 0.32, 1)`; headline is never hidden | None |
| 3 | How work runs | Explanation | Scroll-linked CSS (`animation-timeline: view()`), transform and opacity only | Keep the toggle |
| 4 | Engineering diagram | Explanation | Dot travels the path once when in view | Static line |
| 5 | Stage tabs | State change | 200ms crossfade, indicator slides | Instant |
| 6 | Link rows and cells | Feedback | 120ms background and arrow shift, hover devices only | Colour only |

Not animating: navigation menus, form fields, body text, FAQ. No scroll-jacking, carousels or looping decoration. Buttons already have press feedback.

## Decisions needed

1. **Design system rules.** `MOTION-AND-INTERACTION.md` forbids parallax and looping decoration and limits UI motion to 260ms; `ELEVATION-AND-SURFACES.md` forbids glows. Recommendation: keep the bans on glows, glass and parallax, and add a written exception for product demos and scroll-linked explanation on marketing pages.
2. **Speed.** JavaScript is already 146 to 149 KB against a 90 KB target. Recommendation: build motion in CSS, no animation library, no 3D or WebGL.
3. **Real content.** Please supply whatever is true and publishable:
   - projects you have built (even internal ones), with screenshots
   - founder and team names, photos, short biographies
   - clients or testimonials with written permission
   - location, business email, booking link
   - tools and platforms you actually work with

   Nothing will be invented. Without this the site can look much better but will still feel unproven.

## Order of work

| Phase | Work | Done when |
|---|---|---|
| 1 | Hero: layout and self-playing demo | You approve it at 390, 768 and 1440px |
| 2 | Home sections: stage, diagram, scroll story, shorter copy | No two neighbouring sections alike |
| 3 | "Try it" chooser and closing field | Works by keyboard and touch |
| 4 | Service, products and about pages; proof content | Real content in place |
| 5 | QA: `npm run check`, `npm run qa`, performance, reduced motion | Results reported, including failures |

Start with phase 1 alone. It changes the first impression most and shows whether the direction is right.
