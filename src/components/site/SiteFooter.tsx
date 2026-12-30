import Link from 'next/link';
import { Footer } from '@ds/components/navigation/Footer';
import { footerColumns, site } from '@/content/site';

export function SiteFooter() {
  return (
    <Footer
      linkComponent={Link}
      columns={footerColumns}
      statement={site.tagline}
      legal={<><span>{site.category}</span><span>© {new Date().getFullYear()} {site.name}</span><a href="https://icons8.com" rel="noopener">Icons by Icons8</a></>}
    />
  );
}
