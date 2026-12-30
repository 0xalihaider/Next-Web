import type { ReactNode } from 'react';
import { Container } from '@ds/components/layout/Container';
import { Figure } from '@/components/figure/Figure';
import { field, type Tone } from './field';

/**
 * Page opening. `beside` sets the drawing next to the text; `across` runs it the full width of the
 * page underneath, so neighbouring pages do not open the same way.
 */
export function PageIntro({ title, lead, breadcrumbs, figure, tone, layout = 'beside', children }: { title: string; lead: string; breadcrumbs: ReactNode; figure: string; tone?: Tone; layout?: 'beside' | 'across'; children?: ReactNode }) {
  return (
    <header className="s-intro" data-layout={layout} {...field(tone)}>
      <Container>
        {breadcrumbs}
        <div className="s-intro__grid">
          <h1 className="wt-type-display-xl">{title}</h1>
          <div className="s-intro__text">
            <p className="wt-type-body-lg">{lead}</p>
            {children && <div className="s-actions">{children}</div>}
          </div>
          <div className="s-intro__figure"><Figure name={figure} size="lg" bleed={layout === 'across' ? 'both' : 'right'} /></div>
        </div>
      </Container>
    </header>
  );
}
