import type { TitledText } from '@/content/types';

/** The parts of a system. `rows` reads down like a specification; `columns` compares across. */
export function Anatomy({ items, layout = 'rows' }: { items: TitledText[]; layout?: 'rows' | 'columns' }) {
  return (
    <ul className="s-anatomy" data-layout={layout} role="list">
      {items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </li>
      ))}
    </ul>
  );
}
