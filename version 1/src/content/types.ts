export type NodeKind = 'event' | 'system' | 'agent' | 'rule' | 'person' | 'access' | 'data' | 'app';

export interface DiagramNode {
  title: string;
  detail?: string;
  kind: NodeKind;
}

/**
 * Four topologies, one visual grammar: ink for software, coral only for a `person` step.
 * `live` is the connection that matters most: it is drawn heavier, after that column or layer.
 */
export type Diagram = { label: string; caption: string } & (
  | { type: 'flow'; columns: DiagramNode[][]; live: number }
  | { type: 'layers'; layers: Array<{ name: string; nodes: DiagramNode[] }>; live: number }
  | { type: 'compare'; before: { title: string; steps: string[] }; after: { title: string; steps: DiagramNode[] } }
  | { type: 'cycle'; steps: DiagramNode[]; returnLabel: string }
);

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
  diagram: Diagram;
  steps: TitledText[];
  handover: string[];
  faqs: Faq[];
  related: string[];
}
