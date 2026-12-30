import Link from 'next/link';
import { Container } from '@ds/components/layout/Container';
import '@ds/components/actions/actions.css';
import { RunningChart } from '@/components/chart/RunningChart';
import { DEMOS } from '@/components/demos';
import { LiveRun } from '@/components/hero/LiveRun';
import { Authority } from '@/components/sections/Authority';
import { Band } from '@/components/sections/Band';
import { Chooser } from '@/components/sections/Chooser';
import { CtaBand } from '@/components/sections/CtaBand';
import { field, type Tone } from '@/components/sections/field';
import { Steps } from '@/components/sections/Lists';
import { ButtonLink } from '@/components/site/ButtonLink';
import { getService } from '@/content/services';
import { pages, site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(pages.home);

const [LEAD, PUNCH] = site.tagline.split(/(?<=,) /);

/** The four things we build, each shown working. The other four services are linked beside their nearest demo. */
const BUILDS: Array<{ id: string; claim: string; slug: string; also: string; tone: Tone; layout: 'left' | 'right' | 'over' }> = [
  { id: 'ai-agents', claim: 'Agents that do the work and stop to ask', slug: 'ai-agent-development', also: 'ai-integrations', tone: 'paper', layout: 'left' },
  { id: 'automation', claim: 'Work that moves itself, with exceptions sent to you', slug: 'ai-automation', also: 'business-process-automation', tone: 'ink', layout: 'over' },
  { id: 'web-applications', claim: 'Applications people can use on any screen', slug: 'web-application-development', also: 'saas-development', tone: 'quiet', layout: 'right' },
  { id: 'custom-software', claim: 'Software built as a system, not a pile of screens', slug: 'custom-software-development', also: 'technical-consulting', tone: 'white', layout: 'over' },
];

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
        <RunningChart />
      </section>

      <section className="h-stop" id="stop" aria-labelledby="stop-title" {...field('paper')}>
        <Container className="h-stop__grid">
          <div className="h-stop__text">
            <h2 id="stop-title" className="wt-type-display-lg">At 10:42 one invoice stops. You decide.</h2>
            <p className="wt-type-body-lg">Approve it or reject it, and watch what the software does next.</p>
            <p>It reads from and writes to the tools you already use: email, accounting, CRM, help desk, spreadsheets, your own database.</p>
          </div>
          <LiveRun />
        </Container>
      </section>

      {BUILDS.map(({ id, claim, slug, also, tone, layout }) => {
        const Demo = DEMOS[slug];
        return (
          <section key={id} id={id} className="h-section" aria-labelledby={`${id}-title`} {...field(tone)}>
            <Container className="h-section__grid" data-layout={layout}>
              <div className="h-build">
                <h2 id={`${id}-title`} className="wt-type-display-lg">{claim}</h2>
                <ul role="list">
                  {[slug, also].map((s) => (
                    <li key={s}>
                      <Link href={`/services/${s}`}>{getService(s)?.name}</Link>
                      <span>{getService(s)?.summary}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Demo />
            </Container>
          </section>
        );
      })}

      <Band id="control" tone="paper" layout="aside" title="Who is allowed to do what" lead="We write this down with you before we build, and the system holds to it. Every line is logged.">
        <Authority />
      </Band>

      <Band id="approach" tone="quiet" title="Would we use AI for this? Sometimes not.">
        <Chooser />
      </Band>

      <Band id="process" tone="paper" layout="split" title="First conversation to running system" lead="You decide at the end of every stage whether to go on.">
        <Steps
          layout="row"
          items={[
            { title: 'Discover', body: 'We watch the work and agree a measure.' },
            { title: 'Design', body: 'You see screens and limits first.' },
            { title: 'Build', body: 'Small releases you can try.' },
            { title: 'Run', body: 'We monitor it, or hand it over.' },
          ]}
        />
      </Band>

      <CtaBand ask title="Which process would you fix first?" body="You will get a straight view: software, AI or neither." />
    </>
  );
}
