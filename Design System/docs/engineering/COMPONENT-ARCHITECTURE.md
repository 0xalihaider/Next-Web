# Component architecture

## Folder structure

```
src/components/
  <group>/
    Component.tsx     # one or a few closely related components
    <group>.css       # styles for the whole group, inside @layer components
    index.ts          # barrel
  index.ts            # root barrel (re-exports every group)
src/lib/cx.ts         # className joiner
```

## Conventions

- **Function components**, named exports, `forwardRef` for anything wrapping a focusable native element (Button, IconButton, Input, Textarea, Select, Checkbox, Radio, SearchInput, Link).
- **Props extend native props** where the component is a styled native element (`ButtonHTMLAttributes`, `InputHTMLAttributes`), so `aria-*`, `data-*`, events pass through.
- **Variants as string unions** mapped to `data-variant`, `data-size`, `data-tone`, `data-state` attributes. CSS selects on those; no class concatenation logic.
- **Required accessibility props are required in the type**: `IconButton.label`, `Tabs.label`, `Popover.label`, `DataTable.caption`, `ChartContainer.table`, `VideoFrame.captions`, `Dialog.title`.
- **Headings are configurable** via `headingLevel` on components that render one.
- **Composition over configuration**: slots (`leading`, `trailing`, `actions`, `footer`, `media`) instead of booleans for every option.
- **Controlled and uncontrolled** where Radix supports it (Tabs, Dialog, Drawer).
- **Context only where wiring is implicit** (Field → control via `useFieldProps`; Toast provider; Tooltip provider).
- **No layout side effects**: components never set outer margins; parents space them with Stack/Inline/Grid.

## Example

```tsx
<Field label="Approval limit" description="Payments above this need a person." error={err}>
  <Input type="number" leading="$" inputMode="decimal" />
</Field>
<Button variant="signal" leadingIcon={<Play aria-hidden />}>Run workflow</Button>
```

## Adding a component (checklist)

1. Look for an existing component or composition first.
2. Use a native element or a Radix primitive for behaviour.
3. Types: required a11y props required; variants as unions; JSDoc on every prop.
4. CSS in the group's file, semantic tokens only, `--_` for internal variables, all states.
5. Export from group and root barrels.
6. Test (interaction + axe) and add to the showcase.
7. Document in COMPONENT-GUIDELINES.
