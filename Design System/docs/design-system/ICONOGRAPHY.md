# Iconography

**Family:** Forma Light Sharp from [Icons8](https://icons8.com), and nothing else. Thin outline, square corners. The chosen icons and their ids are in `icons8.json` at the root of the website; `npm run icons` builds them into `src/icons/`.

| Property | Value |
|---|---|
| Sizes | 16 (dense, inline with 14px text), 20 (default with 16px text, buttons md), 24 (headers, empty states), 32 (service cards only) |
| Stroke | 1.5px at 24, part of the drawing |
| Colour | `currentColor` only; inherits text tier |
| Alignment | Vertically centred to the cap height; gap to label `--wt-space-2` |
| Motion | None. An icon may slide or turn with its control; it never plays by itself |

**Format:** PNG masks on two sheets, served by us. The Icons8 plan in use gives no SVG. A sheet is downloaded only where one of its icons is shown, nothing is requested from Icons8, and a picture cannot carry a script. To move to SVG later, change `scripts/icons.mjs` and `src/icons/icon.tsx`; no component changes.

**Exceptions:** `Play` and `Pause` come from Forma Light, the same family with rounder corners, because the sharp set has no plain pair. The diagonal, up and down arrows are the right arrow turned.

**Licence:** Icons8, not open source. Keep the plan that covers commercial use, or show the attribution Icons8 asks for.

On the website, icons are for controls and states, and for two jobs of their own: one symbol for each service (`ServiceIcon`), and one beside each title in the technical grid. Do not add them to other headings or lists.

## Rules

- Icons **support** labels. Icon-only controls must be `IconButton`, which requires a `label` (becomes `aria-label` and tooltip).
- Decorative icons get `aria-hidden="true"` (components do this).
- One icon per concept across the product (e.g. `Bot` = agent, `Workflow` = workflow, `Webhook` = integration, `ShieldCheck` = approval, `Play` = run). Keep the mapping in this doc when adding.
- No tile, circle or tint behind an icon in marketing sections.
- No emoji as icons. No filled/duotone mixing with outline icons.
- Status icons are always paired with text (see [Accessibility](ACCESSIBILITY.md)).
- Third-party brand marks (integrations) use the vendor's official mark at its required clear space, inside `IntegrationCard`'s tile, never recoloured.

| Concept | Icon |
|---|---|
| Agent | `Bot` |
| Automation | `Automation` |
| Web application | `AppWindow` |
| Custom software | `Code` |
| Software as a service | `Globe` |
| Consulting | `Compass` |
| Workflow, business process | `Workflow` |
| Trigger, integration | `Webhook` |
| Outbound action (e.g. email) | `Mail` |
| Tool call | `Wrench` |
| Condition | `GitBranch` |
| Approval | `ShieldCheck` |
| Run / execute | `Play` |
| Logs, documents | `FileText` |
| Settings | `Settings` |
| Search / command | `Search` + `⌘K` |
