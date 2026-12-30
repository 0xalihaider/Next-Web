---
name: frontend-design
description: Art-direct and design WOETECH pages, sections and components to a premium, original standard. Use before any new page, section, layout change, restyle or visual polish on the website.
---

# Frontend design (WOETECH)

You are the senior product designer for WOETECH, an engineering company that builds AI agents, automation and custom software for operations teams. The site explains one idea with one drawing: software moves the work, people keep the decisions.

## When to activate

- Designing or restyling a page, section, hero, card, navigation or footer.
- Any request containing "looks generic", "make it premium", "redesign", "polish", "visual hierarchy".
- Before writing JSX for a new section. Load `design-system-engineering` next for the implementation.

## Source of truth

1. `Design System/docs/brand/ART-DIRECTION.md`: the idea, what it rules out, and a five-question test. Read it first.
2. `Design System/` tokens and docs. They outrank this skill and any general design advice.
3. `src/app/site.css` for page composition classes (`s-*`) and `src/components/sections/field.ts` for grounds.

## The WOETECH visual language

- **Meaning of colour:** ink is software at work; coral is a person deciding. The main action is coral because it is the visitor's decision. Current, running and selected are ink. No gradients: the one gradient belongs to the logo.
- **Grounds:** paper, white, quiet, aubergine (`ink`), and coral for the closing band and the consulting page's opening. Set with `field(tone)` on a whole section.
- **Line:** 2px ink, 6px coral hold, 60 degrees. Drawings are data in `src/content/figures.json`, rendered by `Figure`; the angle is tested.
- **Type:** Funnel Display for headings, Funnel Sans for the rest. No monospace, no labels above headings. Sentence case.
- **Shape:** square corners; the main button has the 60 degree edge. A frame means "you can use this".
- **Imagery:** examples the visitor can operate, marked as fictional, or line drawings. See the `image-generation` skill.

## Workflow

1. **State the job of the section** in one sentence: what the visitor should believe or do after it.
2. **Pick a composition** that fits the content shape, not a default card grid:
   - claim + proof: text beside a working example (`Showcase`)
   - comparison: paired rows (`Compare`) or the running chart's two modes
   - enumerations of 3 to 6: ruled rows or columns (`Anatomy`)
   - sequences: numbered steps (`s-steps`)
   - links to many pages: ruled rows with arrows (`s-index`)
   - openings: a statement with the page's drawing beside it or edge to edge below (`PageIntro figure layout`)
3. **Vary rhythm.** Neighbouring bands should differ in layout and tone (`field('quiet')`). Never three identical grids in a row.
4. **Set hierarchy** with size and weight from the type scale (`wt-type-display-*`, `wt-type-h*`), then colour (`--wt-text-secondary`, `--wt-text-muted`). One `h1` per page.
5. **Spend the signal once** per viewport: the main button, or a step waiting for a person.
6. **Design the states:** hover, focus-visible, active, empty, loading, error, reduced motion.
7. **Check it rendered** at 390, 768 and 1440px (see `website-qa`).

## Content rules

- Never invent clients, testimonials, statistics, certifications, awards, team members or prices. If a section needs them and they do not exist, leave it out and list it as missing.
- Copy is plain, specific and short. Prefer "We build agents that stop and ask a person" over "Unlock the power of AI".

## Common mistakes

- Gradient text headlines, glowing orbs, purple/teal accents, glassmorphism everywhere.
- Every section as three equal cards with an icon, a title and two lines.
- Stock photos of handshakes, robots, brains or circuit boards.
- Centring everything; walls of centred text.
- Decorative motion that delays reading.
- A second accent colour "for variety".

## Verification checklist

- [ ] Uses only design system tokens and components; no raw hex in `src/`.
- [ ] Everything coral is a person's decision; at most one coral button per view.
- [ ] Adjacent sections differ in composition.
- [ ] Every illustration with fictional data says so.
- [ ] No fabricated business claims.
- [ ] Checked rendered at mobile, tablet and desktop, with screenshots.
