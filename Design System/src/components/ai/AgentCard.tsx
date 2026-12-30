import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Avatar } from '../content/Avatar';
import { Badge } from '../feedback/Badge';
import { AgentStatus, type AgentState } from './AgentStatus';
import './ai.css';

export interface AgentCardProps {
  name: string;
  role: string;
  description: string;
  state: AgentState;
  stats: Array<{ label: string; value: string }>;
  tools: string[];
  actions?: ReactNode;
  headingLevel?: 3 | 4;
}

/** Summary of one deployed agent: what it does, its state, its recent numbers, its tools. */
export function AgentCard({ name, role, description, state, stats, tools, actions, headingLevel = 3 }: AgentCardProps) {
  const H = `h${headingLevel}` as const;
  return (
    <article className={cx('wt-agent', state === 'waiting' && 'wt-signal-line')} data-status={state} aria-label={`${name}, ${role}`}>
      <div className="wt-agent__head">
        <Avatar name={name} kind="agent" size="lg" />
        <div>
          <H className="wt-agent__name">{name}</H>
          <p className="wt-agent__role">{role}</p>
        </div>
        <AgentStatus state={state} />
      </div>
      <p className="wt-agent__desc">{description}</p>
      <div className="wt-agent__tools" aria-label="Tools">
        {tools.map((t) => <Badge key={t}>{t}</Badge>)}
      </div>
      <dl className="wt-agent__stats">
        {stats.map((s) => <div key={s.label} className="wt-agent__stat"><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
      </dl>
      {actions && <div style={{ display: 'flex', gap: 'var(--wt-space-2)', flexWrap: 'wrap' }}>{actions}</div>}
    </article>
  );
}
