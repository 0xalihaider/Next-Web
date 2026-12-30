import Link from 'next/link';
import '@ds/components/actions/actions.css';
import { ServiceIcon } from './ServiceIcon';
import type { Service } from '@/content/types';

/** Services as links: `rows` with the sign that you need each one, or `columns` as a short way onward. */
export function ServiceIndex({ items, symptoms = false, layout = 'rows' }: { items: Service[]; symptoms?: boolean; layout?: 'rows' | 'columns' }) {
  return (
    <ul className="s-index" data-layout={layout} role="list">
      {items.map((s) => (
        <li key={s.slug}>
          <h3><ServiceIcon slug={s.slug} /><Link href={`/services/${s.slug}`}>{s.name}</Link></h3>
          <p>{s.summary}</p>
          {symptoms && <p className="s-index__sign"><span>You may recognise</span>{s.problem.today[0]}</p>}
        </li>
      ))}
    </ul>
  );
}
