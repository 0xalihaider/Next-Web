# Colour system

Meaning and proportion: [Colour guidelines](../brand/COLOR-GUIDELINES.md). Every value: [TOKEN-REFERENCE](TOKEN-REFERENCE.md).

## Ramps (primitive)

Written in **OKLCH** in `tokens/tokens.json`.

| Ramp | Steps | Anchor | Use |
|---|---|---|---|
| neutral | 0 to 1000 | Hue 345. 50 is paper, 900 aubergine, 950 ink | Grounds, text, lines |
| signal | 50 to 950 | 500 is coral, the midpoint of the logo gradient | Decisions |
| green, red | 50 to 950 | none | Status only |
| brand | 4 values | The official logo colours | The logo only |

## Semantic roles

| Group | Tokens | Purpose |
|---|---|---|
| bg | canvas, subtle, inset, inverse | Grounds. `inset` is the inside of inputs and examples |
| surface | default, raised, hover, selected, overlay | Panels, menus, scrims |
| text | primary, secondary, muted, disabled, inverse, accent, on-signal, on-danger | Reading tiers and special cases |
| border | subtle, default, strong, control, ink | Hairlines, 3:1 control edges, and the ink rule that heads a list |
| signal | solid, tint, line | Coral, the blush behind a decision, coral lines on either theme |
| action | signal, primary, secondary, ghost, danger, with hovers | Controls |
| focus | ring | Ink on light, paper on dark |
| status.{success, warning, danger, info, running} | fg, bg, border, solid | Badges, alerts, indicators |

## Themes

`data-theme="light"` and `"dark"` can be set on `<html>` or on any section. Without it, the visitor's system setting decides.

| Role | Light | Dark |
|---|---|---|
| canvas | neutral 50 | neutral 900 |
| surface.default | white | neutral 850 |
| text.primary | neutral 950 | neutral 50 |
| border.ink | neutral 950 | neutral 50 |
| action.primary | ink fill, paper label | paper fill, ink label |
| action.signal | coral fill, ink label | the same |

## Status

| Status | Colour | Shape | Use |
|---|---|---|---|
| running | ink | block with a pulse | Software is working |
| warning, waiting | coral | block | A person is needed |
| success | green | block or check | Finished, connected |
| danger, failed | red | **cross**; badges are filled | Failed, destructive |
| info | grey | block | Neutral notices |

Coral and red are close in hue, so shape and wording separate them.

## Contrast

92 pairs are measured on every token build and a failure stops the build.

| Theme | Pair | Ratio | Needs |
|---|---|---|---|
| light | text.primary on canvas | 17.13 | 4.5 |
| dark | text.primary on canvas | 15.20 | 4.5 |
| light | text.muted on canvas | 6.14 | 4.5 |
| dark | text.muted on canvas | 6.19 | 4.5 |
| light | text.accent on canvas | 6.72 | 4.5 |
| light | border.control on canvas | 4.02 | 3 |
| light | signal.solid on canvas, as a line or shape | 3.23 | 3 |
| dark | signal.solid on canvas, as a line or shape | 4.71 | 3 |

Coral passes for lines and shapes, **not for text**. Coral text uses `text.accent`.

## Charts

Bars are neutral and the current period is ink. Coral marks only a value that waits for a person. Each chart needs a table with the same data.
