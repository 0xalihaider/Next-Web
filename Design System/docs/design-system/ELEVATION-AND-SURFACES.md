# Elevation and surfaces

Pages are flat. Depth is only for things that float above the page.

| Level | Token | Light | Dark | Use |
|---|---|---|---|---|
| Canvas | `--wt-bg-canvas` | neutral 50 | neutral 900 | Page |
| Subtle | `--wt-bg-subtle` | neutral 100 | neutral 925 | Quiet sections |
| Inset | `--wt-bg-inset` | white | neutral 925 | Inputs, charts, code |
| Surface | `--wt-surface-default` | white | neutral 850 | Panels and examples, with an ink or hairline edge |
| Raised | `--wt-surface-raised` + `--wt-shadow-md` | white | neutral 800 | Menus, popovers, toasts |
| Overlay | `--wt-surface-raised` + `--wt-shadow-lg` over the scrim | white | neutral 800 | Dialogs, drawers, command menu |

## Edges

| Token | Use |
|---|---|
| `--wt-border-ink` | The rule at the head of a list, the frame of something usable, the header |
| `--wt-border-subtle`, `default` | Between items |
| `--wt-border-control` | Inputs, at least 3:1 |

A frame means "you can use this". Reading matter is not framed.

## The cut

`.wt-cut` slices the lower right corner at 60 degrees. The signal and primary buttons carry the same edge and straighten when hovered. Not used on inputs, menus or dense data.

## Radius

| Token | px | Use |
|---|---|---|
| xs, sm | 2 | Badges, buttons, inputs |
| md | 3 | Panels |
| lg | 4 | Dialogs, drawers |
| xl | 6 | Large media |
| full | round | People and switches |

## Z-index

base 0 · raised 1 · sticky 100 · header 200 · dropdown 300 · overlay 400 · modal 500 · popover 600 · toast 700 · tooltip 800. Use tokens only; never `z-index: 9999`.

## Don't

- Cards inside cards. Use a Divider or a subtle background inside a card instead.
- A shadow on anything that does not float.
- Glows, neon edges, glassmorphism blur.
