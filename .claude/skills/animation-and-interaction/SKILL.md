---
name: animation-and-interaction
description: Purposeful, performant motion and interaction design for WOETECH: hover and press states, reveals, scroll effects, loading and live states, with reduced-motion support. Use when adding or reviewing any animation, transition or interactive feedback.
---

# Animation and interaction (WOETECH)

## When to activate

Hover and focus states, button feedback, reveals on scroll, live "running" indicators, loading states, page transitions, or any request for "more animation" or "smoother".

## Principles

1. **Motion explains state.** It shows that something changed, is running, or responded. It is never decoration for its own sake.
2. **Fast and quiet.** Use `--wt-duration-base` and `--wt-easing-out` from tokens (see `Design System/docs/design-system/MOTION-AND-INTERACTION.md`). Micro-interactions 120 to 200ms; reveals up to 600ms; nothing blocks reading.
3. **Only animate `transform` and `opacity`** (and `clip-path` sparingly). Never animate layout properties (`width`, `height`, `top`, `margin`).
4. **CSS first.** This site ships no animation library. CSS transitions, keyframes and scroll-driven animations (`animation-timeline: view()`) inside `@supports` cover the need with zero JavaScript. Add Framer Motion (`motion`) only for gesture or layout animations CSS cannot do, inside a small client component, and record the bundle cost.
5. **Reduced motion is mandatory.** The design system sets `prefers-reduced-motion` handling globally; any new animation must also stop or become an instant change under `@media (prefers-reduced-motion: reduce)`.
6. **Content must be visible without animation.** Reveal effects start from visible content when the feature is unsupported; never leave content at `opacity: 0` waiting for JavaScript.

## Patterns used here

- **Reveal on scroll:** `.s-reveal` (artwork only, never text) uses `animation-timeline: view()` within `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Its parent clips overflow so the scale never widens the page.
- **Row hover:** arrow nudges `translateX(var(--wt-space-1))` on `.s-index` and `.s-related` rows.
- **Photographs:** a slow scale to 1.03 or 1.045 on hover (1200ms). Service cards also raise their title and show a sentence, on hover and on keyboard focus; touch screens always show it.
- **Drift:** `Photo drift` moves the few full-width pictures against the scroll with `animation-timeline: view()`, from 1024px, off with reduced motion.
- **Video:** nothing plays until asked. `MediaVideo` puts one branded play button over the native player.
- **FAQ:** native `<details>` with a rotating plus icon.

## Workflow

1. Write what the motion communicates in one sentence. If you cannot, do not add it.
2. Implement with CSS using tokens.
3. Add the reduced-motion rule.
4. Check performance: DevTools Performance panel, no long tasks or layout shifts (CLS stays 0).
5. Check keyboard: focus states are as visible as hover states.

## Common mistakes

- Fading every section in, so the page feels slow and content flashes.
- Parallax on large images causing jank on phones.
- Infinite animations near text.
- Animations triggered by JavaScript scroll listeners.
- Hover states that change size and shift layout.

## Verification checklist

- [ ] Every animation has a stated purpose.
- [ ] Only transform/opacity animated.
- [ ] Reduced motion tested (DevTools rendering emulation or `npm run qa`).
- [ ] CLS 0 and no new JavaScript for motion.
