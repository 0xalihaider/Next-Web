# Art direction: the running chart

Decided 22 December 2026, when version 2 replaced the black, ivory and gradient identity.

## The idea

In the nineteenth century, railway engineers drew a whole day of trains on one sheet: time across, stations down, one line per train. A slanted line is a train moving. A flat line is a train standing still. One look shows whether the day works.

WOETECH does the same for the work inside a business. So the identity is that chart:

| On the page | Means |
|---|---|
| **Ink line, slanted** | Software moving the work |
| **Coral line, flat** | The work has stopped because a person should decide |
| **60 degrees** | The slant of every line. It is measured from the diagonals of the W monogram |

This is an explanation before it is a decoration. A visitor who understands the chart understands what WOETECH sells: *software moves the work, people keep the decisions.*

## Directions compared

| | A. The running chart | B. The operating manual | C. The machine room | D. Drenched coral |
|---|---|---|---|---|
| Idea | Work drawn as movement and waiting | Swiss, type only, like a well-made technical manual | Engraved drawings of mechanisms, one per service | Full coral pages, giant geometry from the W |
| Explains what WOETECH does | **Yes, without words** | Only through copy | Loosely: gears are not software | No |
| Ownable | **Yes: the angle comes from the logo** | Weak: many studios look like this | Medium | Strong, but by volume |
| Works in product screens too | **Yes: waiting, moving, done** | Yes | No | No |
| Risk | Reads as a dashboard if drawn carelessly | Forgettable | Nostalgic, costly to extend | Tiring; hides the message; breaks the rule against using the monogram as decoration |
| Verdict | **Chosen** | Its restraint in type and layout was kept | Rejected | Its confidence was kept for one closing band per page |

## The ingredients

- **Colour.** Cool paper, white, a quieter paper, aubergine ink and one flat coral. See [Colour guidelines](COLOR-GUIDELINES.md).
- **Type.** Funnel Display for statements, Funnel Sans for everything else. See [Typography guidelines](TYPOGRAPHY-GUIDELINES.md).
- **Line.** 2px ink, 6px coral hold, 60 degrees. One drawing for each service, in `src/content/figures.json` of the website.
- **Shape.** Square corners. The main button carries the 60 degree edge.
- **Composition.** Whole sections change ground. Neighbouring sections differ in split, scale or ground. Drawings run to the edge of the window.
- **Proof.** Working examples the visitor can operate, always marked as fictional. Never a picture of a dashboard.

## What it rules out

| Not used | Because |
|---|---|
| Gradients outside the logo, glows, blur, glass | They decorate and say nothing |
| Pills, icon tiles, badges above headings, window dots | They are the default of generated pages |
| Rows of three identical cards, a box round every item | Lists with one ink rule read faster |
| Monospace for labels or numbers | It is a costume for "technical"; code is the only use |
| Everything fading in on scroll | Motion is kept for lines that draw and states that change |
| Stock illustrations, robots, brains, circuits | They describe no real work |
| Invented numbers, clients or quotes | They are untrue |

## Test for a new page

1. Cover the logo. Could it belong to another company? If so, it is not finished.
2. Is everything coral a decision by a person?
3. Is every slanted line at 60 degrees?
4. Do two neighbouring sections share a layout and a ground? Change one.
5. Does any sentence exist only to fill space? Remove it.
