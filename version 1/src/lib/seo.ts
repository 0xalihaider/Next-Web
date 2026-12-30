import type { Metadata } from 'next';
import { ogImagePath } from '@/content/art';
import { site, type PageMeta } from '@/content/site';
import type { Faq, Service } from '@/content/types';

export const absoluteUrl = (path: string) => (path === '/' ? site.url : `${site.url}${path}`);

export function pageMetadata({ path, title, description }: PageMeta): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  // Each page has its own card, rendered by `npm run art` into public/images/og.
  const ogImage = { url: ogImagePath(path), width: 1200, height: 630, alt: `${title}, WOETECH` };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: { type: 'website', siteName: site.name, url: absoluteUrl(path), title: fullTitle, description, images: [ogImage] },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [ogImage.url] },
  };
}

const organizationId = `${site.url}/#organization`;

/** Only facts the company has actually stated: no address, phone, founding date or profiles. */
export const organizationSchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': organizationId, name: site.name, url: site.url, logo: absoluteUrl('/brand/icons/icon-512.png'), description: site.description },
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, publisher: { '@id': organizationId } },
  ],
});

export const breadcrumbSchema = (trail: Array<{ name: string; path: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: absoluteUrl(item.path) })),
});

export const serviceSchema = (service: Service) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.name,
  description: service.metaDescription,
  url: absoluteUrl(`/services/${service.slug}`),
  provider: { '@type': 'Organization', '@id': organizationId, name: site.name, url: site.url },
});

export const faqSchema = (faqs: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
});

/** JSON for an inline <script>; "<" is escaped so content cannot close the tag. */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
