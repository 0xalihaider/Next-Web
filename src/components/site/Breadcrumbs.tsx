import Link from 'next/link';
import '@ds/components/navigation/navigation.css';
import { breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from './JsonLd';

/** Visible trail and its structured data from one source. The last item is the current page. */
export function Breadcrumbs({ trail }: { trail: Array<{ name: string; path: string }> }) {
  const all = [{ name: 'Home', path: '/' }, ...trail];
  return (
    <nav className="wt-breadcrumbs s-crumbs" aria-label="Breadcrumb">
      <ol role="list">
        {all.map((item, i) => (
          <li key={item.path}>
            {i === all.length - 1 ? <span aria-current="page">{item.name}</span> : <Link href={item.path}>{item.name}</Link>}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbSchema(all)} />
    </nav>
  );
}
