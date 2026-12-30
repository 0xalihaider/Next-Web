import { useState } from 'react';
import { Database, Mail, MessageSquare } from 'lucide-react';
import { DsSection, Specimen, Sub } from '../Specimen';
import {
  AgentCard, AIResponse, ApiKeyInput, ApprovalRequest, Button, CodeBlock, Conversation, ExecutionLog, ExecutionStatus, IntegrationCard, Message,
  PromptEditor, Select, Tabs, ToolCall, WorkflowCanvas, type WorkflowNodeData,
} from '../../components';

const NODES: WorkflowNodeData[] = [
  { id: 't', kind: 'trigger', title: 'New email in invoices@', detail: 'Gmail · on arrival', state: 'done', col: 0, row: 1 },
  { id: 'a', kind: 'agent', title: 'Extract invoice fields', detail: 'Supplier, PO, lines, totals', state: 'done', col: 1, row: 1 },
  { id: 'c', kind: 'condition', title: 'Matches a PO?', detail: 'Tolerance ±2%', state: 'done', col: 2, row: 1 },
  { id: 'ap', kind: 'approval', title: 'Finance approval', detail: 'Over $5,000', state: 'waiting', col: 3, row: 0 },
  { id: 'p', kind: 'tool', title: 'Post to ERP', detail: 'NetSuite · create bill', state: 'idle', col: 4, row: 0 },
  { id: 'r', kind: 'action', title: 'Ask supplier for PO', detail: 'Draft reply for review', state: 'idle', col: 3, row: 2 },
];

export function AISection() {
  const [sel, setSel] = useState('ap');
  const [prompt, setPrompt] = useState('You review supplier invoices for {{company}}.\nExtract the supplier, PO number, line items and total.\nIf the PO is missing, say so and stop.');
  const [running, setRunning] = useState(false);
  return (
    <DsSection id="ai" title="AI and automation" intro="WOETECH’s own domain. Agents are shown as accountable workers: what they are doing, with which tools, what they produced, and where a person decides. Generated content is always labelled.">
      <Sub title="Agent cards and status">
        <div className="ds-two">
          <AgentCard name="Invoice intake" role="Finance operations" state="running" description="Reads invoices from the shared inbox, matches them to purchase orders and posts approved bills to the ERP."
            tools={['Gmail', 'NetSuite', 'OCR']} stats={[{ label: 'Runs today', value: '42' }, { label: 'Success', value: '98.1%' }, { label: 'Median time', value: '38s' }]}
            actions={<><Button size="sm" variant="secondary">View runs</Button><Button size="sm" variant="ghost">Pause</Button></>} />
          <AgentCard name="Lead qualification" role="Sales" state="idle" description="Scores inbound leads against your ideal customer profile and drafts a first reply for the account owner."
            tools={['HubSpot', 'Clearbit', 'Gmail']} stats={[{ label: 'Runs today', value: '118' }, { label: 'Success', value: '99.2%' }, { label: 'Median time', value: '12s' }]}
            actions={<Button size="sm" variant="secondary">View runs</Button>} />
        </div>
      </Sub>
      <Sub title="Conversation, tool calls and responses" intro="Tool calls collapse to one line and expand to their exact input and output. The response names its sources.">
        <Specimen stack>
          <Conversation label="Conversation with the invoice agent">
            <Message role="user" author="Amina Yusuf" time="09:44" datetime="2026-12-08T09:44">Why did invoice INV-88213 from Halden Supplies fail?</Message>
            <Message role="agent" author="Invoice intake" time="09:44" datetime="2026-12-08T09:44">
              <ToolCall tool="erp.lookupPurchaseOrder" summary="PO-4471 for Halden Supplies" state="success" duration="0.8s" input={'{ "supplier": "Halden Supplies", "po": "PO-4471" }'} output={'{ "status": "closed", "closedAt": "2026-11-30" }'} />
              <AIResponse producedBy="Invoice intake agent" text="PO-4471 was closed on 30 November, so the ERP rejected the bill." sources={[{ title: 'PO-4471', href: '#ai' }, { title: 'INV-88213.pdf', href: '#ai' }]} onRetry={() => {}}>
                <p>The invoice references <strong>PO-4471</strong>, which was closed on 30 November, so the ERP rejected the bill. I can ask Halden Supplies for the current PO, or route the invoice to finance to reopen the order.</p>
              </AIResponse>
            </Message>
            <Message role="agent" author="Invoice intake" time="09:45" datetime="2026-12-08T09:45" thinking="Checking open purchase orders…">{null}</Message>
          </Conversation>
        </Specimen>
      </Sub>
      <Sub title="Human approval" intro="Every step that moves money, contacts customers or changes records can require a person. The request states exactly what will happen.">
        <ApprovalRequest agent="Invoice intake" action="post a bill of $12,480.00 to NetSuite" reason="The amount is over the $5,000 approval threshold set for this workflow."
          facts={[{ label: 'Supplier', value: 'Halden Supplies' }, { label: 'Purchase order', value: 'PO-4502 (open, matched within 0.4%)' }, { label: 'Amount', value: '$12,480.00' }, { label: 'Due', value: '7 January 2027' }]}
          onApprove={() => {}} onReject={() => {}} />
      </Sub>
      <Sub title="Workflow canvas" intro="Nodes are buttons in execution order; edges are drawn from the same data. Select a node with Tab and Enter. Below 48rem the canvas becomes a vertical sequence.">
        <WorkflowCanvas label="Invoice intake workflow" nodes={NODES} selectedId={sel} onSelect={setSel} edges={[
          { from: 't', to: 'a' }, { from: 'a', to: 'c' }, { from: 'c', to: 'ap', label: 'yes' }, { from: 'ap', to: 'p' }, { from: 'c', to: 'r', label: 'no' },
        ]} />
      </Sub>
      <Sub title="Execution status and logs">
        <Specimen stack>
          <ExecutionStatus runId="RUN-20481" state="waiting" started="09:41:02" duration="38s" trigger="New email" steps={[
            { label: 'Receive', state: 'done' }, { label: 'Extract', state: 'done' }, { label: 'Match PO', state: 'done' }, { label: 'Approval', state: 'running' }, { label: 'Post to ERP', state: 'pending' },
          ]} />
          <div style={{ width: '100%' }}>
            <ExecutionLog lines={[
              { id: '1', time: '09:41:02', level: 'info', message: 'Trigger: email from billing@halden.example with 1 attachment' },
              { id: '2', time: '09:41:04', level: 'debug', message: 'OCR pages=2 confidence=0.97' },
              { id: '3', time: '09:41:09', level: 'info', message: 'Extracted supplier="Halden Supplies" po="PO-4502" total=12480.00' },
              { id: '4', time: '09:41:11', level: 'info', message: 'PO-4502 matched, variance 0.4%' },
              { id: '5', time: '09:41:11', level: 'warn', message: 'Amount above approval threshold (5000.00). Waiting for finance.' },
              { id: '6', time: '08:55:40', level: 'error', message: 'RUN-20478: ERP rejected bill: PO-4471 is closed' },
            ]} />
          </div>
        </Specimen>
      </Sub>
      <Sub title="Prompt editor and configuration">
        <div className="ds-two">
          <PromptEditor label="System prompt" value={prompt} onChange={setPrompt} variables={['company', 'supplier_list', 'tolerance']} running={running}
            onRun={() => { setRunning(true); setTimeout(() => setRunning(false), 1200); }}
            controls={<Select aria-label="Model" defaultValue="pinned"><option value="pinned">Pinned model</option><option value="fast">Fast model</option></Select>} />
          <Tabs label="Configuration format" variant="segmented" items={[
            { value: 'json', label: 'JSON', content: <CodeBlock title="workflow.json" code={`{\n  "name": "invoice-intake",\n  "trigger": { "type": "email", "inbox": "invoices@" },\n  "approval": { "over": 5000, "role": "finance" },\n  "retries": 2\n}`} /> },
            { value: 'yaml', label: 'YAML', content: <CodeBlock title="workflow.yaml" code={`name: invoice-intake\ntrigger:\n  type: email\n  inbox: invoices@\napproval:\n  over: 5000\n  role: finance\nretries: 2`} /> },
          ]} />
        </div>
      </Sub>
      <Sub title="Integrations and keys">
        <div className="wt-grid" style={{ '--_grid-min': '240px' } as React.CSSProperties}>
          <IntegrationCard name="Gmail" description="Read and draft messages in shared inboxes." mark={<Mail />} connected detail="invoices@ connected" action={<Button size="sm" variant="ghost">Manage</Button>} />
          <IntegrationCard name="PostgreSQL" description="Query reporting tables with read-only access." mark={<Database />} connected={false} action={<Button size="sm" variant="secondary">Connect</Button>} />
          <IntegrationCard name="Slack" description="Post run summaries and approval requests." mark={<MessageSquare />} connected detail="#finance-ops" action={<Button size="sm" variant="ghost">Manage</Button>} />
        </div>
        <div style={{ maxWidth: 520 }}>
          <ApiKeyInput label="Workspace API key" description="Use this key in server code only. Rotate it if it was ever exposed." value="wt_live_7Hq2xK9pLmN4vB8rT1sY6eW3" onRegenerate={() => {}} />
        </div>
      </Sub>
    </DsSection>
  );
}
