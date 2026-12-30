# Architecture audit, 22 December 2026

What was wrong with the structure of the site, and what changed. The rules that came out of it are in `website-architecture.md`. Screenshots: `reports/architecture/before` and `reports/architecture/after`.

Not touched: colours, type, buttons, tokens, the files in `Design System/`, images, URLs, metadata and the contact form's behaviour.

## Findings

| # | Where | Finding | Severity | Change |
|---|---|---|---|---|
| 1 | Home | Four services shown as cards, then the same four again as four full sections, each with links | High | One "What we build" section with all eight services, each linked once |
| 2 | Home | "Software or a person?" explained twice, by a table and by the chooser, five sections apart | High | One section with the chooser. The table moved to AI agent development, which had no example |
| 3 | Home | Nothing said how applications, automation, agents and people work together | High | New section: one request, passed along |
| 4 | Home | No way onward to Products or About from the body | Medium | One link each, where the subject comes up |
| 5 | Service pages | Four had an empty "Video coming soon" band, on three of them the only example; consulting, SaaS and web applications had none | High | Every page has an example in words, or something real of ours. Recordings join it when supplied |
| 6 | Service pages | Five opening grounds and two opening layouts, with no meaning | High | One opening. Services open on ink, company pages on paper |
| 7 | Service pages | The same closing words on all eight | Medium | A closing question in each service's own terms |
| 8 | Service pages | Related services took a full section in the same layout as the one before | Medium | A short row of three |
| 9 | Consulting | Pink opening as well as pink closing; the breadcrumb separators could not be seen | Medium | Pink is the closing invitation only |
| 10 | Services | Three sections in a row with one layout on changing grounds | Medium | One list on one ground |
| 11 | About | "How we work" repeated the home process | Medium | Removed; links to the process instead. Beliefs come first, then the working day that shows them |
| 12 | Menu, services page, footer | Three different groupings: consulting sat under "Internal software", "Advice" and "More services" | High | One grouping, read by all three and tested |
| 13 | All | Eight column ratios and several gaps, so edges did not line up between sections | High | Four proportions and one gap |
| 14 | All | Three light grounds used without a rule | Medium | Paper and white alternate; a third, almost identical grey is no longer used |
| 15 | Header | On service pages nothing was marked as the current area | Low | Services is underlined |

## Found while testing

Someone going from home to a service page downloaded the opening picture twice: once as a preload, once as the larger copy the browser already had. The preload is gone from those pages, and the home cards now ask for the size they are drawn at.

## Examples written for this change

They are drafted from what the service pages already said. Those that are made up say "An example" and name no client. Please check that they describe how you work: AI automation (supplier invoice), AI integrations (support reply), SaaS (new customer), consulting (ranked plan). The web application page invites visitors to test this website; the browser suite checks those claims.

## Still missing, and only you can supply it

Real projects with permission to show them, client quotes, the team, and the recordings and screenshots listed in `MEDIA_ASSET_PLAN.md`. The site leaves these out and invents nothing.
