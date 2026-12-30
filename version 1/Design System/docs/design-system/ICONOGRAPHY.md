# Iconography

**Library:** [Lucide](https://lucide.dev) via `lucide-react` (ISC licence), tree-shaken per icon.

| Property | Value |
|---|---|
| Sizes | 16 (dense, inline with 14px text), 20 (default with 16px text, buttons md), 24 (headers, empty states) |
| Stroke | Lucide default 2px (2.5 only for the small check glyph inside Checkbox) |
| Colour | `currentColor` only; inherits text tier |
| Alignment | Vertically centred to the cap height; gap to label `--wt-space-2` |

On the website, services are shown by their line drawings, not by icons. Icons are for controls and states.

## Rules

- Icons **support** labels. Icon-only controls must be `IconButton`, which requires a `label` (becomes `aria-label` and tooltip).
- Decorative icons get `aria-hidden="true"` (components do this).
- One icon per concept across the product (e.g. `Bot` = agent, `Workflow` = workflow, `Plug` = integration, `ShieldCheck` = approval, `Play` = run). Keep the mapping in this doc when adding.
- No tile, circle or tint behind an icon in marketing sections.
- No emoji as icons. No filled/duotone mixing with outline icons.
- Status icons are always paired with text (see [Accessibility](ACCESSIBILITY.md)).
- Third-party brand marks (integrations) use the vendor's official mark at its required clear space, inside `IntegrationCard`'s tile, never recoloured.

| Concept | Icon |
|---|---|
| Agent | `Bot` |
| Workflow | `Workflow` |
| Trigger | `Webhook` |
| Outbound action (e.g. email) | `Mail` |
| Tool call | `Wrench` |
| Condition | `GitBranch` |
| Approval | `ShieldCheck` |
| Integration | `Plug` |
| Run / execute | `Play` |
| Logs | `ScrollText` |
| Settings | `Settings` |
| Search / command | `Search` + `⌘K` |
