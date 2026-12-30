# WOETECH Design System — documentation

The WOETECH design system is the single source of brand, design and frontend decisions for every WOETECH website, dashboard, AI agent interface and internal tool. It has three layers that must always agree:

1. **Tokens** — `tokens/tokens.json` (W3C Design Tokens format). The only place a colour, size, duration or radius is defined.
2. **Implementation** — `src/styles/*` (generated token CSS plus base styles) and `src/components/*` (React + TypeScript components).
3. **Documentation** — this folder. Explains *why*, *when* and *how*; never redefines a value. Where a number appears in prose it is quoted from tokens, and [TOKEN-REFERENCE.md](design-system/TOKEN-REFERENCE.md) is regenerated from tokens on every build.

The live reference is the showcase (`npm run dev`, or the built `dist/index.html`): every swatch, specimen and component on it is the real implementation.

## Start here

| You are… | Read first |
|---|---|
| New to WOETECH | [Art direction](brand/ART-DIRECTION.md) → [Brand strategy](brand/BRAND-STRATEGY.md) → [Brand identity](brand/BRAND-IDENTITY.md) → [Design principles](design-system/DESIGN-PRINCIPLES.md) |
| A designer | [Design system overview](design-system/DESIGN-SYSTEM-OVERVIEW.md), [Color system](design-system/COLOR-SYSTEM.md), [Typography system](design-system/TYPOGRAPHY-SYSTEM.md), [Patterns](design-system/PATTERNS-AND-COMPOSITIONS.md) |
| A frontend developer | [Frontend architecture](engineering/FRONTEND-ARCHITECTURE.md), [Component architecture](engineering/COMPONENT-ARCHITECTURE.md), [CSS architecture](engineering/CSS-ARCHITECTURE.md), [Contributing](engineering/CONTRIBUTING.md) |
| Writing copy | [Voice and tone](brand/VOICE-AND-TONE.md), [Content design](design-system/CONTENT-DESIGN.md) |
| An AI coding agent | [Contributing](engineering/CONTRIBUTING.md) §"Rules for agents", then [Component guidelines](design-system/COMPONENT-GUIDELINES.md) |
| Reviewing quality | [Accessibility](design-system/ACCESSIBILITY.md), [Performance standards](engineering/PERFORMANCE-STANDARDS.md), [Testing standards](engineering/TESTING-STANDARDS.md), [Governance](design-system/DESIGN-GOVERNANCE.md) |

## Map

```
docs/
├── README.md                         ← you are here
├── brand/
│   ├── ART-DIRECTION.md              the idea, the directions compared, what it rules out
│   ├── BRAND-STRATEGY.md             positioning, audience, personality, brand line
│   ├── BRAND-IDENTITY.md             the identity system at a glance, signatures
│   ├── LOGO-GUIDELINES.md            variants, clear space, sizes, icons, misuse
│   ├── COLOR-GUIDELINES.md           brand colour usage (the "how much" and "where")
│   ├── TYPOGRAPHY-GUIDELINES.md      Funnel Display and Funnel Sans in brand contexts
│   ├── VOICE-AND-TONE.md             how WOETECH sounds
│   └── BRAND-APPLICATIONS.md         web, product, documents, social, decks, email
├── design-system/
│   ├── DESIGN-SYSTEM-OVERVIEW.md     scope, layers, what's in the box
│   ├── DESIGN-PRINCIPLES.md          10 enforceable principles
│   ├── DESIGN-TOKENS.md              three-tier architecture and naming
│   ├── TOKEN-REFERENCE.md            GENERATED: every token + contrast report
│   ├── COLOR-SYSTEM.md               ramps, semantic roles, themes, contrast
│   ├── TYPOGRAPHY-SYSTEM.md          roles, scale, responsive rules
│   ├── SPACING-SYSTEM.md             the 4px scale and where each step is used
│   ├── LAYOUT-AND-GRID.md            containers, grid, page patterns
│   ├── RESPONSIVE-SYSTEM.md          breakpoints and per-component behaviour
│   ├── ELEVATION-AND-SURFACES.md     surfaces, borders, radius, shadow, z-index
│   ├── ICONOGRAPHY.md                Lucide usage rules
│   ├── MOTION-AND-INTERACTION.md     durations, easing, states, reduced motion
│   ├── ACCESSIBILITY.md              WCAG 2.2 AA requirements + component checklist
│   ├── COMPONENT-GUIDELINES.md       every component: purpose, API, states, a11y, do/don't
│   ├── PATTERNS-AND-COMPOSITIONS.md  marketing, product and AI compositions
│   ├── CONTENT-DESIGN.md             UI copy patterns and examples
│   └── DESIGN-GOVERNANCE.md          ownership, change process, versioning
├── engineering/
│   ├── TECH-STACK-DECISIONS.md       approved technology matrix
│   ├── FRONTEND-ARCHITECTURE.md      rendering strategy per product type
│   ├── COMPONENT-ARCHITECTURE.md     API conventions, composition, file layout
│   ├── CSS-ARCHITECTURE.md           layers, tokens, naming, theming
│   ├── PERFORMANCE-STANDARDS.md      budgets, Core Web Vitals, rules
│   ├── TESTING-STANDARDS.md          what is tested and how
│   ├── ACCESSIBILITY-STANDARDS.md    engineering-side a11y rules and tooling
│   └── CONTRIBUTING.md               workflow, definition of done, rules for agents
└── research/
    ├── COMPETITOR-DESIGN-ANALYSIS.md
    ├── COMPETITOR-ENGINEERING-AND-PERFORMANCE.md
    └── TECHNOLOGY-RECOMMENDATIONS.md
```

## Conflict rule

When two sources disagree, this order decides: **approved brand assets → design tokens → accessibility and function → design-system consistency → technical and performance constraints → skill or tool suggestions → experimentation.** If the docs and the code disagree, the code (tokens) is the truth and the doc is a bug — fix it in the same change.
