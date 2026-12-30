# Competitor design analysis

> Research behind version 1 of the system. The current look is explained in [Art direction](../brand/ART-DIRECTION.md); findings on usability, engineering and performance still apply.

Sites: **Vercel, Stripe, Linear, Raycast, Framer, Resend**. Purpose: learn patterns, not copy them. "Inspiration is allowed. Cloning is not."

## Method and limits

- Sources: the reference screenshots supplied with the brief, plus each company's public blogs, docs and open-source repositories (links in the engineering analysis).
- **Limitation:** direct fetching of the live sites from this build environment was blocked by the network proxy (HTTP 403), so no live DOM, CSS or performance measurement was possible. Visual observations below come from the supplied screenshots and general public familiarity with these sites; treat them as **observations at a point in time**, not specifications. Sites change frequently.

## Summary by site

| Site | Character | What it does well | What WOETECH should not borrow |
|---|---|---|---|
| **Vercel** | Monochrome, precise, developer-first; Geist typeface (open source) | Extreme restraint; product UI and code as imagery; clear grid; dark/light parity | The black/white-only palette and Geist look; WOETECH has its own colour and type |
| **Stripe** | Rich, editorial, colourful gradients; dense but calm docs | Information design, accessible colour system thinking, exemplary docs | Mesh-gradient heroes (generic once copied; also against our "signal only" rule) |
| **Linear** | Dark, calm, high-craft product UI; very tight typography | Product-as-hero, keyboard-first, subtle layered surfaces, speed as a brand value | Its specific dark-purple/indigo glow aesthetic, now widely imitated |
| **Raycast** | Dark, glossy, playful details on a tool | Command-palette metaphor, shortcut affordances, extension store patterns | Heavy 3D/glass renders and glows |
| **Framer** | Bold motion, large display type, showcase-driven | Confident type scale, motion that demonstrates the product | Motion-heavy sections that cost INP and distract in B2B contexts |
| **Resend** | Minimal dark, developer email; tight copy | Clear developer value proposition, code-first hero, open-source react-email | Near-identical dark minimalism to Vercel/Linear (saturated pattern) |

## Comparison matrix (23 dimensions)

Ratings: ● strong · ◐ moderate · ○ light. Observations, not measurements.

| # | Dimension | Vercel | Stripe | Linear | Raycast | Framer | Resend | WOETECH direction |
|---|---|---|---|---|---|---|---|---|
| 1 | Brand distinctiveness | ● | ● | ● | ◐ | ● | ◐ | Gradient signal + W-cut + warm ivory/black |
| 2 | Colour restraint | ● | ◐ | ● | ◐ | ◐ | ● | 60/30/≤10, gradient only as signal |
| 3 | Typography voice | ● Geist | ● custom sans | ● Inter-like, tight | ◐ | ● large display | ◐ | Space Grotesk 500, tight display |
| 4 | Type scale range | ◐ | ● | ◐ | ◐ | ● | ◐ | Wide: 12px → 96px display |
| 5 | Grid clarity | ● | ● | ● | ◐ | ◐ | ● | 12/8/4 cols + auto-fit |
| 6 | Whitespace / density | spacious | balanced | spacious mkt, dense app | balanced | spacious | spacious | Spacious marketing, compact product |
| 7 | Hero approach | product/code | gradient + product | product UI | app render | type + motion | code | Real workflow/approval UI in a W-cut frame |
| 8 | Product imagery | ● | ● | ● | ● | ● | ◐ | Our own components as imagery |
| 9 | Illustration | ○ | ◐ | ○ | ◐ | ◐ | ○ | None; diagrams only |
| 10 | Motion intensity | ○ | ◐ | ◐ | ◐ | ● | ○ | Low; motion explains change |
| 11 | Dark mode quality | ● | ◐ | ● | ● | ● | ● | Designed dark (black flagship) |
| 12 | Navigation pattern | mega menu | mega menu | simple | simple | mega menu | simple | Radix NavigationMenu with descriptions |
| 13 | CTA clarity | ● | ● | ● | ● | ● | ● | One signal CTA per view |
| 14 | Social proof style | logos + quotes | logos + case studies | logos | store numbers | showcase | logos | Only real, approved proof |
| 15 | Copy tone | terse, technical | precise, editorial | confident, minimal | playful | bold | technical | Direct, specific, honest |
| 16 | Docs quality | ● | ● | ◐ | ● | ◐ | ● | Docs pattern in system |
| 17 | Component consistency | ● | ● | ● | ● | ◐ | ● | Tokens + tests enforce |
| 18 | Accessibility signals (focus, contrast) | ● | ● | ◐ | ◐ | ◐ | ◐ | AA verified per build |
| 19 | Keyboard-first cues | ◐ | ○ | ● | ● | ○ | ○ | ⌘K CommandMenu, shortcut hints |
| 20 | Perceived performance | ● | ● | ● | ● | ◐ | ● | Budgets + CWV p75 |
| 21 | Trust / security cues | ● | ● | ◐ | ◐ | ◐ | ◐ | Human-in-the-loop, AI labels |
| 22 | AI presentation | ◐ (v0, AI SDK) | ◐ | ◐ | ● (AI commands) | ● (AI site builder) | ○ | Transparent agents, approvals, logs |
| 23 | Originality vs. saturation risk | ◐ (widely copied) | ◐ | ◐ (widely copied) | ◐ | ◐ | ○ (resembles others) | Avoid the "dark + glow" template entirely |

## WOETECH's direction (synthesis)

1. **Product as hero, like the best of them, but WOETECH's product is automation:** workflows, approvals, runs. Those are our hero images.
2. **Black flagship, but warm.** Pure black with warm ivory text and warm neutrals, not the cool grey-on-#0A0A0A of the dark-SaaS template.
3. **Colour as signal, not atmosphere.** Where Stripe uses gradients as atmosphere and Linear uses glows, WOETECH uses its gradient only to mark action and liveness.
4. **Trust through transparency.** AI labels, sources, approval gates and logs are the brand's proof, because WOETECH sells automation to operations teams who must trust it.
5. **One recognisable geometric signature** (W-cut) taken from the logo, applied sparingly.
