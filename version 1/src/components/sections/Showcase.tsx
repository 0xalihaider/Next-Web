import Link from 'next/link';
import type { ReactNode } from 'react';
import { Container } from '@ds/components/layout/Container';
import '@ds/components/actions/actions.css';
import { getService } from '@/content/services';
import { systemKinds } from '@/content/systems';
import { field, type Tone } from './field';
import { CheckList } from './Lists';

type Kind = (typeof systemKinds)[number];

/** One kind of system: what is in it, beside a picture of it in use. `flip` alternates the sides. */
export function Showcase({ kind, visual, flip, tone }: { kind: Kind; visual: ReactNode; flip?: boolean; tone?: Tone }) {
  return (
    <section className="s-showcase" id={kind.id} aria-labelledby={`${kind.id}-title`} {...field(tone)}>
      <Container className="s-showcase__inner" data-flip={flip || undefined}>
        <div className="s-showcase__text">
          <h2 id={`${kind.id}-title`} className="wt-type-display-lg">{kind.name}</h2>
          <p>{kind.summary}</p>
          <CheckList items={kind.parts} />
          <p className="s-showcase__eg">Typical requests: {kind.example}</p>
          <p className="s-links">
            {kind.services.map((slug) => (
              <Link key={slug} className="wt-link" href={`/services/${slug}`}>{getService(slug)?.name}</Link>
            ))}
          </p>
        </div>
        <div className="s-showcase__visual">{visual}</div>
      </Container>
    </section>
  );
}
