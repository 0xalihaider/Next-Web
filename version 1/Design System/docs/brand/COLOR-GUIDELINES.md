# Colour guidelines (brand)

**Ink is software at work. Coral is a person deciding.** Every colour decision follows from that sentence.

## Palette

| Name | Token | Value | Use |
|---|---|---|---|
| Paper | `--wt-color-neutral-50` | `oklch(0.968 0.004 345)` | Default ground |
| White | `--wt-color-neutral-0` | `#FFFFFF` | Working surfaces: forms, examples, charts |
| Quiet | `--wt-color-neutral-100` | `oklch(0.945 0.006 345)` | A change of subject |
| Aubergine | `--wt-color-neutral-900` | `oklch(0.24 0.044 345)` | One or two sections a page, the footer, the dark theme |
| Ink | `--wt-color-neutral-950` | `oklch(0.185 0.038 345)` | Text, lines, the second button |
| Coral | `--wt-color-signal-500` | `oklch(0.655 0.232 20)` | Decisions |
| Blush | `--wt-color-signal-100` | `oklch(0.94 0.034 15)` | The surface a decision sits on |

The neutrals lean slightly towards the logo's pink (hue 345), so paper, ink and mark look like one family.

Logo colours, in the logo only: `#FF4810`, `#FF1F79`, `#000000`, `#F7F6EB`. A test keeps these four values unchanged.

## Where coral may appear

1. The one main action in a view: pressing it is the visitor's decision.
2. A step waiting for a person, and the buttons that settle it.
3. The hold in a drawing or chart.
4. One closing band per page, which asks the visitor to decide.
5. One opening: the consulting page, because the decision is the service. On coral, holds are drawn in white.

Anything else is ink. Current tabs, current links, chart bars, progress and "running" are ink, because software is doing them.

## Rules

1. **Dark ink on coral, never white.** White on coral fails AA for text.
2. **Coral text** is only for a waiting state, using `--wt-text-accent`, which is darkened to pass AA.
3. **Focus is never coral.** It is ink on light grounds and paper on dark ones.
4. **No gradients, tints or transparency** as decoration.
5. **Green and red are status only** and always come with a word. Red never sits alone beside coral: a failed state also has a cross, a waiting state a block.
6. **No further hues.**

## Proportion

About 85% paper, white and quiet; about 12% ink and aubergine; about 3% coral, except in the closing band.

Every pair in use is measured when the tokens are built. See [Colour system](../design-system/COLOR-SYSTEM.md).
