import type { ReactNode } from 'react';
import { Container } from '@ds/components/layout/Container';
import { field, type Tone } from './field';
import { Head } from './Head';

/** `aside` keeps the heading in its own column beside the content instead of above it. */
export function Band({ id, title, lead, tone, layout, children }: { id: string; title: string; lead?: string; tone?: Tone; layout?: 'split' | 'aside'; children: ReactNode }) {
  return (
    <section className="s-band" id={id} aria-labelledby={`${id}-title`} {...field(tone)}>
      <Container className={layout === 'aside' ? 's-aside-layout' : undefined}>
        <Head id={id} title={title} lead={lead} split={layout === 'split'} />
        {children}
      </Container>
    </section>
  );
}
