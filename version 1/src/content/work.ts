import type { ArtImage } from './art';

/**
 * Example systems shown on the home and products pages. These are concept illustrations, not client
 * work. When real project images arrive, replace `image` and the text, and set `concept` to false.
 */
export interface WorkItem {
  slug: string;
  title: string;
  body: string;
  alt: string;
  image: ArtImage;
  /** Portrait version with larger type, for narrow screens. Shown whole, never cropped. */
  phone: ArtImage;
  concept: boolean;
}

const shot = (slug: string): ArtImage => ({ src: `/images/work/${slug}.webp`, width: 1600, height: 1000 });
const tall = (slug: string, height: number): ArtImage => ({ src: `/images/work/${slug}-phone.webp`, width: 800, height });

export const work: WorkItem[] = [
  { slug: 'invoice-desk', title: 'Invoice approval desk', body: 'Invoices are read and matched. Large or doubtful ones wait for a person.', alt: 'Concept screen: a queue of supplier invoices beside one invoice waiting for approval', image: shot('invoice-desk'), phone: tall('invoice-desk', 1100), concept: true },
  { slug: 'support-desk', title: 'Support agent console', body: 'The agent looks things up and drafts the reply. Refunds need approval.', alt: 'Concept screen: a support ticket with the agent’s steps and a draft reply', image: shot('support-desk'), phone: tall('support-desk', 1100), concept: true },
  { slug: 'field-jobs', title: 'Field job planner', body: 'Jobs, engineers and parts in one weekly view.', alt: 'Concept screen: a week of engineering jobs laid out by engineer', image: shot('field-jobs'), phone: tall('field-jobs', 934), concept: true },
  { slug: 'saas-admin', title: 'Product admin and billing', body: 'Accounts, usage and billing for a product with many customers.', alt: 'Concept screen: usage chart, plan details and customer accounts', image: shot('saas-admin'), phone: tall('saas-admin', 946), concept: true },
];
