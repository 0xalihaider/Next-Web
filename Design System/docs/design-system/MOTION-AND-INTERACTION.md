# Motion and interaction

Two things move: a line draws itself, and a state changes. Both are quick, ease out, and stop under `prefers-reduced-motion`.

## Tokens

| Token | Value | Use |
|---|---|---|
| `--wt-duration-fast` | 120ms | Hover/press colour, focus ring, switch thumb |
| `--wt-duration-base` | 180ms | Menus, popovers, tooltips, accordions |
| `--wt-duration-slow` | 260ms | Dialogs, drawers, toasts |
| `--wt-duration-slower` | 420ms | A short line drawing itself |
| `--wt-duration-draw` | 900ms | A drawing, once |
| `--wt-duration-loop` | 1600ms | Running indicators only |
| `--wt-easing-out` | cubic-bezier(0.23, 1, 0.32, 1) | Entering, responding |
| `--wt-easing-in-out` | cubic-bezier(0.77, 0, 0.175, 1) | Moving between positions |
| `--wt-easing-in` | cubic-bezier(0.55, 0, 1, 0.45) | Exiting (shorter than enter) |

## Patterns

| Interaction | Motion |
|---|---|
| Main button hover | The slanted edge straightens (260ms) and coral turns to ink (180ms); no scale |
| Secondary button hover | Fills with ink, 180ms |
| Button press | `scale(0.98)`, 120ms |
| Menu / popover / tooltip open | Opacity + scale 0.96→1, 120ms out-ease (`wt-pop-in`) |
| Dialog | Scrim fade 180ms; panel opacity + scale 0.97→1, 260ms. Below 48rem it becomes a bottom sheet sliding up |
| Drawer | Slide from its edge, 260ms in / 180ms out |
| Toast | Fade + rise 8px in (180ms); slides right on close or swipe (120ms) |
| Accordion | Height via Radix CSS variable: 260ms open, 180ms close |
| Running agent | Ink block with an expanding ring, 1.6s loop |
| Active workflow edge | Ink dash travelling along the edge |
| Running chart, service drawings | Drawn left to right once on load; the chart takes 1100ms |
| AI response streaming | Blinking caret at the end of the text |
| Spinner | Rotation; becomes a slow opacity pulse under reduced motion |
| Skeleton | Subtle shimmer; static under reduced motion |

## Rules

- Animate only `opacity` and `transform` (compositor-friendly). Never animate `width/height/top/left` except the Radix accordion height.
- Exits faster than entrances.
- No scroll-jacking, parallax, autoplaying carousels or looping decoration.
- Respect `prefers-reduced-motion: reduce`: `globals.css` cuts every animation and transition to 0.01ms with a single iteration, so loops stop; state changes stay visible through colour and text.
- Interaction feedback within 100ms (INP target 200ms at p75).
- No JS animation library is installed; CSS covers current needs. If orchestration is needed later, Motion (motion.dev) is the approved option (see [Tech stack](../engineering/TECH-STACK-DECISIONS.md)).

## States every interactive component defines

Default · Hover · Focus-visible (2px ring, 3px offset, `--wt-focus-ring`) · Active/pressed · Disabled (opacity 0.45, `cursor: not-allowed`, still focusable where it explains why) · Loading (spinner or skeleton, `aria-busy`) · Error (where applicable) · Empty (for containers).

## Marketing pages

- The chart and the drawings draw once. Text is never hidden while something draws.
- The website's own rules and its list of moving parts are in `MOTION_GUIDELINES.md` and `MOTION_ASSET_MAP.md`.
- A stage line and a service drawing play once when they are reached. The technical grid is the only story that repeats; it has a pause button and stops off screen.
- No text reveals, parallax, scroll-jacking or looping decoration.
