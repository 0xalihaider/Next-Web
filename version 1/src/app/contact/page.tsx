import { Container } from '@ds/components/layout/Container';
import { ContactForm } from '@/components/contact/ContactForm';
import { Steps } from '@/components/sections/Lists';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { services } from '@/content/services';
import { pages } from '@/content/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(pages.contact);

export default function ContactPage() {
  return (
    <>
      <Container className="s-contact">
        <header className="s-contact__intro">
          <Breadcrumbs trail={[{ name: 'Contact', path: '/contact' }]} />
          <h1 className="wt-type-display-xl">Tell us what is slowing you down</h1>
          <p className="wt-type-body-lg">Describe the process or product in your own words. A few honest sentences are more useful than a specification.</p>
        </header>
        <div className="s-contact__form">
          <ContactForm services={services.map(({ slug, name }) => ({ slug, name }))} />
        </div>
        <section className="s-contact__next" aria-labelledby="next-title">
          <h2 id="next-title" className="wt-type-h3">What happens next</h2>
          <Steps
            items={[
              { title: 'We read it', body: 'We go through what you wrote and note what is unclear.' },
              { title: 'We talk', body: 'A first conversation about the work, the people doing it and the limits.' },
              { title: 'You get a view', body: 'What we would build, what we would leave alone and how to scope it.' },
            ]}
          />
        </section>
      </Container>
      <section className="s-band" data-field="quiet" aria-labelledby="include-title">
        <Container className="s-aside-layout">
          <div className="s-heading">
            <h2 id="include-title" className="wt-type-h2">A useful first message</h2>
          </div>
          <figure className="s-message-example">
            <blockquote>
              <p>We retype about 40 supplier invoices a day from email into our accounting system. A wrong amount means a wrong payment. We would like it working before our year end.</p>
            </blockquote>
            <dl>
              <div><dt>How often</dt><dd>40 a day</dd></div>
              <div><dt>Systems</dt><dd>Email, accounting</dd></div>
              <div><dt>Cost of a mistake</dt><dd>Wrong payment</dd></div>
              <div><dt>Date</dt><dd>Year end</dd></div>
            </dl>
            <figcaption>A fictional example.</figcaption>
          </figure>
        </Container>
      </section>
    </>
  );
}
