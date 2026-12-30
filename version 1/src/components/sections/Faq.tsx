import { Plus } from 'lucide-react';
import type { Faq as Item } from '@/content/types';

/** Native disclosure: answers are in the HTML, keyboard works, and no JavaScript ships. */
export function Faq({ items }: { items: Item[] }) {
  return (
    <div className="s-faq">
      {items.map((item) => (
        <details key={item.question}>
          <summary>
            <h3>{item.question}</h3>
            <Plus aria-hidden="true" />
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
