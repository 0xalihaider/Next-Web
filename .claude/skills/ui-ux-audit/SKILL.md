---
name: ui-ux-audit
description: Audit the rendered WOETECH website like a demanding design reviewer: hierarchy, spacing, typography, alignment, responsiveness, storytelling, colour and accessibility, then implement the fixes. Use when asked to review, critique or improve how the site looks or feels.
---

# UI/UX audit (WOETECH)

## When to activate

"Review the site", "it looks generic", "polish", before a release, after a large visual change.

## Rule zero

Audit the **rendered** site, not the source. Build and run it (`npm run build && npm start`), then capture screenshots at 390, 768 and 1440px (`npm run qa` writes them to `reports/qa/shots/`, or use browser automation). Look at them.

## What to inspect, per page

1. **First screen:** Is it clear within five seconds what WOETECH does and for whom? Is there one obvious primary action? Is there a strong visual anchor?
2. **Hierarchy:** one dominant element per section; headings visibly larger than body; secondary text clearly secondary.
3. **Spacing:** consistent band padding (`--wt-space-12`/`16`), consistent gaps inside groups, no cramped or orphaned elements. Space between groups larger than within groups.
4. **Alignment:** shared left edge from `Container`; text and visuals align to the same grid; no near-misses of a few pixels.
5. **Typography:** measure 45 to 75 characters; no widows in headings where avoidable (`text-wrap: balance`); sentence case; monospace only for source code.
6. **Composition variety:** are consecutive sections the same layout? Are there walls of identical cards?
7. **Storytelling:** does the page progress problem, approach, proof, process, action? Is anything there only to fill space?
8. **Colour discipline:** coral only where a person decides; no gradients or stray hues.
9. **Imagery:** consistent style, appropriate crop, not competing with text, captions honest.
10. **Responsiveness:** reflow without overflow; touch targets; menu usability.
11. **Accessibility:** contrast, focus visibility, headings order (see `accessibility-engineering`).
12. **Unnecessary UI:** remove elements that do not help the visitor decide or act.

## Output format

A table per page: issue, evidence (screenshot name and width), severity (high, medium, low), fix. Then implement high and medium fixes, rebuild, re-capture, and compare before and after.

## Common mistakes

- Reviewing code and calling it a visual audit.
- Recommending changes without implementing them when asked to improve.
- Proposing new brand colours or fonts to "add personality".
- Adding fake social proof to "build trust".

## Verification checklist

- [ ] Screenshots taken at three widths for every route reviewed.
- [ ] Each finding has evidence.
- [ ] Fixes implemented and re-checked with new screenshots.
- [ ] Results written to `docs/` or the delivery report.
