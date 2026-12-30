import { useMemo, useState } from 'react';
import { AlertTriangle, Bot, Check, Play, X } from 'lucide-react';
import { DsSection, Sub } from '../Specimen';
import {
  ActivityFeed, AgentStatus, BarChart, Button, ChartContainer, DataTable, FilterBar, FilterChip, Metric, MetricRow, NotificationPanel,
  Panel, SearchInput, SettingsPanel, SettingsRow, Switch, Select, type AgentState,
} from '../../components';

interface Run { id: string; workflow: string; state: AgentState; items: number; duration: number; started: string }
const RUNS: Run[] = [
  { id: 'RUN-20481', workflow: 'Invoice intake', state: 'running', items: 42, duration: 38, started: '09:41' },
  { id: 'RUN-20480', workflow: 'Lead qualification', state: 'succeeded', items: 118, duration: 74, started: '09:30' },
  { id: 'RUN-20479', workflow: 'Refund review', state: 'waiting', items: 3, duration: 12, started: '09:12' },
  { id: 'RUN-20478', workflow: 'Invoice intake', state: 'failed', items: 9, duration: 21, started: '08:55' },
  { id: 'RUN-20477', workflow: 'Contract summary', state: 'succeeded', items: 6, duration: 140, started: '08:20' },
  { id: 'RUN-20476', workflow: 'Lead qualification', state: 'succeeded', items: 96, duration: 61, started: '08:00' },
];
const DAYS = [['Mon', 182], ['Tue', 214], ['Wed', 198], ['Thu', 241], ['Fri', 226], ['Sat', 64], ['Sun', 58]] as const;

export function DashboardSection() {
  const [only, setOnly] = useState<AgentState | null>(null);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [alerts, setAlerts] = useState(true);
  const rows = useMemo(() => RUNS.filter((r) => (!only || r.state === only) && (!q || `${r.id} ${r.workflow}`.toLowerCase().includes(q.toLowerCase()))), [only, q]);
  return (
    <DsSection id="dashboard" title="Dashboard and product" intro="Product screens are dense and calm: one hero number per area, tabular figures, hairline structure, and colour only where something needs attention. Data on this page is example data.">
      <MetricRow label="This week">
        <Metric label="Runs this week" value="1,183" delta="+9% vs last week" trend="good" direction="up" />
        <Metric label="Success rate" value="97.4" unit="%" delta="+0.6 pts" trend="good" direction="up" />
        <Metric label="Failed runs" value="31" delta="−18% vs last week" trend="good" direction="down" />
        <Metric label="Hours saved" value="212" unit="h" delta="Estimated from step timings" />
      </MetricRow>
      <div className="ds-dash">
        <ChartContainer title="Runs per day" subtitle="All workflows · last 7 days" actions={<Select aria-label="Workflow" defaultValue="all" style={{ width: 'auto', minHeight: 32 }}><option value="all">All workflows</option><option>Invoice intake</option></Select>}
          table={<table><caption>Runs per day</caption><thead><tr><th>Day</th><th>Runs</th></tr></thead><tbody>{DAYS.map(([d, v]) => <tr key={d}><td>{d}</td><td>{v}</td></tr>)}</tbody></table>}>
          <BarChart data={DAYS.map(([label, value]) => ({ label, value }))} currentIndex={4} />
        </ChartContainer>
        <Panel title="Activity">
          <div style={{ padding: '0 var(--wt-space-4)' }}>
            <ActivityFeed label="Recent activity" items={[
              { id: '1', icon: <Play />, tone: 'running', text: <><strong>Invoice intake</strong> started on 42 emails</>, time: '09:41', datetime: '2026-12-08T09:41' },
              { id: '2', icon: <AlertTriangle />, text: <><strong>Refund review</strong> is waiting for approval</>, time: '09:12', datetime: '2026-12-08T09:12' },
              { id: '3', icon: <X />, tone: 'danger', text: <><strong>Invoice intake</strong> failed on 9 items</>, time: '08:55', datetime: '2026-12-08T08:55' },
              { id: '4', icon: <Check />, tone: 'success', text: <><strong>Amina</strong> approved a refund of $1,240</>, time: '08:31', datetime: '2026-12-08T08:31' },
            ]} />
          </div>
        </Panel>
      </div>
      <Sub title="Data table with filters">
        <FilterBar label="Filter runs" resultCount={rows.length} noun="runs">
          <div style={{ flex: '1 1 220px', maxWidth: 320 }}><SearchInput label="Search runs" placeholder="Search runs" value={q} onChange={(e) => setQ(e.target.value)} onClear={() => setQ('')} /></div>
          {(['running', 'waiting', 'failed'] as const).map((s) => <FilterChip key={s} label={s === 'waiting' ? 'Waiting' : s[0].toUpperCase() + s.slice(1)} active={only === s} onToggle={() => setOnly(only === s ? null : s)} />)}
          {sel.size > 0 && <Button size="sm" variant="secondary">Retry {sel.size} selected</Button>}
        </FilterBar>
        <DataTable caption="Recent workflow runs" hideCaption selectable selected={sel} onSelectedChange={setSel} rows={rows}
          empty={<span className="wt-text-muted">No runs match these filters.</span>}
          columns={[
            { key: 'id', header: 'Run', rowHeader: true, sortable: true, cell: (r) => <span style={{ fontFamily: 'var(--wt-font-family-mono)', fontSize: 12 }}>{r.id}</span> },
            { key: 'workflow', header: 'Workflow', sortable: true },
            { key: 'state', header: 'Status', cell: (r) => <AgentStatus state={r.state} /> },
            { key: 'items', header: 'Items', align: 'end', sortable: true },
            { key: 'duration', header: 'Duration', align: 'end', sortable: true, cell: (r) => `${r.duration}s` },
            { key: 'started', header: 'Started', align: 'end', cell: (r) => <span className="wt-table__muted">{r.started}</span> },
          ]} />
      </Sub>
      <div className="ds-two">
        <NotificationPanel actions={<Button size="sm" variant="ghost">Mark all read</Button>} notices={[
          { id: 'n1', title: 'Refund review needs your approval', meta: 'Refund review · 2 hours ago' },
          { id: 'n2', title: 'Invoice intake failed on 9 items', meta: 'Invoice intake · 3 hours ago' },
          { id: 'n3', title: 'HubSpot connection renewed', meta: 'Integrations · yesterday', read: true },
        ]} />
        <Panel title="Agent settings">
          <div style={{ padding: '0 var(--wt-space-4)' }}>
            <SettingsPanel>
              <SettingsRow label="Failure alerts" description="Email the workflow owner when a run fails twice." control={<Switch checked={alerts} onCheckedChange={setAlerts} label={<span className="wt-sr-only">Failure alerts</span>} />} />
              <SettingsRow label="Approval threshold" description="Pause for human approval above this amount." control={<Select aria-label="Approval threshold" defaultValue="5000" style={{ width: 140 }}><option value="1000">$1,000</option><option value="5000">$5,000</option><option value="10000">$10,000</option></Select>} />
              <SettingsRow label="Model" description="Used for classification and drafting." control={<span className="wt-type-meta wt-text-secondary"><Bot width={14} height={14} style={{ display: 'inline', verticalAlign: -2 }} aria-hidden /> Pinned per version</span>} />
            </SettingsPanel>
          </div>
        </Panel>
      </div>
    </DsSection>
  );
}
