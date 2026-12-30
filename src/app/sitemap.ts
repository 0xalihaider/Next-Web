import type { MetadataRoute } from 'next';
import { allPages } from '@/content/site';
import { absoluteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return allPages.map(({ path }) => ({ url: absoluteUrl(path) }));
}
