import Link from 'next/link';
import '@ds/components/actions/actions.css';
import { Figure } from '@/components/figure/Figure';
import type { Service } from '@/content/types';

/** One row per service: its drawing, its name as the link, and the sign that you need it. */
export function ServiceIndex({ items, symptoms = false }: { items: Service[]; symptoms?: boolean }) {
  return (
    <ul className="s-index" role="list">
      {items.map((s) => (
        <li key={s.slug}>
          <Figure name={s.slug} />
          <h3><Link href={`/services/${s.slug}`}>{s.name}</Link></h3>
          <p>{s.summary}</p>
          {symptoms && <p className="s-index__sign"><span>You may recognise</span>{s.problem.today[0]}</p>}
        </li>
      ))}
    </ul>
  );
}
