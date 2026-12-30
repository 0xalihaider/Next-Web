import type { ReactNode } from 'react';
import { Avatar } from '../content/Avatar';
import { Spinner } from '../feedback/Spinner';
import './ai.css';

export interface MessageProps {
  role: 'user' | 'agent';
  author: string;
  time: string;
  datetime: string;
  children: ReactNode;
  /** Agent is working before the first token arrives. */
  thinking?: string;
}

export function Message({ role, author, time, datetime, children, thinking }: MessageProps) {
  return (
    <li className="wt-msg" data-role={role}>
      <Avatar name={author} kind={role === 'agent' ? 'agent' : 'person'} />
      <div>
        <div className="wt-msg__meta">
          <span className="wt-msg__author">{author}</span>
          <time className="wt-msg__time" dateTime={datetime}>{time}</time>
        </div>
        <div className="wt-msg__body">
          {thinking ? <span className="wt-msg__thinking"><Spinner size="sm" label={null} />{thinking}</span> : role === 'user' ? <div className="wt-msg__bubble">{children}</div> : children}
        </div>
      </div>
    </li>
  );
}

/**
 * Transcript as an ordered list. New messages are announced through a polite log region,
 * so streaming tokens are not read out one by one.
 */
export function Conversation({ label, children, composer }: { label: string; children: ReactNode; composer?: ReactNode }) {
  return (
    <section aria-label={label} style={{ display: 'grid', gap: 'var(--wt-space-6)' }}>
      <div role="log" aria-live="polite" aria-relevant="additions"><ol className="wt-convo" style={{ listStyle: 'none', padding: 0 }}>{children}</ol></div>
      {composer}
    </section>
  );
}
