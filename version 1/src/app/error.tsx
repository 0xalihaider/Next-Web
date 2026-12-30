'use client';

import { useEffect } from 'react';
// Plain button with the system's classes: the Button component would ship its spinner styles to every route.
import '@ds/components/actions/actions.css';
import { Container } from '@ds/components/layout/Container';

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="s-message">
      <h1 className="wt-type-display-xl">This page failed to load</h1>
      <p className="wt-type-body-lg">Something broke on our side. Try loading it again.</p>
      <button type="button" className="wt-button" data-variant="signal" data-size="lg" onClick={() => retry()}>Try again</button>
    </Container>
  );
}
