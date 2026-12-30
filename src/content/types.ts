export interface TitledText {
  title: string;
  body: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  name: string;
  /** One line used in navigation and the services index. */
  summary: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  /** One sentence, then the same three concerns before and after, so the comparison reads as a picture. */
  problem: { title: string; lede: string; today: string[]; after: string[]; /** Heads the second column when nothing is built. */ then?: string };
  builds: { title: string; items: TitledText[] };
  /**
   * One concrete case. `before` and `after` set the same piece of work side by side; `items` reads as a list.
   * With neither, the page supplies something of ours to look at. Cases that are not real say they are examples.
   */
  example: { title: string; lead: string; before?: string[]; after?: string[]; items?: TitledText[] };
  steps: TitledText[];
  handover: string[];
  faqs: Faq[];
  related: string[];
  /** The closing question, in this service's own terms. */
  ask: { title: string; body: string };
}
