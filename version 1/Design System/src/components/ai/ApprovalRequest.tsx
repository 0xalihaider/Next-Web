'use client';

import { useState } from 'react';
import { cx } from '../../lib/cx';
import { ShieldAlert } from 'lucide-react';
import { Button } from '../actions/Button';
import { Field } from '../forms/Field';
import { Textarea } from '../forms/Input';
import { Badge } from '../feedback/Badge';
import './ai.css';

export interface ApprovalRequestProps {
  agent: string;
  action: string;
  reason: string;
  facts: Array<{ label: string; value: string }>;
  onApprove: () => void;
  onReject: (note: string) => void;
}

/**
 * Human-in-the-loop checkpoint. States exactly what will happen, with the numbers,
 * before anything irreversible runs. Rejecting asks why, so the agent can adjust.
 */
export function ApprovalRequest({ agent, action, reason, facts, onApprove, onReject }: ApprovalRequestProps) {
  const [rejecting, setRejecting] = useState(false);
  const [note, setNote] = useState('');
  const [decision, setDecision] = useState<'approved' | 'rejected' | null>(null);
  return (
    <section className={cx('wt-approval', !decision && 'wt-signal-line')} aria-label={`Approval needed: ${action}`} data-decision={decision ?? undefined}>
      <div className="wt-approval__head">
        <ShieldAlert aria-hidden="true" />
        <div>
          <h3 className="wt-approval__title">{agent} wants to {action}</h3>
          <p className="wt-approval__desc">{reason}</p>
        </div>
      </div>
      <dl className="wt-approval__facts">
        {facts.map((f) => <div key={f.label} style={{ display: 'contents' }}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
      </dl>
      {decision ? (
        <p role="status"><Badge tone={decision === 'approved' ? 'success' : 'danger'}>{decision === 'approved' ? 'Approved' : 'Rejected'}</Badge>{' '}<span className="wt-text-muted wt-type-body-sm">{decision === 'approved' ? 'The agent is continuing the run.' : 'The agent stopped and received your note.'}</span></p>
      ) : rejecting ? (
        <>
          <Field label="Why are you rejecting this?" description="The agent reads this and proposes a different step.">
            <Textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} />
          </Field>
          <div className="wt-approval__actions">
            <Button variant="ghost" onClick={() => setRejecting(false)}>Back</Button>
            <Button variant="danger" disabled={!note.trim()} onClick={() => { setDecision('rejected'); onReject(note); }}>Reject step</Button>
          </div>
        </>
      ) : (
        <div className="wt-approval__actions">
          <Button variant="secondary" onClick={() => setRejecting(true)}>Reject</Button>
          <Button variant="signal" onClick={() => { setDecision('approved'); onApprove(); }}>Approve and continue</Button>
        </div>
      )}
    </section>
  );
}
