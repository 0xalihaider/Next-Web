import type { ReactNode } from 'react';
import { FrameChrome } from '@ds/components/content/Frame';
import './scenes.css';

/** An illustrative product interface: a framed window with real text, no client JavaScript. */
export function Scene({ title, label, note, children }: { title: string; label: string; note: string; children: ReactNode }) {
  return (
    <figure className="sc" aria-label={label}>
      <div className="wt-frame sc__frame">
        <FrameChrome url={title} />
        <div className="sc__body">{children}</div>
      </div>
      <figcaption>Illustration with fictional data. {note}</figcaption>
    </figure>
  );
}

/** `keyPanel` marks the panel to keep where there is room for only one. */
export function Panel({ title, aside, children, className, keyPanel }: { title: string; aside?: ReactNode; children: ReactNode; className?: string; keyPanel?: boolean }) {
  return (
    <div className={className ? `sc-panel ${className}` : 'sc-panel'} data-key={keyPanel || undefined}>
      <div className="sc-panel__head">
        <p>{title}</p>
        {aside}
      </div>
      {children}
    </div>
  );
}

export function Facts({ items }: { items: Array<[string, ReactNode]> }) {
  return (
    <dl className="sc-facts">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
