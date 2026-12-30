# Layout and grid

## Containers

| Token | Value | Use |
|---|---|---|
| `--wt-size-container` | 86rem (1376px) | Default content width |
| `--wt-size-container-wide` | 100rem (1600px) | Dashboards, wide product frames |
| `--wt-size-reading` | 42rem | Articles, docs body, legal |
| `--wt-size-narrow` | 32rem | Auth, single-form pages |

`<Container size="default|wide|reading|narrow">` applies max-width and the fluid gutter. Left and right edges are always equal.

## Grid

12 columns at ≥ 64rem, 8 at 48–64rem, 4 below 48rem, with `--wt-space-6` (24px) gutters. In practice most layouts use `<Grid min="18rem">` (auto-fit, `minmax(min(18rem,100%),1fr)`), which reflows without breakpoints and never overflows at 320px. Use explicit columns (`<Grid columns={3}>`) only when the count is meaningful.

## Page patterns

| # | Page | Structure | Container | Density | Key components |
|---|---|---|---|---|---|
| 1 | **Home (marketing)** | Statement → running chart, edge to edge → the approval a visitor can settle → one section per kind of work, each with a working example → which tool fits → process → builds → closing band | default; chart full width | Spacious | Button signal, chart, examples |
| 2 | **Service page** | Statement and the service's drawing → working example → today and afterwards → parts → how it connects → steps → handover and questions → related → closing band. Ground, split and order differ per service | default; drawing bleeds | Spacious | Figure, Diagram, Accordion pattern |
| 3 | **Case study** | Title + client + scope facts → challenge → approach → system diagram → results (sourced) → next case | reading for prose, wide for visuals | Reading | ImageFrame, WorkflowCanvas, Metric |
| 4 | **About** | Statement → principles → team (real people only) → how we work → careers link | default | Spacious | Section, Avatar |
| 5 | **Contact** | Statement and form side by side, what happens next below the statement; stacks on phones | default | Comfortable | Field, Input, Textarea, Select, Button signal |
| 6 | **Pricing / engagement** | Engagement shapes (not invented prices) → compare → FAQ → CTA | default | Comfortable | PricingCard, DataTable, Accordion |
| 7 | **Blog index** | Title + filter tabs → featured post → card grid → pagination | default | Comfortable | Tabs, Card, Pagination |
| 8 | **Article** | Breadcrumbs → title + meta → body (42rem) → related | reading | Reading | Breadcrumbs, CodeBlock, ImageFrame |
| 9 | **Documentation** | Header → sidebar (256px) + content (42rem) + on-page TOC (≥ 80rem) | wide | Reading | Sidebar, Breadcrumbs, CodeBlock, Tabs |
| 10 | **SaaS app shell** | Sidebar + top bar (search ⌘K, notifications, account) + content area | full | Compact | Sidebar, CommandMenu, NotificationPanel |
| 11 | **Dashboard** | Page title + range filter → MetricRow → chart + activity (8/4) → table | wide | Compact | MetricRow, ChartContainer, ActivityFeed, DataTable |
| 12 | **AI workspace / agent run** | Agent header + status → conversation or workflow canvas (main) → inspector panel (tool calls, logs, approvals) | full | Compact | Conversation, WorkflowCanvas, ToolCall, ExecutionLog, ApprovalRequest |

Also covered by the same primitives: settings (SettingsPanel rows in a reading container), auth (narrow container, single primary action), empty/onboarding states (EmptyState with one action), 404/error (ErrorState).

## Section grounds and splits

Five grounds: paper, white, quiet, aubergine, coral. Coral is for the closing band, and for the opening of the consulting page.

| Split | Use |
|---|---|
| Heading left, lead right, content below | A wide example, diagram or table |
| Heading in a narrow column, content beside it | Lists and definitions |
| Statement full width, drawing edge to edge below | Page openings |
| Statement beside a drawing that leaves the window on the right | Service openings |

Neighbours must differ in ground or split. Three equal columns are for three equal things, which is rare.

## Rules

- One primary CTA per screen; secondary actions as `secondary`/`ghost`.
- F-pattern for product (labels left, actions right).
- Grid children must be allowed to shrink (`min-width: 0`); the showcase CSS shows the pattern.
- No horizontal page scroll at any width ≥ 320px (verified by `npm run check:visual`). Wide tables scroll inside their own container with a visible focusable region.
