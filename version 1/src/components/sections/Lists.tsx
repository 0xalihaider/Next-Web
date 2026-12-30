import { Check } from 'lucide-react';
import type { TitledText } from '@/content/types';

/** Stages in order on one ink line. The coral stop at the end of each is the reader's decision to go on. */
export function Steps({ items, layout = 'column' }: { items: TitledText[]; layout?: 'column' | 'row' }) {
  return (
    <ol className="s-steps" data-layout={layout} role="list">
      {items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="s-checks" role="list">
      {items.map((item) => (
        <li key={item}>
          <Check aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
