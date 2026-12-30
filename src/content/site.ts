import { serviceGroups, services } from './services';
import type { Service } from './types';

export const site = {
  name: 'WOETECH',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://woetech.com').replace(/\/$/, ''),
  tagline: 'Intelligent systems, built to run.',
  category: 'AI agents and software for operations teams.',
  description:
    'WOETECH designs, builds and operates AI agents, workflow automation and custom software for businesses, with tests, approvals and logs built in.',
} as const;

export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

/** Every indexable page. Drives metadata and the sitemap, so the two cannot drift. */
export const pages = {
  home: { path: '/', title: 'AI agents and custom software development', description: site.description },
  products: {
    path: '/products',
    title: 'Products and systems we build',
    description:
      'WOETECH has no packaged products yet. See the three kinds of systems we build to order and how each one is scoped before you commit.',
  },
  services: {
    path: '/services',
    title: 'Software engineering and AI services',
    description:
      'Eight services covering AI agents, automation, integrations, custom software, web applications, SaaS development and technical consulting.',
  },
  about: {
    path: '/about',
    title: 'About our engineering approach',
    description:
      'How WOETECH works: map the process first, use AI where it beats a rule, keep people on consequential decisions and hand over systems you can run.',
  },
  contact: {
    path: '/contact',
    title: 'Contact us about your project',
    description:
      'Tell WOETECH which process or product you want to improve. Send the details and we will reply by email to arrange a first conversation.',
  },
} satisfies Record<string, PageMeta>;

export const allPages: PageMeta[] = [
  ...Object.values(pages),
  ...services.map((s) => ({ path: `/services/${s.slug}`, title: s.metaTitle, description: s.metaDescription })),
];

const toLink = ({ slug, name }: Service) => ({ label: name, href: `/services/${slug}` });
const [ai, software, advice] = serviceGroups;

export const footerColumns = [
  { heading: ai.title, links: ai.services.map(toLink) },
  { heading: 'Software and advice', links: [...software.services, ...advice.services].map(toLink) },
  {
    heading: 'Company',
    links: [
      { label: 'Products', href: '/products' },
      { label: 'All services', href: '/services' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];
