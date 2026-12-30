import Link from 'next/link';
import { ArrowRight } from '@ds/icons';
import { Container } from '@ds/components/layout/Container';
import '@ds/components/actions/actions.css';
import { TechnicalGrid } from '@/components/grid/TechnicalGrid';
import { Photo } from '@/components/media/Photo';
import { Anatomy } from '@/components/sections/Anatomy';
import { Band } from '@/components/sections/Band';
import { Chooser } from '@/components/sections/Chooser';
import { CtaBand } from '@/components/sections/CtaBand';
import { field } from '@/components/sections/field';
import { Steps } from '@/components/sections/Lists';
import { Relay } from '@/components/sections/Relay';
import { ServiceGallery } from '@/components/sections/ServiceGallery';
import { ButtonLink } from '@/components/site/ButtonLink';
import { pages, site } from '@/content/site';
import { systemKinds } from '@/content/systems';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(pages.home);

const [LEAD, PUNCH] = site.tagline.split(/(?<=,) /);

export default function HomePage() {
  return (
    <>
      <section className="h-hero" aria-labelledby="hero-title">
        <Container className="h-hero__copy">
          <h1 id="hero-title" className="wt-type-display-2xl">
            {LEAD} <span>{PUNCH}</span>
          </h1>
          <div className="h-hero__act">
            <p className="wt-type-body-lg">Software moves the work. Your people keep the decisions. We design, build and run it.</p>
            <div className="s-actions">
              <ButtonLink href="/contact" variant="signal">Discuss your project</ButtonLink>
              <ButtonLink href="/services">See our services</ButtonLink>
            </div>
          </div>
        </Container>
        <div className="h-hero__scene"><Photo name="hero" sizes="(min-width: 48rem) 100vw, 170vw" priority /></div>
      </section>

      <Band id="services" title="What we build" lead="Four kinds of work, on their own or joined into one system." layout="split">
        <ServiceGallery />
      </Band>

      <Band id="engineering" tone="ink" layout="split" title="Software built as a system, not a pile of screens" lead="The rules that matter are written down as tests. Actions leave a log. Another engineer can pick it up.">
        <TechnicalGrid />
      </Band>

      <Band id="decisions" tone="white" layout="beside" title="A rule, a model or a person?" lead="Every task goes to the simplest thing that does it well. What is costly or hard to undo waits for a person. Try one.">
        <Chooser />
      </Band>

      <section id="connected" className="h-split" aria-labelledby="connected-title" {...field('ink')}>
        <div className="h-split__photo"><Photo name="one-entry" sizes="(min-width: 64rem) 75vw, 100vw" /></div>
        <div className="h-split__text">
          <h2 id="connected-title" className="wt-type-display-lg">One request, passed along without retyping</h2>
          <Relay />
        </div>
      </section>

      <Band id="applications" layout="aside" title="Applications people can use on any screen" lead="Portals, internal tools and products that load quickly, keep what was typed and work on a phone.">
        <div>
          <Anatomy items={systemKinds.map(({ name, summary, example }) => ({ title: name, body: `${summary} ${example}` }))} />
          <Link className="s-next h-onward" href="/products">See the systems we build <ArrowRight aria-hidden="true" /></Link>
        </div>
      </Band>

      <Band id="process" tone="white" layout="split" title="First conversation to running system" lead="You decide at the end of every stage whether to go on.">
        <Steps
          layout="row"
          items={[
            { title: 'Discover', body: 'We watch the work, collect real examples and agree what to measure.', gain: 'A written scope with risks and cost' },
            { title: 'Design', body: 'Your team tries the screens and sets the limits while changes are cheap.', gain: 'Agreed screens and a list of limits' },
            { title: 'Build', body: 'We ship in small releases, each one usable on its own.', gain: 'Working software from the first release' },
            { title: 'Run', body: 'We watch how it behaves and fix what we find, or hand it over.', gain: 'Source code, tests and notes' },
          ]}
        />
      </Band>

      <CtaBand ask title="Which process would you fix first?" body="Tell us in a sentence. We read it, talk it through with you and give you a straight view: software, AI or neither." />
    </>
  );
}
