'use client';

import type { ReactNode } from 'react';
import { Accordion as A } from 'radix-ui';
import { Plus } from 'lucide-react';
import './content.css';

export interface AccordionItem { value: string; question: ReactNode; answer: ReactNode }

/** FAQ-style disclosure. Content stays in the DOM for search and find-in-page. */
export function Accordion({ items, headingLevel = 3, multiple }: { items: AccordionItem[]; headingLevel?: 2 | 3 | 4; multiple?: boolean }) {
  const H = `h${headingLevel}` as const;
  const body = items.map((i) => (
    <A.Item key={i.value} value={i.value} className="wt-accordion__item">
      <A.Header asChild>
        <H style={{ font: 'inherit' }}>
          <A.Trigger className="wt-accordion__trigger">{i.question}<Plus aria-hidden="true" /></A.Trigger>
        </H>
      </A.Header>
      <A.Content className="wt-accordion__content"><div className="wt-accordion__inner">{i.answer}</div></A.Content>
    </A.Item>
  ));
  return multiple
    ? <A.Root type="multiple" className="wt-accordion">{body}</A.Root>
    : <A.Root type="single" collapsible className="wt-accordion">{body}</A.Root>;
}
