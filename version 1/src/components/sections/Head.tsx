/** Section opening. `split` sets the sentence opposite the heading; otherwise it follows underneath. */
export function Head({ id, title, lead, split }: { id: string; title: string; lead?: string; split?: boolean }) {
  return (
    <div className="s-heading" data-split={split || undefined}>
      <h2 id={`${id}-title`} className="wt-type-display-lg">{title}</h2>
      {lead && <p className="wt-type-body-lg">{lead}</p>}
    </div>
  );
}
