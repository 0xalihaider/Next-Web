import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@ds/components/layout/Container';
import '@ds/components/actions/actions.css';
import { DEMOS } from '@/components/demos';
import { Diagram } from '@/components/diagrams/Diagram';
import { ServiceScene } from '@/components/scenes';
import { Anatomy } from '@/components/sections/Anatomy';
import { Band } from '@/components/sections/Band';
import { Compare } from '@/components/sections/Compare';
import { CtaBand } from '@/components/sections/CtaBand';
import { Faq } from '@/components/sections/Faq';
import type { Tone } from '@/components/sections/field';
import { Steps } from '@/components/sections/Lists';
import { PageIntro } from '@/components/sections/PageIntro';
import { ServiceIndex } from '@/components/sections/ServiceIndex';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { ButtonLink } from '@/components/site/ButtonLink';
import { JsonLd } from '@/components/site/JsonLd';
import { getService, services } from '@/content/services';
import { faqSchema, pageMetadata, serviceSchema } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/services/[slug]'>): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({ path: `/services/${service.slug}`, title: service.metaTitle, description: service.metaDescription });
}

/**
 * How each service page looks: the ground and shape of its opening, whether you meet the working
 * example or the problem first, and how its parts are laid out. No two pages share a combination.
 */
interface Look { tone: Tone; layout: 'beside' | 'across'; first: 'example' | 'problem'; builds: 'rows' | 'columns' }
const LOOKS: Record<string, Look> = {
  'ai-agent-development': { tone: 'paper', layout: 'beside', first: 'example', builds: 'rows' },
  'ai-automation': { tone: 'ink', layout: 'across', first: 'problem', builds: 'columns' },
  'business-process-automation': { tone: 'quiet', layout: 'beside', first: 'problem', builds: 'rows' },
  'ai-integrations': { tone: 'white', layout: 'across', first: 'example', builds: 'columns' },
  'custom-software-development': { tone: 'ink', layout: 'beside', first: 'example', builds: 'rows' },
  'web-application-development': { tone: 'paper', layout: 'beside', first: 'problem', builds: 'columns' },
  'saas-development': { tone: 'quiet', layout: 'across', first: 'example', builds: 'rows' },
  'technical-consulting': { tone: 'coral', layout: 'beside', first: 'problem', builds: 'columns' },
};

export default async function ServicePage({ params }: PageProps<'/services/[slug]'>) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const { tone, layout, first, builds } = LOOKS[service.slug];
  const Demo = DEMOS[service.slug];
  const related = service.related.flatMap((slug) => getService(slug) ?? []);

  const example = (
    <section key="example" className="s-example" aria-label="Example" data-field="paper">
      <Container>{Demo ? <Demo /> : <ServiceScene slug={service.slug} />}</Container>
    </section>
  );
  const problem = (
    <Band key="problem" id="problem" tone={first === 'problem' ? 'white' : 'quiet'} title={service.problem.title} lead={service.problem.lede} layout="split">
      <Compare {...service.problem} />
    </Band>
  );

  return (
    <>
      <PageIntro
        figure={service.slug}
        tone={tone}
        layout={layout}
        title={service.headline}
        lead={service.intro}
        breadcrumbs={<Breadcrumbs trail={[{ name: 'Services', path: '/services' }, { name: service.name, path: `/services/${service.slug}` }]} />}
      >
        <ButtonLink href="/contact" variant="signal">Discuss your project</ButtonLink>
        <ButtonLink href="#how-it-works">See how it works</ButtonLink>
      </PageIntro>

      {first === 'example' ? [example, problem] : [problem, example]}

      <Band id="what-we-build" title={service.builds.title} layout={builds === 'rows' ? 'aside' : undefined}>
        <Anatomy items={service.builds.items} layout={builds} />
      </Band>

      <Band id="design" tone={tone === 'ink' ? 'quiet' : 'ink'} title="How the pieces connect">
        <Diagram spec={service.diagram} />
      </Band>

      <Band id="how-it-works" title="How it works" lead="In this order, with a decision for you between stages." layout="split">
        <Steps items={service.steps} layout="row" />
      </Band>

      <section className="s-band" data-field="white">
        <Container className="s-duo">
          <div id="handover">
            <h2 className="wt-type-h2">What we hand over</h2>
            <ul className="s-handover" role="list">
              {service.handover.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div id="questions">
            <h2 className="wt-type-h2">Common questions</h2>
            <Faq items={service.faqs} />
          </div>
        </Container>
      </section>

      <Band id="related" title="Related services" layout="aside">
        <div>
          <ServiceIndex items={related} />
          <p className="s-links">
            <Link className="wt-link" href="/services">See all services</Link>
          </p>
        </div>
      </Band>

      <CtaBand title="Bring us the awkward process" body="Tell us what it involves and where it breaks. We will tell you what we would build, and what we would not." />
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={faqSchema(service.faqs)} />
    </>
  );
}
