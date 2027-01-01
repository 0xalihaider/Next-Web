# Patterns and compositions

Patterns combine components into repeatable solutions. Each is shown in the showcase ("Patterns" and "AI" sections).

## Marketing

| Pattern | Composition | Rules |
|---|---|---|
| **Opening** | Statement at display size, one supporting line, main action and one alternative, then the running chart or the page's drawing, edge to edge | Left aligned. No badge, no label above the heading |
| **The decision** | Statement beside an example that has stopped for the visitor | Approve and reject both work and say what happened |
| **Kind of work** | Heading, two ruled links, a working example | Each neighbour changes ground or split |
| **Today and afterwards** | Rows pairing a problem with its answer | The heading of the second column fits the page: "Once it is built", or "Afterwards" for advice |
| **Steps** | An ink line with a coral stop after each stage | Only for a real sequence, no numerals |
| **Service list** | Ruled rows: drawing, name, one line, a symptom the visitor may recognise | No cards |
| **Questions** | Disclosure list beside what is handed over | Answers under 80 words |
| **Closing band** | Full coral, one question, one ink button | Once per page, last |

### Never

- Clients, numbers or quotes that are not real. Leave the section out.
- Icon, heading, two lines, three times in a row.
- An example that cannot be used, or that is not marked as fictional.

## Product

| Pattern | Composition |
|---|---|
| **App shell** | Sidebar + top bar (SearchInput with ⌘K → CommandMenu, notifications Popover, account DropdownMenu) + main |
| **List → detail** | FilterBar + DataTable (selectable, sortable) → row opens Drawer inspector |
| **Dashboard** | MetricRow (4) → ChartContainer (8 cols) + ActivityFeed (4 cols) → DataTable |
| **Settings** | SettingsPanel of SettingsRows; Switch for instant settings, Field + Save button for grouped ones |
| **Destructive confirm** | Dialog sm, title "Delete {name}?", body states consequences, footer: secondary "Cancel" + danger "Delete {object}" |
| **Empty → first value** | EmptyState with one primary action + secondary "Start from a template" |
| **Loading** | Skeletons matching final layout; Spinner only for < 1s inline waits |
| **Error** | Inline Alert for recoverable; ErrorState for full-region failure with Retry |

## AI & automation

| Pattern | Composition | Rules |
|---|---|---|
| **Agent overview** | Grid of AgentCards with AgentStatus | State words from the AgentStatus vocabulary only |
| **Agent run** | ExecutionStatus header → ToolCall list → ExecutionLog | Failed steps expanded by default |
| **Conversation** | Conversation (log) → Messages + AIResponse (sources, feedback) → PromptEditor | Agent avatar square; AI label always visible |
| **Human-in-the-loop** | ApprovalRequest inline in the run, plus a NotificationPanel entry | Reject requires a note; the run shows "Waiting" until resolved |
| **Workflow builder** | WorkflowCanvas + Drawer inspector for the selected node | Selection via `aria-pressed`; keyboard-operable list |
| **Integrations** | Grid of IntegrationCards + ApiKeyInput in a Dialog | Connection state as text |

## Composition rules

1. One primary action per view (`signal` for a decision, `primary` elsewhere).
2. Max three text tiers inside a component.
3. Cards don't contain cards; panels may contain tables.
4. Every async region has loading, empty and error states designed.
5. Page title (h1) is unique per page; headings never skip levels (components take `headingLevel`).
