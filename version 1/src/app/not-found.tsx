import type { Metadata } from 'next';
import { Container } from '@ds/components/layout/Container';
import { Figure } from '@/components/figure/Figure';
import { ButtonLink } from '@/components/site/ButtonLink';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <Container className="s-message">
      <h1 className="wt-type-display-xl">Page not found</h1>
      <p className="wt-type-body-lg">The address may have changed, or it was mistyped.</p>
      <div className="s-actions">
        <ButtonLink href="/" variant="signal">Go to the homepage</ButtonLink>
        <ButtonLink href="/services">See our services</ButtonLink>
      </div>
      <Figure name="contact" size="lg" />
    </Container>
  );
}
