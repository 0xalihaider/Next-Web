'use client';

import { useState } from 'react';
import { Bot } from 'lucide-react';
import './content.css';

export interface AvatarProps {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Agents use a square ink tile so people and AI are never confused. */
  kind?: 'person' | 'agent';
}

const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]!.toUpperCase()).join('');

export function Avatar({ name, src, size = 'md', kind = 'person' }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="wt-avatar" data-size={size} data-kind={kind} role="img" aria-label={kind === 'agent' ? `${name} (AI agent)` : name}>
      {src && !failed ? <img src={src} alt="" onError={() => setFailed(true)} /> : kind === 'agent' ? <Bot aria-hidden="true" width="55%" height="55%" /> : <span aria-hidden="true">{initials(name)}</span>}
    </span>
  );
}

export function AvatarGroup({ people, max = 4, size = 'md' }: { people: Array<{ name: string; src?: string }>; max?: number; size?: AvatarProps['size'] }) {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return (
    <span className="wt-avatar-group" role="group" aria-label={`${people.length} people`}>
      {shown.map((p) => <Avatar key={p.name} {...p} size={size} />)}
      {rest > 0 && <span className="wt-avatar" data-size={size} aria-label={`and ${rest} more`} role="img"><span aria-hidden="true">+{rest}</span></span>}
    </span>
  );
}
