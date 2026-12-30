import { describe, expect, it } from 'vitest';
import { services, getService } from '@/content/services';
import { allPages, footerColumns, site } from '@/content/site';
import { systemKinds } from '@/content/systems';
import { absoluteUrl, breadcrumbSchema, faqSchema, jsonLdString, organizationSchema, pageMetadata, serviceSchema } from '@/lib/seo';
import sitemap from '@/app/sitemap';

const paths = allPages.map((p) => p.path);
const SLUGS = ['ai-agent-development', 'ai-automation', 'custom-software-development', 'web-application-development', 'business-process-automation', 'ai-integrations', 'saas-development', 'technical-consulting'];

describe('content integrity', () => {
  it('has a page for each required service', () => {
    expect(services.map((s) => s.slug).sort()).toEqual([...SLUGS].sort());
  });

  it('gives every page a unique title and description that fit search results', () => {
    expect(new Set(allPages.map((p) => p.title)).size).toBe(allPages.length);
    expect(new Set(allPages.map((p) => p.description)).size).toBe(allPages.length);
    for (const page of allPages) {
      expect(`${page.title} | ${site.name}`.length, page.path).toBeLessThanOrEqual(62);
      expect(page.description.length, page.path).toBeGreaterThanOrEqual(70);
      expect(page.description.length, page.path).toBeLessThanOrEqual(160);
    }
  });

  it('links only to services and pages that exist', () => {
    for (const s of services) {
      expect(s.related).not.toContain(s.slug);
      for (const slug of s.related) expect(getService(slug), `${s.slug} -> ${slug}`).toBeDefined();
    }
    for (const kind of systemKinds) for (const slug of kind.services) expect(getService(slug)).toBeDefined();
    for (const { links } of footerColumns) for (const link of links) expect(paths).toContain(link.href);
  });

  it('has a live signal that points at a real step in each diagram', () => {
    for (const { slug, diagram } of services) {
      if (diagram.type === 'flow') expect(diagram.live, slug).toBeLessThan(diagram.columns.length - 1);
      if (diagram.type === 'layers') expect(diagram.live, slug).toBeLessThan(diagram.layers.length - 1);
    }
  });
});

describe('seo', () => {
  it('lists every page in the sitemap on the canonical origin', () => {
    expect(sitemap().map((e) => e.url)).toEqual(paths.map(absoluteUrl));
    expect(absoluteUrl('/')).toBe('https://woetech.com');
  });

  it('sets canonical and social tags per page', () => {
    const meta = pageMetadata(allPages[1]);
    expect(meta.alternates?.canonical).toBe(absoluteUrl(allPages[1].path));
    expect(meta.openGraph).toMatchObject({ url: absoluteUrl(allPages[1].path), description: allPages[1].description });
  });

  it('claims no unverified facts in structured data', () => {
    const json = JSON.stringify([organizationSchema(), serviceSchema(services[0])]);
    for (const key of ['address', 'telephone', 'email', 'foundingDate', 'sameAs', 'aggregateRating', 'review', 'offers']) expect(json).not.toContain(`"${key}"`);
  });

  it('builds breadcrumb positions and FAQ pairs from the visible content', () => {
    expect(breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]).itemListElement.map((i) => i.position)).toEqual([1, 2]);
    expect(faqSchema(services[0].faqs).mainEntity[0].acceptedAnswer.text).toBe(services[0].faqs[0].answer);
  });

  it('cannot be used to close the script tag', () => {
    expect(jsonLdString({ a: '</script>' })).not.toContain('<');
  });
});
