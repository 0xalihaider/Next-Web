import '@ds/components/actions/actions.css';
import '@ds/components/forms/forms.css';
import { Container } from '@ds/components/layout/Container';
import { ButtonLink } from '@/components/site/ButtonLink';
import { field } from './field';

/**
 * The closing invitation, on the coral field: the visitor's decision.
 * `ask` adds a one-line field that carries the visitor's words into the contact form.
 */
export function CtaBand({ title, body, ask = false }: { title: string; body: string; ask?: boolean }) {
  return (
    <section className="s-cta" aria-labelledby="cta-title" {...field('coral')}>
      <Container className="s-cta__inner">
        <h2 id="cta-title" className="wt-type-display-xl">{title}</h2>
        <div className="s-cta__act">
          <p className="wt-type-body-lg">{body}</p>
          {ask ? (
            <form className="s-ask" action="/contact">
              <label htmlFor="ask">The process, in your own words</label>
              <input id="ask" name="about" className="wt-input" maxLength={200} autoComplete="off" aria-describedby="ask-hint" />
              <p id="ask-hint" className="s-ask__hint">This opens the contact form with your words in it.</p>
              <button type="submit" className="wt-button" data-variant="signal" data-size="lg">Discuss your project</button>
            </form>
          ) : (
            <ButtonLink href="/contact" variant="signal">Discuss your project</ButtonLink>
          )}
        </div>
      </Container>
    </section>
  );
}
