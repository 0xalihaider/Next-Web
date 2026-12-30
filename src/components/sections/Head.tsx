import type { ReactNode } from 'react';

/** Section opening. `split` sets the sentence, and any link onward, opposite the heading; otherwise they follow underneath. */
export function Head({ id, title, lead, split, children }: { id: string; title: string; lead?: string; split?: boolean; children?: ReactNode }) {
  return (
    <div className="s-heading" data-split={split || undefined}>
      <h2 id={`${id}-title`} className="wt-type-display-lg">{title}</h2>
      {lead && <div><p className="wt-type-body-lg">{lead}</p>{children}</div>}
    </div>
  );
}
