# WOETECH Design System

**Version 2.0.** Brand, design tokens, React components and documentation for every WOETECH website, SaaS product, dashboard and AI/automation interface.

- **Showcase:** `npm run dev` → http://localhost:5173 (every specimen is the real component, light and dark)
- **Direction:** [`docs/brand/ART-DIRECTION.md`](docs/brand/ART-DIRECTION.md)
- **Docs:** [`docs/README.md`](docs/README.md)
- **Tokens:** [`tokens/tokens.json`](tokens/tokens.json) → generated [`docs/design-system/TOKEN-REFERENCE.md`](docs/design-system/TOKEN-REFERENCE.md)

## Quick start

```bash
npm install
npm run dev            # build tokens, start the showcase
npm run check          # tokens → typecheck → lint → tests → production build
npm run check:visual   # after a build: 8 viewports × themes, overflow + console + axe, screenshots in reports/visual/
```

Requires Node 22+. The visual check uses an installed Chrome (`/usr/bin/google-chrome`, override with `CHROME_PATH`).

## Use it

```tsx
import '@fontsource-variable/funnel-display/wght.css';
import '@fontsource-variable/funnel-sans/wght.css';
import './styles/globals.css';
import { Button, Field, Input, Header, AgentCard } from './components';

<Field label="Work email" description="We'll send the run summary here.">
  <Input type="email" autoComplete="email" />
</Field>
<Button variant="signal">Discuss your project</Button>
```

Set `data-theme="light"` or `"dark"` on `<html>` or on any section (or leave it off to follow the OS).

## Structure

```
tokens/tokens.json          source of truth (W3C DTCG; primitive → semantic → component)
scripts/build-tokens.mjs    generates CSS, TS, docs; fails on any WCAG contrast failure
scripts/visual-check.mjs    browser checks (playwright-core)
scripts/derive-logo.py      crop/recolour-only derivation of brand assets from the official logo
public/brand/               official logo + derived variants, favicons, app icons, OG image
src/styles/                 reset, generated tokens/themes, globals, typography, utilities
src/components/             layout · brand · actions · navigation · forms · feedback · overlays · content · product · ai
src/showcase/               the /design-system showcase app
tests/                      token integrity + component behaviour and axe tests
docs/                       brand, design-system, engineering, research
```

## Rules in one breath

Tokens only · coral only where a person decides · every slant is 60 degrees · never alter the logo · status never by colour alone · keyboard and screen-reader support required · no invented metrics or testimonials · run the checks and report honestly. Full rules: [`docs/engineering/CONTRIBUTING.md`](docs/engineering/CONTRIBUTING.md).
