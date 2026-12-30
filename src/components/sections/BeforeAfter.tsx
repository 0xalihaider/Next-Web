/** The same piece of work as two numbered lists: how it goes now, and how it goes afterwards. */
export function BeforeAfter({ before, after }: { before: string[]; after: string[] }) {
  return (
    <div className="s-before">
      {[['Today', before], ['Afterwards', after]].map(([title, steps]) => (
        <div key={title as string}>
          <h3>{title}</h3>
          <ol>{(steps as string[]).map((step) => <li key={step}>{step}</li>)}</ol>
        </div>
      ))}
    </div>
  );
}
