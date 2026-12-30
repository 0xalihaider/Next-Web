import Link from 'next/link';
import { ArrowRight } from '@ds/icons';
import { AboutFigure } from '@/components/figure/AboutFigure';
import { Media } from '@/components/media/Media';
import { Band } from '@/components/sections/Band';
import { CtaBand } from '@/components/sections/CtaBand';
import { CheckList } from '@/components/sections/Lists';
import { PageIntro } from '@/components/sections/PageIntro';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { media } from '@/content/media';
import { pages } from '@/content/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(pages.about);

/** `person`: the event ends with someone deciding, so the row carries a coral stop. */
const MONDAY = [
  { time: '08:12', what: 'An attachment arrives malformed', response: 'Set aside for a person, with the reason', person: true },
  { time: '09:40', what: 'The accounting API times out', response: 'Retried, then raised if it keeps failing', person: false },
  { time: '11:05', what: 'The usual approver is on leave', response: 'Routed to the named deputy', person: true },
  { time: '14:30', what: 'A payment is over the limit', response: 'Held until someone approves it', person: true },
];

const PRINCIPLES = [
  { title: 'Intelligent engineering', text: 'AI where it beats a rule, rules where they beat AI, with the reason written down.' },
  { title: 'Exceptional experiences', text: 'Clear states, honest labels on AI output, speed on ordinary devices.' },
  { title: 'Real business impact', text: 'We agree what to measure before we build, and compare against it afterwards.' },
  { title: 'Plain dealing', text: 'Scope, cost and risk stated directly, including when you do not need us.' },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        figure={<AboutFigure />}
        title="An engineering company that uses AI where it is the right tool"
        lead="WOETECH designs, builds and operates AI agents, workflow automation and custom software for businesses."
        breadcrumbs={<Breadcrumbs trail={[{ name: 'About', path: '/about' }]} />}
      />

      <Band id="values" tone="white" title="What we hold ourselves to">
        {media['about-team'].ready && <div className="s-team"><Media name="about-team" sizes="(min-width: 90rem) 86rem, 100vw" /></div>}
        <ul className="s-principles" role="list">
          {PRINCIPLES.map(({ title, text }) => (
            <li key={title}>
              <h3 className="wt-type-h2">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band id="philosophy" tone="ink" layout="split" title="Built for an ordinary Monday" lead="A demo shows something working once. We spend the effort on what happens when it does not.">
        <ol className="s-monday" role="list" aria-label="An illustrative day in a running system">
          {MONDAY.map(({ time, what, response, person }) => (
            <li key={time} data-person={person || undefined}>
              <span className="s-monday__time">{time}</span>
              <span className="s-monday__what">{what}</span>
              <span>{response}</span>
            </li>
          ))}
        </ol>
        <p className="s-aftermath">An illustrative day. We prefer boring, well understood technology. Anything unusual has to earn its place, because someone will have to maintain it.</p>
      </Band>

      <Band id="quality" layout="aside" title="Quality standards" lead="What a system is expected to have before we call it finished.">
        <div>
          <CheckList
            items={[
              'Automated tests on the rules that handle money, access and data',
              'Human approval on actions that are costly or hard to reverse',
              'Logs that explain what happened and why',
              'Interfaces built to WCAG 2.2 AA',
              'Loading, empty and error states designed, not left to chance',
              'Documentation another engineer can work from',
            ]}
          />
          <p className="s-quality__next"><Link className="s-next" href="/#process">How a project runs, stage by stage <ArrowRight aria-hidden="true" /></Link></p>
        </div>
      </Band>

      <CtaBand title="Work with people who ask how it fails" body="Tell us about the system you need and what it must never get wrong." />
    </>
  );
}
