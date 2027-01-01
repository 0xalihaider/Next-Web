import type { ReactNode } from 'react';
import { StatusIndicator } from '../feedback/StatusIndicator';
import './ai.css';

export interface IntegrationCardProps {
  name: string;
  description: string;
  mark: ReactNode;
  connected: boolean;
  detail?: string;
  action: ReactNode;
}

/** A third-party system an agent can use. Its own mark, its state, one action. */
export function IntegrationCard({ name, description, mark, connected, detail, action }: IntegrationCardProps) {
  return (
    <article className="wt-integration" aria-label={name}>
      <span className="wt-integration__mark" aria-hidden="true">{mark}</span>
      <div>
        <h3 className="wt-integration__name">{name}</h3>
        <p className="wt-integration__desc">{description}</p>
      </div>
      <div className="wt-integration__foot">
        <StatusIndicator status={connected ? 'online' : 'offline'} label={connected ? (detail ?? 'Connected') : 'Not connected'} />
        {action}
      </div>
    </article>
  );
}
