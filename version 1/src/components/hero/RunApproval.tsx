'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export type Stage = 'waiting' | 'posting' | 'posted' | 'rejected';

/**
 * The interactive leaf of the hero example: the approval and the stage it sets. Everything whose look
 * depends on the stage is server-rendered and switched by CSS from `data-stage`.
 */
export function RunApproval({ summaries, children }: { summaries: Record<Stage, string>; children: ReactNode }) {
  const [stage, setStage] = useState<Stage>('waiting');
  const [rejecting, setRejecting] = useState(false);
  const [note, setNote] = useState('');
  const root = useRef<HTMLDivElement>(null);

  // The controls in use leave with each choice, so focus moves to what replaced them.
  const focus = (selector: string) =>
    requestAnimationFrame(() => {
      const target = root.current?.querySelector<HTMLElement>(selector);
      target?.focus();
      // Focusing only scrolls when nothing of the target shows; bring all of it into view.
      target?.scrollIntoView({ block: 'nearest' });
    });

  useEffect(() => {
    if (stage !== 'posting') return;
    const timer = setTimeout(() => setStage('posted'), 1600);
    return () => clearTimeout(timer);
  }, [stage]);

  const decide = (next: Stage) => {
    setStage(next);
    setRejecting(false);
    focus('.run__summary');
  };

  return (
    <div ref={root} className="run__body" data-stage={stage}>
      {children}
      <section className="run__approval" aria-label="Approval needed: pay $7,420">
        <div className="run__head">
          <h3>Invoice agent wants to pay $7,420</h3>
          {stage !== 'waiting' && (
            <span className="wt-badge" data-tone={stage === 'rejected' ? 'danger' : 'success'}>{stage === 'rejected' ? 'Rejected' : 'Approved'}</span>
          )}
        </div>
        <p className="run__why">Payments over $5,000 need a person.</p>
        <dl>
          <dt>Supplier</dt>
          <dd>Brightline Freight</dd>
          <dt>Order PO-1184</dt>
          <dd>$7,420, amounts agree</dd>
        </dl>
        {stage === 'waiting' && !rejecting && (
          <div className="run__actions">
            <button type="button" className="wt-button" data-variant="signal" data-size="md" data-focus="approve" onClick={() => decide('posting')}>Approve and continue</button>
            <button type="button" className="wt-button" data-variant="secondary" data-size="md" data-focus="reject" onClick={() => {
              setRejecting(true);
              focus('textarea');
            }}>Reject</button>
          </div>
        )}
        {rejecting && (
          <>
            <label className="run__note">
              Why are you rejecting this?
              <textarea className="wt-textarea" rows={2} value={note} aria-describedby="run-hint" onChange={(e) => setNote(e.target.value)} />
            </label>
            <p id="run-hint" className="run__hint">The agent reads this and proposes a different step.</p>
            <div className="run__actions">
              <button type="button" className="wt-button" data-variant="ghost" data-size="md" onClick={() => {
                setRejecting(false);
                focus('[data-focus="reject"]');
              }}>Back</button>
              <button type="button" className="wt-button" data-variant="danger" data-size="md" disabled={!note.trim()} onClick={() => decide('rejected')}>Reject step</button>
            </div>
          </>
        )}
        <p className="run__summary" role="status" tabIndex={-1}>{summaries[stage]}</p>
        {stage !== 'waiting' && (
          <button
            type="button"
            className="wt-button"
            data-variant="ghost"
            data-size="sm"
            onClick={() => {
              setStage('waiting');
              setNote('');
              focus('[data-focus="approve"]');
            }}
          >
            Run the example again
          </button>
        )}
      </section>
    </div>
  );
}
