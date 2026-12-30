# Component guidelines

Every component lives in `src/components/<group>/`, is exported from `src/components/index.ts`, uses semantic tokens only, and is demonstrated in the showcase. Signatures below are the real TypeScript APIs (abridged). Unless stated, every interactive component has: **default, hover, focus-visible (2px outline, 3px offset), active, disabled** states, and tests or axe coverage in `tests/components.test.tsx`.

Format: **Purpose** · **API** · **Variants / sizes** · **States** · **Keyboard** · **A11y** · **Do / Don't**.

---

## Layout

**Container** — Constrains width with fluid gutters. `size: 'default'|'wide'|'reading'|'narrow'`, `as`. Do: one per section. Don't: nest containers.

**Stack / Inline** — Vertical / horizontal flow with token gaps. `gap: SpaceStep` (0–32), `align`, `justify`, `nowrap` (Inline). Do: use instead of margins. Don't: pass px.

**Grid** — `columns?: number`, `min?: string` (auto-fit), `gap`. Do: `min="18rem"` for card grids. Don't: fixed column counts for content that varies.

**Section** — Page section with optional heading/description and density. `tone: 'default'|'subtle'|'inverse'`, `density`, `container`, `title`, `headingLevel`. A11y: renders `<section>` labelled by its heading.

**Surface** — Elevated area. `elevation: 'flat'|'raised'|'overlay'`, `padding`. Don't: nest raised surfaces.

**Divider** — `orientation`, `tone`, `decorative` (decorative dividers are `aria-hidden`; set `false` for a semantic separator).

**VisuallyHidden** — Text for screen readers only (`.wt-sr-only`).

## Brand

**Logo** — Official logo only. `variant: 'horizontal'|'lockup'|'monogram'|'wordmark'`, `height` (minimums enforced: 20/48/16/14), `ground: 'auto'|'dark'|'light'`. A11y: `alt="WOETECH"`. Don't: wrap in effects, recolour with CSS filters. See [Logo guidelines](../brand/LOGO-GUIDELINES.md).

## Actions

**Button** — The action control.
- API: `variant: 'signal'|'primary'|'secondary'|'ghost'|'danger'`, `size: 'sm'|'md'|'lg'` (36/44/56px), `loading`, `leadingIcon`, `trailingIcon`, `fullWidth`; with `href` it renders `<a>`.
- States: loading shows a spinner, keeps width, sets `aria-busy`, blocks clicks; disabled uses `aria-disabled` so it stays focusable with a reason nearby.
- Keyboard: Enter/Space (native).
- Standards: see the table below.
- Do: verb + object labels; one `signal` per view. Don't: two signal buttons together; "Click here"; icon-only (use IconButton).

### Button standards

| Variant | Looks like | Use |
|---|---|---|
| `signal` | Coral, ink label, 60 degree right edge | The one decision in the view |
| `primary` | Ink, paper label, the same edge | The main action where coral is already used, or in product screens |
| `secondary` | Ink outline, square | The alternative beside a main action |
| `ghost` | Text only, tint on hover | Third-level and toolbar actions |
| `danger` | Red, square | Destructive actions, after a confirmation |

| State | Treatment |
|---|---|
| Hover | `signal` and `primary` straighten their edge, and coral turns to ink; `secondary` fills with ink |
| Pressed | Slightly smaller, 120ms |
| Focus | 2px outline, 3px offset, ink or paper |
| Loading | Spinner in place of the label, same width, `aria-busy`, clicks ignored |
| Disabled | Faded, still focusable, with the reason nearby |

The slant is drawn on a layer behind the label, so the whole rectangle can be pressed and the focus outline is never clipped. On phones the main button fills the width.

**IconButton** — Icon-only action. `icon`, **`label` (required)**, `variant`, `size`. Shows the label as a tooltip and `aria-label`.

**ButtonGroup** — Related actions. `attached` joins borders (segmented). Don't: mix signal and danger in one group.

**Link / ExternalLink** — Inline navigation. `tone: 'accent'|'neutral'`, `external` (adds icon, `rel="noopener noreferrer"`, `target="_blank"`, and "(opens in new tab)" for screen readers).

**CopyButton** — Copies `value`; announces "Copied" via a polite live region; icon swaps to a check for 1.6s.

## Navigation

**Header** — Site header: skip link, logo, Radix NavigationMenu (dropdown panels with descriptions), actions, mobile menu. `items: NavItem[]`, `actions`, `mobileActions`, `utilities`. Below 64rem: menu button opens **MobileNavigation** (full-screen dialog with focus trap). Keyboard: arrows move between top-level items, Enter opens panels, Escape closes. Current item carries `aria-current="page"` and an ink line.

**Sidebar** — Product/docs navigation. `groups: { heading?, links: { label, href, icon?, count?, current? }[] }[]`, `label`. A11y: `<nav aria-label>`, `aria-current`. Do: ≤ 7 links per group.

**Breadcrumbs** — `items: { label, href? }[]`; last item is the current page (`aria-current`). Separators hidden from AT.

**Tabs** — Radix Tabs. `items`, `variant: 'underline'|'segmented'`, **`label` (required)**, controlled or uncontrolled. Keyboard: arrows move (tested), Home/End, automatic activation. Don't: use tabs for sequential steps.

**Pagination** — `page`, `pageCount`, `onPageChange`, `summary`. Renders `<nav aria-label="Pagination">`, current page `aria-current`, prev/next disabled at the ends. Collapses with ellipses; wraps on narrow screens.

**Footer** — `columns`, `statement`, `legal`. Always on aubergine (`data-theme="dark"`), with the statement set large.

**ThemeToggle** — Switches light/dark, persists to `localStorage['wt-theme']`; button label states the target theme.

## Forms

**Field** — Wraps any control with label, description, error. `label`, `description`, `error`, `required`, `optional`, `id`. Auto-wires `id`, `aria-describedby`, `aria-invalid`, `required` into its child via `useFieldProps`. Do: always use for inputs. Don't: placeholder as label.

**FieldDescription / ValidationMessage** — Helper and error text. Error text starts with what's wrong and how to fix ("Enter a work email, like name@company.com"). Icon + text, never colour alone.

**Input** — `leading`, `trailing` slots + native props. Height 52px, inset background, 3:1 border. States: hover border ink, focus ring in ink, invalid (danger border + message), disabled, read-only.

**Textarea** — Native; vertical resize; `rows` controls min height.

**Select** — Native `<select>` (best mobile + AT support) styled with a chevron. Use a Popover/Command pattern only for searchable lists > 15 items.

**SearchInput** — `label` (visually hidden), `onClear`, `shortcut` (e.g. "⌘K" hint). A clear button appears when there is a value.

**Checkbox** — `label`, `description`, `indeterminate`. Native input under a custom box. Space toggles (tested).

**Radio / ChoiceGroup** — Radios inside a `<fieldset>` with `legend` and optional `error`. Arrows move selection (native).

**Switch** — Immediate on/off setting. `checked`, `onCheckedChange`, `label`. `role="switch"`, Space/Enter toggles (tested). Don't: use inside a form that needs a Save button (use Checkbox).

## Feedback

**Spinner** — `size`, `label` (default "Loading"). `role="status"`.

**Badge** — Static label. `tone: 'neutral'|'success'|'warning'|'danger'|'info'|'running'`, `shape: 'square'|'pill'`. `danger` is filled, so it cannot be mistaken for a coral `warning`. Avoid `pill`; it is kept for compatibility. Don't: make badges clickable (use FilterChip).

**StatusIndicator** — Shape + text for system states (`online, running, success, paused, warning, failed, error, idle, offline, info`). Running is an ink block that pulses, waiting a coral block, failed a red cross.

**Alert** — Inline message. `tone`, `title`, `actions`, `dismiss`, `role: 'status'|'alert'` (use `alert` only for errors needing immediate attention). Icon per tone.

**Progress** — `label`, `value` (omit for indeterminate), `tone`, `showValue`. Native semantics via `role="progressbar"` + `aria-valuenow`.

**Skeleton** — `shape: 'block'|'text'|'circle'`, `width`, `height`. Hidden from assistive tech; the loading container should set `aria-busy` and a text status. Match the real layout to avoid CLS.

**EmptyState / ErrorState** — `icon`, `title`, body, `actions`, `headingLevel`. Empty = invitation with one primary action. Error = what happened + how to fix + retry.

**Tooltip** — Radix. `content`, `shortcut`, `side`. Opens on hover and focus, closes on Escape. Never holds essential information or interactive content. Requires `TooltipProvider` once at the root.

**Toast** — `ToastProvider` + `useToast().toast({ title, description, tone, action })`. Polite live region, swipe/Escape to dismiss, pauses on hover/focus. Action text matches the verb ("Undo").

## Overlays

**Dialog** — Radix Dialog. `title` (required), `description`, `footer`, `size: 'sm'|'md'|'lg'` (400/560/800px), `trigger` or controlled `open`. Focus trapped and returned; Escape closes (tested); bottom sheet below 48rem. Do: destructive confirms name the object and consequence. Don't: stack dialogs.

**Drawer** — Same API with `side: 'right'|'left'`. For inspectors, filters, mobile sidebars.

**Popover** — `trigger`, content, `side`, `align`, **`label`**. For small interactive content (filters, pickers).

**DropdownMenu / ContextMenu** — `items: MenuEntry[]` (item with `label, icon, shortcut, onSelect, disabled, tone: 'default'|'danger'`; separators; headings). Arrow keys, typeahead, Escape. Danger items last, after a separator.

**CommandMenu** — cmdk palette. `open`, `onOpenChange`, `groups: { heading, items: { id, label, icon, keywords, shortcut, onRun }[] }[]`, `hotkey` (⌘K / Ctrl+K). Fuzzy search, arrow navigation, Enter runs.

## Content

**Card** — `title`, `href` (whole card clickable via a stretched link on the title, so only one tab stop), `media`, `footer`, `variant: 'default'|'featured'|'ghost'`, `density`, `cut` (60 degree corner). Don't: nest cards or put multiple links in a linked card.

**FeatureCard** — `icon`, `title`, body, `points`. For product screens. Marketing pages use ruled lists and line drawings instead.

**Testimonial** — `quote`, `name`, `role`, `avatarSrc`. **Real, attributable quotes only.** The showcase example is labelled as a layout example.

**PricingCard** — `name`, `price`, `unit`, `description`, `features`, `cta`, `featured` (a heavier ink edge). WOETECH shows engagement shapes; prices only when real.

**LogoCloud** — `label`, `items: { name, mark? }[]`. Only clients who approved use of their logo.

**Accordion** — Radix. `items: { value, question, answer }[]`, `headingLevel`, `multiple`. Triggers are buttons inside headings.

**Avatar / AvatarGroup** — `name`, `src`, `size`, `kind: 'person'|'agent'`. People are round; **agents are square tiles** and are announced as "(AI agent)", so humans and AI are never confused. Initials fallback; group shows "+N".

**CodeBlock** — `code`, `title`, `highlighted`, `copyable`. System monospace, horizontal scroll inside a focusable region.

**ImageFrame / FrameChrome / ProductFrame / VideoFrame** — Media frames with one title line (`url`); no window dots. ImageFrame needs `alt`, `width`, `height` (no CLS), `priority` for LCP images. VideoFrame requires `captions` and `label`; no autoplay with sound.

## Product

**DataTable** — `caption` (required; `hideCaption` to visually hide), `columns: { key, header, cell?, sortable?, align?, rowHeader? }[]`, `rows`, `density`, `selectable`, `selected`, `onSelectedChange`, `empty`. Sort buttons in headers with `aria-sort` (tested), row headers, selection checkboxes with a select-all that goes indeterminate, scroll container labelled by the caption. Numbers right-aligned, tabular.

**Toolbar / ToolbarSpacer** — `role="toolbar"` with `label`; groups controls above content.

**FilterChip / FilterBar** — Toggle filters (`aria-pressed`). FilterBar announces the result count ("12 runs").

**Metric / MetricRow** — `label`, `value`, `unit`, `delta`, `trend: 'good'|'bad'|'flat'`, `direction`. Trend is described in text, not just colour/arrow. **Never invented numbers** in marketing.

**ChartContainer / BarChart** — Title, subtitle, actions and a **required `table`** alternative. BarChart: single series, `currentIndex` shows one bar in ink, the rest neutral, values labelled, axes recessive, SVG `role="img"` + sr-only table.

**ActivityFeed** — Ordered timeline with `<time datetime>`; tone icon per event.

**Panel / NotificationPanel / SettingsPanel / SettingsRow** — Titled regions; notifications show unread state with text; settings rows pair label + description + control.

## AI & automation

**AgentStatus** — Vocabulary: `idle, running, waiting, paused, failed, offline, succeeded`. Use these words everywhere in product copy.

**AgentCard** — `name`, `role`, `description`, `state`, `stats`, `tools`, `actions`, `headingLevel`. Square agent avatar, status, tool list. Takes the coral hold while `state` is `waiting`.

**AIResponse** — `text`/children, `sources`, `streaming`, `onRetry`, `onFeedback`, `producedBy`. Labels origin, shows sources, copy/retry/feedback actions. Streaming caret; the region is `aria-busy` while streaming so screen readers read the finished answer once (inside a Conversation, the `role="log"` region announces it).

**Conversation / Message** — `role: 'user'|'agent'`, `author`, `time`, `datetime`, `thinking`. Wrapped in `role="log"`.

**PromptEditor** — `value`, `onChange`, `onRun`, `label`, `variables` (insert `{{name}}` chips), `controls`, `running`, `maxChars`. ⌘/Ctrl+Enter runs; a visible character count turns to an error past `maxChars` (default 8,000).

**ToolCall** — `tool`, `summary`, `state: 'running'|'success'|'failed'`, `duration`, `input`, `output`. Native `<details>` disclosure; input/output in code blocks.

**ApprovalRequest** — `agent`, `action`, `reason`, `facts`, `onApprove`, `onReject(note)`. Reject requires a note (tested). Buttons name the action. Carries the coral hold until it is settled; approve is the `signal` button.

**WorkflowCanvas / WorkflowNode** — `label`, `nodes: { id, kind, title, detail, state, col, row }[]`, `edges: { from, to, label? }[]`, `selectedId`, `onSelect`. Kinds: trigger, agent, tool, condition, approval, action. States: idle, done, running, waiting, failed, skipped. Nodes are an ordered list of buttons with full descriptions; edges are decorative SVG at 60 degrees where the gap allows (the active edge moves). Becomes a vertical list below 48rem. axe-tested.

**ExecutionStatus / ExecutionLog** — Run header (id, state, trigger, start, duration, step bars) and a filterable log (`info|warn|error|debug`) in monospace.

**IntegrationCard** — `name`, `description`, `mark`, `connected`, `detail`, `action`. Shows connection status in text.

**ApiKeyInput** — Masked by default, reveal toggle (`aria-pressed`), copy, `onRegenerate`. Wrap regenerate in a confirming Dialog in product use. Never log or pre-reveal secrets.

## Website parts

These live in the website's `src/components/`, use the same tokens, and are not in the package.

| Part | File | What it is |
|---|---|---|
| Running chart | `chart/RunningChart.tsx`, `chart/morning.ts` | One invented morning drawn twice: with a system and by hand. Words beside it are counted from the same data. Turned on phones |
| Figure | `figure/Figure.tsx`, `src/content/figures.json` | One line drawing per service and page. A test checks each slanted line is 60 degrees |
| Field | `sections/field.ts` | Sets a section's ground: `paper`, `white`, `quiet`, `ink`, `coral` |
| Examples | `demos/*`, `hero/LiveRun.tsx`, `scenes/*` | Things a visitor can operate, marked as fictional |
| Diagram | `diagrams/Diagram.tsx` | Four layouts: flow, layers, before and after, cycle. Coral only for a step a person takes |
| Compare, Anatomy, Lists, Chooser, Authority | `sections/*` | Ruled sections. Copy comes from `src/content/` |
