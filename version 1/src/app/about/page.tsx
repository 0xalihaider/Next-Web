import { Band } from '@/components/sections/Band';
import { CtaBand } from '@/components/sections/CtaBand';
import { CheckList, Steps } from '@/components/sections/Lists';
import { PageIntro } from '@/components/sections/PageIntro';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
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

/** Each principle beside the thing it produces. */
const PRINCIPLES: Array<{ title: string; text: string; show: Array<[string, string]> }> = [
  { title: 'Intelligent engineering', text: 'AI where it beats a rule, rules where they beat AI, with the reason written down.', show: [['Total over limit', 'Rule'], ['Read a free-text email', 'Model'], ['Release a payment', 'Person']] },
  { title: 'Exceptional experiences', text: 'Clear states, honest labels on AI output, speed on ordinary devices.', show: [['Invoice agent', 'Running'], ['Refund request', 'Waiting'], ['Draft reply', 'Generated, check it']] },
  { title: 'Real business impact', text: 'We agree what to measure before we build, and compare against it afterwards.', show: [['Measure', 'Time per item'], ['Before the build', 'Recorded'], ['After release', 'Compared']] },
  { title: 'Plain dealing', text: 'Scope, cost and risk stated directly, including when you do not need us.', show: [['In scope', 'Invoice intake'], ['Left alone', 'Payroll'], ['Open risk', 'Scan quality']] },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        figure="about"
        layout="across"
        title="An engineering company that uses AI where it is the right tool"
        lead="WOETECH designs, builds and operates AI agents, workflow automation and custom software for businesses."
        breadcrumbs={<Breadcrumbs trail={[{ name: 'About', path: '/about' }]} />}
      />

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

      <Band id="values" title="What we hold ourselves to">
        <ul className="s-principles" role="list">
          {PRINCIPLES.map(({ title, text, show }) => (
            <li key={title}>
              <h3 className="wt-type-h2">{title}</h3>
              <p>{text}</p>
              <dl aria-label={`Illustration: ${title.toLowerCase()}`}>
                {show.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </li>
          ))}
        </ul>
        <p className="s-note">The small tables are illustrations with fictional data.</p>
      </Band>

      <Band id="quality" tone="white" layout="aside" title="Quality standards" lead="What a system is expected to have before we call it finished.">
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
      </Band>

      <Band id="method" title="How we work">
        <Steps
          layout="row"
          items={[
            { title: 'Listen to the people doing the work', body: 'The process on paper and in practice rarely match.' },
            { title: 'Put it in writing', body: 'Scope, boundaries and measures, in a document you can challenge.' },
            { title: 'Show working software early', body: 'You react to something real instead of a slide.' },
            { title: 'Stay responsible after release', body: 'We watch how it behaves and fix what we find, or hand over with notes.' },
          ]}
        />
      </Band>

      <CtaBand title="Work with people who ask how it fails" body="Tell us about the system you need and what it must never get wrong." />
    </>
  );
}
