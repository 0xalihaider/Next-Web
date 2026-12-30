# Motion guidelines

Short form of `Design System/docs/design-system/MOTION-AND-INTERACTION.md`, with the rules for the website's drawings.

1. **Say it in one sentence.** If you cannot say what a movement tells the visitor, leave it out. Still is the default.
2. **One thing at a time.** Within a section, one panel or drawing moves while the rest stand complete.
3. **Lines draw, states change.** No bouncing, spinning, pulsing, glow or parallax on text.
4. **Text never waits.** Copy is visible before, during and without motion, and without JavaScript.
5. **It ends.** A movement plays once. The technical grid is the only story that repeats. It rests between runs, stops off screen and has a pause button (WCAG 2.2.2).
6. **Coral arrives last.** It marks a person's decision, so it is drawn when the line reaches them.

## Values

Use the tokens: `fast` 120 ms, `base` 180 ms, `slow` 260 ms, `slower` 420 ms, `draw` 900 ms. `--wt-easing-out` for arriving and responding, linear for work travelling along a line. Animate `transform`, `opacity` and, on small line drawings, `stroke-dashoffset`.

## Building blocks

| Need | Use |
|---|---|
| A list of stages whose line draws when it comes into view | `DrawnList` |
| A drawing that explains one service | `ServiceDrawing` |
| A panel in the technical grid | an entry in `PANELS`, with its `turn` |
| A new object in the grid's style | `Solid`, `Mark` and `Move` in `src/components/grid/iso.tsx` |

## The grid's drawings

- One object a panel, with space round it. If it needs explaining, take something out.
- True isometric, light from the upper left, the shared material. Never mix in a photograph, screenshot or another illustration style.
- One lit part. Coral only for a person's decision.
- Words in a drawing are plain names, never under 13 px on screen at any width. They light up with their part.
- One order in every panel: a line draws, then the part it reaches lights up. Nothing overlaps a line or a word.

## Checks before release

Reduced motion stands complete. Nothing moves off screen. Pause stops everything. Replay works with the keyboard. `npm run qa` passes.
