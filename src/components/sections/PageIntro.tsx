import type { ReactNode } from 'react';
import { Container } from '@ds/components/layout/Container';
import { field, type Tone } from './field';

/**
 * Page opening. With media, the text stands beside the picture; without, the sentence sits opposite the title.
 * The services pages open on ink and the company pages on paper, so a visitor can tell which part of the site they are in.
 */
export function PageIntro({ title, lead, breadcrumbs, media, figure, tone, children }: { title: string; lead: string; breadcrumbs: ReactNode; media?: ReactNode; /** A drawing run the full width of the page under the words. */ figure?: ReactNode; tone?: Extract<Tone, 'paper' | 'ink'>; children?: ReactNode }) {
  return (
    <header className="s-intro" data-layout={media ? 'beside' : 'across'} {...field(tone)}>
      <Container>
        {breadcrumbs}
        <div className="s-intro__grid">
          <h1 className="wt-type-display-xl">{title}</h1>
          <div className="s-intro__text">
            <p className="wt-type-body-lg">{lead}</p>
            {children && <div className="s-actions">{children}</div>}
          </div>
          {media && <div className="s-intro__media">{media}</div>}
          {figure && <div className="s-intro__figure">{figure}</div>}
        </div>
      </Container>
    </header>
  );
}
