# WOETECH skills inventory

13 December 2026. All skills are project-local, in `.claude/skills/`. None was installed globally. `CLAUDE.md` lists when to load each.

| Skill | Path | Responsibility | State |
|---|---|---|---|
| `woetech-design-system` | `.claude/skills/woetech-design-system/` | Tokens, components, brand rules, where each decision lives in `Design System/`, how to extend it. Outranks general design skills. | New |
| `woetech-visual-art-direction` | `.claude/skills/woetech-visual-art-direction/` | Diagrams, product visuals, illustration, image prompts, asset review and optimisation. | Existed (tracked in git, incomplete); completed |
| `woetech-content-voice` | `.claude/skills/woetech-content-voice/` | B2B messaging and copy rules. | New |
| `woetech-website-quality` | `.claude/skills/woetech-website-quality/` | Independent audit checklist, manual device and screen reader tests. | New |
| `woetech-performance-engineering` | `.claude/skills/woetech-performance-engineering/` | Budgets, client boundary rules, measurement method and baselines. | New |

## Files

| Skill | Files besides `SKILL.md` |
|---|---|
| design-system | `references/source-map.md`, `references/reuse-and-extend.md` |
| visual-art-direction | `references/`: `brand-visual-language.md`, `asset-specifications.md`, `image-composition-guidelines.md`, `image-generation-workflows.md`, `asset-production-checklist.md`; `scripts/`: `check-palette.py`, `optimize-asset.py` |
| content-voice | `references/messaging.md` |
| website-quality | `references/checklist.md`, `references/device-and-screen-reader-tests.md` |
| performance-engineering | `references/measurement.md`; uses `scripts/weigh.mjs` and `scripts/bench.mjs` in the project |

## Changes to the existing art direction skill

It pointed to a `woetech-design-system/` folder that does not exist; those paths now say `Design System/`. Four files its `SKILL.md` linked to were missing (composition, workflows, checklist, scripts) and were written. A short "reference-derived direction" paragraph was added.

## Checks

| Check | Result |
|---|---|
| Frontmatter `name` and `description`, relative links, referenced paths | Passed (script check) |
| Skills appear in the session's skill list | Passed |
| Loaded through the Skill tool | Passed for design-system, performance-engineering and visual-art-direction. Content-voice and website-quality were read as files by the independent reviewer, not loaded through the tool. |
| `scripts/check-palette.py` run on the official logo | Passed (runs; the logo exceeds the 10% signal share, as a logo would) |
| `scripts/optimize-asset.py` | Not tested: there is no new raster asset to optimise. Pillow here writes WebP, not AVIF. |

## Image generation

No image generation tool, API key or local model was available. No image was generated. Every visual on the site is HTML, CSS and SVG.
