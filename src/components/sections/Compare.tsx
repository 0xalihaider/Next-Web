/** Each concern today, and the same concern once the system runs. One row per concern. */
export function Compare({ today, after, then = 'Once it is built' }: { today: string[]; after: string[]; then?: string }) {
  return (
    <div className="s-compare">
      <p className="s-compare__heads" aria-hidden="true"><span>Today</span><span>{then}</span></p>
      <ul role="list">
        {today.map((item, i) => (
          <li key={item}>
            <p data-side="before"><span className="s-compare__label">Today</span>{item}</p>
            <p data-side="after"><span className="s-compare__label">{then}</span>{after[i]}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
