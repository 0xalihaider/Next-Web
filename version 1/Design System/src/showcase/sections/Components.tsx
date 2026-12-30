import { useState } from 'react';
import { Archive, ArrowRight, Copy, Download, FileText, Inbox, MoreHorizontal, Pencil, Plus, Settings, Trash2, Workflow, Bot, Play, Search as SearchIcon, ServerCrash } from 'lucide-react';
import { DsSection, Specimen, Sub } from '../Specimen';
import {
  Accordion, Alert, Avatar, AvatarGroup, Badge, Breadcrumbs, Button, ButtonGroup, Card, Checkbox, ChoiceGroup, CodeBlock, CommandMenu, ContextMenu,
  Dialog, DialogClose, Drawer, DropdownMenu, EmptyState, ErrorState, ExternalLink, FeatureCard, Field, IconButton, Input, Link, LogoCloud, Pagination,
  Popover, PricingCard, Progress, Radio, SearchInput, Select, Sidebar, Skeleton, Spinner, StatusIndicator, Switch, Tabs, Testimonial, Textarea, Tooltip, useToast, CopyButton,
} from '../../components';

export function ActionsSection() {
  return (
    <DsSection id="actions" title="Buttons and links" intro="One signal button per view. Everything else is primary (ink), secondary, or ghost. Labels are a verb and an object.">
      <Sub title="Variants">
        <Specimen code="<Button variant=…>">
          <Button variant="signal">Book a scoping call</Button>
          <Button variant="primary">Deploy agent</Button>
          <Button variant="secondary">View runs</Button>
          <Button variant="ghost">Cancel</Button>
          <Button variant="danger" leadingIcon={<Trash2 aria-hidden />}>Delete workflow</Button>
        </Specimen>
      </Sub>
      <Sub title="Sizes and states" intro="36, 44 and 56px. Loading keeps the width and blocks repeat clicks. Disabled buttons explain why nearby, never only in a tooltip.">
        <Specimen>
          <Button size="sm">Small</Button>
          <Button>Medium</Button>
          <Button size="lg">Large</Button>
          <Button variant="primary" loading>Deploying</Button>
          <Button disabled>Disabled</Button>
          <Button variant="secondary" trailingIcon={<ArrowRight aria-hidden />}>Continue</Button>
        </Specimen>
      </Sub>
      <Sub title="Icon buttons, groups, copy">
        <Specimen>
          <Tooltip content="Edit" shortcut="E"><IconButton label="Edit" icon={<Pencil aria-hidden />} /></Tooltip>
          <IconButton label="Settings" icon={<Settings aria-hidden />} variant="secondary" />
          <IconButton label="Download logs" icon={<Download aria-hidden />} variant="secondary" size="sm" />
          <ButtonGroup attached aria-label="View">
            <Button size="sm">Day</Button><Button size="sm">Week</Button><Button size="sm">Month</Button>
          </ButtonGroup>
          <CopyButton value="wt_live_7Hq2…" subject="token" variant="secondary" />
        </Specimen>
      </Sub>
      <Sub title="Links">
        <Specimen stack>
          <p>Read the <Link href="#accessibility">accessibility checklist</Link> before you ship a component, or see <ExternalLink href="https://www.w3.org/TR/WCAG22/">WCAG 2.2</ExternalLink>.</p>
          <p><Link tone="neutral" href="#color">Neutral link</Link> · <Link tone="quiet" href="#color">Quiet link</Link></p>
        </Specimen>
      </Sub>
    </DsSection>
  );
}

export function FormsSection() {
  const [email, setEmail] = useState('ops@');
  const [touched, setTouched] = useState(true);
  const [notify, setNotify] = useState(true);
  const [q, setQ] = useState('');
  const invalid = touched && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  return (
    <DsSection id="forms" title="Forms" intro="Every control has a visible label. Help text sits under the label; errors sit under the control, say what is wrong and how to fix it, and are linked to the control for screen readers.">
      <div className="ds-two">
        <Specimen stack>
          <Field label="Work email" description="We send the scoping summary here." error={invalid ? 'Enter an email address like name@company.com.' : undefined} required>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => setTouched(true)} autoComplete="email" />
          </Field>
          <Field label="Company size">
            <Select defaultValue="11-50"><option value="1-10">1–10 people</option><option value="11-50">11–50 people</option><option value="51-250">51–250 people</option><option value="250+">More than 250</option></Select>
          </Field>
          <Field label="What process should we look at?" optional>
            <Textarea rows={3} placeholder="For example: we re-key 300 supplier invoices a week from email into our ERP." />
          </Field>
        </Specimen>
        <Specimen stack>
          <ChoiceGroup legend="Engagement type">
            <Radio name="eng" label="Discovery sprint" description="Two weeks. Process map, automation plan, fixed price." defaultChecked />
            <Radio name="eng" label="Build" description="We design, build and deploy one agent or workflow." />
            <Radio name="eng" label="Operate" description="We run and improve what we built, with an SLA." disabled />
          </ChoiceGroup>
          <ChoiceGroup legend="Systems involved">
            <Checkbox label="Email inbox" defaultChecked />
            <Checkbox label="ERP or accounting system" />
            <Checkbox label="CRM" indeterminate />
          </ChoiceGroup>
          <Switch checked={notify} onCheckedChange={setNotify} label="Email me when a run fails" />
          <SearchInput label="Search runs" placeholder="Search runs" value={q} onChange={(e) => setQ(e.target.value)} onClear={() => setQ('')} shortcut="/" />
        </Specimen>
      </div>
    </DsSection>
  );
}

export function NavigationSection() {
  const [page, setPage] = useState(3);
  return (
    <DsSection id="navigation" title="Navigation" intro="The header at the top of this page is the live Header component: primary navigation with disclosure panels, and a full-screen menu below 64rem. These are the in-page and product patterns.">
      <div className="ds-two">
        <Specimen stack note="Sidebar: aria-current and the ink marker">
          <Sidebar label="Workspace" groups={[{ heading: 'Workspace', links: [
            { label: 'Inbox', href: '#navigation', icon: <Inbox aria-hidden />, count: 12 },
            { label: 'Agents', href: '#navigation', icon: <Bot aria-hidden />, current: true },
            { label: 'Workflows', href: '#navigation', icon: <Workflow aria-hidden />, count: 8 },
            { label: 'Settings', href: '#navigation', icon: <Settings aria-hidden /> },
          ] }]} />
        </Specimen>
        <Specimen stack>
          <Breadcrumbs items={[{ label: 'Workflows', href: '#navigation' }, { label: 'Invoice intake', href: '#navigation' }, { label: 'Run 20481' }]} />
          <Tabs label="Run details" items={[
            { value: 'overview', label: 'Overview', content: <p className="wt-type-body-sm wt-text-secondary">Summary of inputs, outputs and approvals for this run.</p> },
            { value: 'logs', label: 'Logs', content: <p className="wt-type-body-sm wt-text-secondary">Every log line, filterable by level.</p> },
            { value: 'config', label: 'Configuration', content: <p className="wt-type-body-sm wt-text-secondary">Prompt, model and tool versions used.</p> },
          ]} />
          <Tabs variant="segmented" label="Range" items={[{ value: '24h', label: '24h', content: null }, { value: '7d', label: '7 days', content: null }, { value: '30d', label: '30 days', content: null }]} />
          <Pagination page={page} pageCount={16} onPageChange={setPage} summary={`Showing ${(page - 1) * 20 + 1}–${page * 20} of 312 runs`} />
        </Specimen>
      </div>
    </DsSection>
  );
}

export function FeedbackSection() {
  const toast = useToast();
  return (
    <DsSection id="feedback" title="Feedback and status" intro="Status is always text plus colour. Inline alerts persist with the content they describe; toasts confirm an action and disappear.">
      <Sub title="Badges and status">
        <Specimen>
          <Badge>v2.3.0</Badge><Badge tone="success">Healthy</Badge><Badge tone="warning">Needs review</Badge><Badge tone="danger">Failed</Badge><Badge tone="info">Beta</Badge><Badge tone="running" shape="pill">Running</Badge>
          <StatusIndicator status="online" label="Connected" /><StatusIndicator status="running" label="Running" /><StatusIndicator status="warning" label="Waiting" /><StatusIndicator status="failed" label="Failed" /><StatusIndicator status="idle" label="Idle" />
        </Specimen>
      </Sub>
      <Sub title="Alerts">
        <div className="ds-two">
          <Alert tone="info" title="This workflow runs in test mode">Emails are sent to your own address until you switch to live.</Alert>
          <Alert tone="success" title="Connected to HubSpot">Contacts sync every 15 minutes.</Alert>
          <Alert tone="warning" title="Approval waiting for 2 hours" actions={<Button size="sm">Review step</Button>}>The run is paused until someone approves the refund.</Alert>
          <Alert tone="danger" role="alert" title="The ERP rejected 3 invoices">Supplier IDs were missing. Fix the mapping, then retry the failed items.</Alert>
        </div>
      </Sub>
      <Sub title="Toast, progress, loading">
        <Specimen stack>
          <span style={{ display: 'flex', gap: 'var(--wt-space-2)', flexWrap: 'wrap' }}>
            <Button onClick={() => toast({ title: 'Workflow published', description: 'Version 14 is live.', tone: 'success' })}>Publish workflow</Button>
            <Button variant="ghost" onClick={() => toast({ title: 'Could not reach Slack', description: 'Check the connection and try again.', tone: 'danger' })}>Trigger an error toast</Button>
          </span>
          <div style={{ display: 'grid', gap: 'var(--wt-space-4)', width: '100%', maxWidth: 480 }}>
            <Progress label="Importing 1,240 invoices" value={64} />
            <Progress label="Agent is working" />
          </div>
          <span style={{ display: 'flex', gap: 'var(--wt-space-4)', alignItems: 'center' }}><Spinner size="sm" /><Spinner /><Spinner size="lg" /></span>
          <div aria-busy="true" style={{ display: 'grid', gap: 'var(--wt-space-2)', width: '100%', maxWidth: 360 }}>
            <span className="wt-sr-only">Loading agent</span>
            <span style={{ display: 'flex', gap: 'var(--wt-space-3)', alignItems: 'center' }}><Skeleton shape="circle" width={40} height={40} /><span style={{ flex: 1 }}><Skeleton shape="text" width="60%" /><Skeleton shape="text" width="40%" /></span></span>
            <Skeleton height={64} />
          </div>
        </Specimen>
      </Sub>
      <Sub title="Empty and error states" intro="Say what is missing and offer the next step. Errors say what failed and how to recover, without apologising.">
        <div className="ds-two">
          <EmptyState icon={<Workflow />} title="No workflows yet" actions={<Button variant="primary" leadingIcon={<Plus aria-hidden />}>Create workflow</Button>}>Start from a template, or describe the process and an agent drafts the first version.</EmptyState>
          <ErrorState icon={<ServerCrash />} title="Runs could not load" actions={<Button>Retry</Button>}>The workspace API did not respond within 10 seconds. Your workflows are still running.</ErrorState>
        </div>
      </Sub>
    </DsSection>
  );
}

export function OverlaysSection() {
  const [cmd, setCmd] = useState(false);
  return (
    <DsSection id="overlays" title="Overlays" intro="Dialogs and drawers trap focus and return it on close. Popovers and menus are anchored to their trigger and scale from it. Every overlay closes with Escape.">
      <Specimen>
        <Dialog trigger={<Button>Open dialog</Button>} title="Pause this agent?" description="Scheduled runs stop until you resume. Runs in progress finish first."
          footer={<><DialogClose asChild><Button variant="ghost">Keep running</Button></DialogClose><DialogClose asChild><Button variant="primary">Pause agent</Button></DialogClose></>} />
        <Drawer trigger={<Button>Open drawer</Button>} title="Run 20481" description="Invoice intake · started 09:41"
          footer={<Button variant="primary">Retry failed items</Button>}>
          <p className="wt-type-body-sm wt-text-secondary">Drawers keep the page in view: use them for details and settings that belong to a row.</p>
          <Field label="Note"><Textarea rows={3} /></Field>
        </Drawer>
        <Popover label="Schedule" trigger={<Button>Open popover</Button>}>
          <div style={{ display: 'grid', gap: 'var(--wt-space-3)' }}>
            <Field label="Run every"><Select defaultValue="15"><option value="5">5 minutes</option><option value="15">15 minutes</option><option value="60">Hour</option></Select></Field>
            <Button size="sm" variant="primary">Save schedule</Button>
          </div>
        </Popover>
        <DropdownMenu trigger={<IconButton label="Workflow actions" icon={<MoreHorizontal aria-hidden />} variant="secondary" />} items={[
          { heading: 'Workflow' },
          { label: 'Edit', icon: <Pencil aria-hidden />, shortcut: 'E' },
          { label: 'Duplicate', icon: <Copy aria-hidden />, shortcut: '⌘D' },
          { label: 'Archive', icon: <Archive aria-hidden /> },
          { separator: true },
          { label: 'Delete', icon: <Trash2 aria-hidden />, tone: 'danger' },
        ]} />
        <Button onClick={() => setCmd(true)} trailingIcon={<kbd aria-hidden="true">⌘K</kbd>}>Command menu</Button>
        <CommandMenu open={cmd} onOpenChange={setCmd} groups={[
          { heading: 'Agents', items: [
            { id: 'a1', label: 'Invoice intake agent', icon: <Bot aria-hidden />, onRun: () => {} },
            { id: 'a2', label: 'Lead qualification agent', icon: <Bot aria-hidden />, onRun: () => {} },
          ] },
          { heading: 'Actions', items: [
            { id: 'c1', label: 'Create workflow', icon: <Plus aria-hidden />, shortcut: 'C', onRun: () => {} },
            { id: 'c2', label: 'Run selected workflow', icon: <Play aria-hidden />, onRun: () => {} },
            { id: 'c3', label: 'Search documentation', icon: <SearchIcon aria-hidden />, onRun: () => {} },
          ] },
        ]} />
      </Specimen>
      <ContextMenu items={[{ label: 'Open run', icon: <FileText aria-hidden /> }, { label: 'Copy run ID', icon: <Copy aria-hidden /> }, { separator: true }, { label: 'Cancel run', tone: 'danger', icon: <Trash2 aria-hidden /> }]}>
        <div className="wt-context-target">Right-click or long-press here for the context menu</div>
      </ContextMenu>
    </DsSection>
  );
}

export function ContentSection() {
  return (
    <DsSection id="content" title="Content and presentation" intro="Cards hold one idea each. Feature grids are unboxed. Proof (quotes, logos, numbers) is used only when it is real.">
      <Sub title="Cards">
        <div className="ds-two">
          <Card title="Invoice intake" href="#content" footer={<><Badge tone="success">Live</Badge><span className="ds-note">Updated 2 days ago</span></>}>Reads supplier invoices from a shared inbox, matches them to purchase orders, and posts them to the ERP.</Card>
          <Card title="Case study format" variant="featured" cut footer={<Button size="sm" variant="secondary">Read the case study</Button>}>Featured cards take a stronger edge and, on brand surfaces only, the 60 degree cut.</Card>
        </div>
      </Sub>
      <Sub title="Feature grid">
        <Specimen stack>
          <div className="wt-grid" data-columns="3">
            <FeatureCard icon={<Bot />} title="Custom AI agents" points={['Scoped tools and permissions', 'Human approval for risky steps']}>Agents that read, decide and act inside your systems, with every step logged.</FeatureCard>
            <FeatureCard icon={<Workflow />} title="Workflow automation" points={['Retries and alerts built in', 'Versioned and testable']}>Replace copy-paste between tools with workflows that run on schedule or on events.</FeatureCard>
            <FeatureCard icon={<FileText />} title="Custom software" points={['React and TypeScript', 'Documented handover']}>Web applications and internal tools, built to be maintained by your team.</FeatureCard>
          </div>
        </Specimen>
      </Sub>
      <Sub title="Testimonial and pricing" intro="The testimonial below is a layout example with an obviously illustrative attribution; production pages use verified quotes only. Pricing shows engagement shapes, not invented prices.">
        <div className="ds-two">
          <Testimonial quote="Layout example. A real quote goes here, in the client’s own words, describing the outcome they saw." name="Client name" role="Role, company (with written permission)" />
          <PricingCard featured name="Discovery sprint" price="Fixed fee" unit="· 2 weeks" description="Map one process end to end and leave with a costed automation plan." features={['Process map and time study', 'Automation opportunities ranked by effort', 'Architecture and integration plan']} cta={<Button variant="signal" fullWidth>Book a scoping call</Button>} />
        </div>
      </Sub>
      <Sub title="Logo cloud, accordion, avatars, code">
        <LogoCloud label="Integrates with the tools you already use" items={['Gmail', 'Slack', 'HubSpot', 'Salesforce', 'PostgreSQL', 'Stripe'].map((n) => ({ name: n }))} />
        <Accordion items={[
          { value: 'own', question: 'Who owns the code and the agents?', answer: 'You do. Everything we build is delivered to your repositories and cloud accounts, with documentation.' },
          { value: 'data', question: 'Where does our data go?', answer: 'Only to the systems and model providers named in the architecture plan you approve. Nothing is used for training.' },
          { value: 'run', question: 'What happens when an agent is unsure?', answer: 'It stops and asks. Approval steps are part of every workflow that changes money, customers or records.' },
        ]} />
        <Specimen>
          <Avatar name="Amina Yusuf" /><Avatar name="Intake agent" kind="agent" /><Avatar name="Omar Khan" size="lg" />
          <AvatarGroup people={[{ name: 'Amina Yusuf' }, { name: 'Omar Khan' }, { name: 'Lena Ortiz' }, { name: 'Sam Lee' }, { name: 'Ravi Nair' }, { name: 'Ana Silva' }]} />
        </Specimen>
        <CodeBlock title="agents/invoice-intake.ts" code={`const run = await agent.run({\n  input: email,\n  tools: [erp.lookupPurchaseOrder, erp.postInvoice],\n  approval: { when: (step) => step.amount > 5000 },\n});`} />
      </Sub>
    </DsSection>
  );
}
