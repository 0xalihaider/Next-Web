import type { ReactNode } from 'react';
import './product.css';

export interface ActivityItem { id: string; icon: ReactNode; tone?: 'neutral' | 'success' | 'danger' | 'running'; text: ReactNode; time: string; datetime: string }

/** Chronological events, newest first. Times use <time> with a machine-readable value. */
export function ActivityFeed({ items, label }: { items: ActivityItem[]; label: string }) {
  return (
    <ol className="wt-feed" aria-label={label}>
      {items.map((i) => (
        <li key={i.id} className="wt-feed__item">
          <span className="wt-feed__icon" data-tone={i.tone} aria-hidden="true">{i.icon}</span>
          <span className="wt-feed__text">{i.text}</span>
          <time className="wt-feed__time" dateTime={i.datetime}>{i.time}</time>
        </li>
      ))}
    </ol>
  );
}
