# WOETECH design system: overview

**Version 2.0, 22 December 2026.** Version 2 replaced the identity: palette, typefaces, shapes, buttons and imagery. Component names and props are unchanged. See [Art direction](../brand/ART-DIRECTION.md) for the reasoning and [Moving from version 1](DESIGN-GOVERNANCE.md#moving-from-version-1).

**What it is.** One source of truth (`tokens/tokens.json`), one CSS architecture, and 94 exported React components covering marketing sites, SaaS products, dashboards, documentation and AI/automation interfaces. Everything shown at `/design-system` (the showcase) is rendered by the real components, in both themes.

**Who it's for.** WOETECH engineers, designers, and AI coding agents building WOETECH surfaces.

## Layers

```
tokens/tokens.json  (W3C DTCG: primitive → semantic → component)
        │  npm run tokens  (scripts/build-tokens.mjs, contrast-checked)
        ▼
src/styles/tokens.css · themes.css · tokens.generated.ts · TOKEN-REFERENCE.md
        ▼
src/styles/  reset → tokens → base → components → utilities   (CSS @layer order)
        ▼
src/components/{layout,brand,actions,navigation,forms,feedback,overlays,content,product,ai}
        ▼
src/showcase/  (living documentation, built by Vite)
```

## Component inventory (94)

| Group | Components |
|---|---|
| Layout | Container, Stack, Inline, Grid, Divider, VisuallyHidden, Section, Surface |
| Brand | Logo |
| Actions | Button, IconButton, ButtonGroup, Link, ExternalLink, CopyButton |
| Navigation | Header, PrimaryNavigation, MobileNavigation, Sidebar, Breadcrumbs, Tabs, Pagination, Footer, ThemeToggle |
| Forms | Field, FieldDescription, ValidationMessage, Input, Textarea, Select, SearchInput, Checkbox, Radio, ChoiceGroup, Switch |
| Feedback | Spinner, Badge, StatusIndicator, Alert, Progress, Skeleton, EmptyState, ErrorState, Tooltip, TooltipProvider, Toast (provider + hook) |
| Overlays | Dialog, DialogClose, Drawer, Popover, DropdownMenu, ContextMenu, CommandMenu |
| Content | Card, FeatureCard, Testimonial, PricingCard, LogoCloud, Accordion, Avatar, AvatarGroup, CodeBlock, ImageFrame, FrameChrome, VideoFrame, ProductFrame |
| Product | DataTable, Toolbar, ToolbarSpacer, FilterChip, FilterBar, Metric, MetricRow, ChartContainer, BarChart, ActivityFeed, Panel, NotificationPanel, SettingsRow, SettingsPanel |
| AI & automation | AgentStatus, AgentCard, AIResponse, Conversation, Message, PromptEditor, ToolCall, ApprovalRequest, WorkflowCanvas, WorkflowNode, ExecutionStatus, ExecutionLog, IntegrationCard, ApiKeyInput |

(94 = every exported symbol that renders UI, including providers and sub-parts such as DialogClose or ToolbarSpacer.)

## Documentation map

- Direction: [Art direction](../brand/ART-DIRECTION.md)
- Principles: [DESIGN-PRINCIPLES](DESIGN-PRINCIPLES.md)
- Foundations: [Tokens](DESIGN-TOKENS.md) · [Colour](COLOR-SYSTEM.md) · [Type](TYPOGRAPHY-SYSTEM.md) · [Spacing](SPACING-SYSTEM.md) · [Layout & grid](LAYOUT-AND-GRID.md) · [Responsive](RESPONSIVE-SYSTEM.md) · [Elevation](ELEVATION-AND-SURFACES.md) · [Icons](ICONOGRAPHY.md) · [Motion](MOTION-AND-INTERACTION.md)
- Quality: [Accessibility](ACCESSIBILITY.md) · [Content design](CONTENT-DESIGN.md)
- Building: [Components](COMPONENT-GUIDELINES.md) · [Patterns](PATTERNS-AND-COMPOSITIONS.md) · [Governance](DESIGN-GOVERNANCE.md)
- Generated: [TOKEN-REFERENCE](TOKEN-REFERENCE.md) (never edit by hand)
