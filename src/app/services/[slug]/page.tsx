import type { Metadata } from 'next';
import type { ComponentProps, ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from '@ds/icons';
import { Container } from '@ds/components/layout/Container';
import '@ds/components/actions/actions.css';
import { ServiceDrawing } from '@/components/grid/ServiceDrawing';
import { Media, Screens } from '@/components/media/Media';
import { Anatomy } from '@/components/sections/Anatomy';
import { Authority } from '@/components/sections/Authority';
import { Band } from '@/components/sections/Band';
import { BeforeAfter } from '@/components/sections/BeforeAfter';
import { Compare } from '@/components/sections/Compare';
import { CtaBand } from '@/components/sections/CtaBand';
import { Faq } from '@/components/sections/Faq';
import { field } from '@/components/sections/field';
import { Steps } from '@/components/sections/Lists';
import { PageIntro } from '@/components/sections/PageIntro';
import { ServiceIndex } from '@/components/sections/ServiceIndex';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { ButtonLink } from '@/components/site/ButtonLink';
import { JsonLd } from '@/components/site/JsonLd';
import { media, type PhotoName } from '@/content/media';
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
 * All eight pages share one order: opening, problem, what goes into it, one example, how it works, what is handed
 * over with common questions, related services, closing question. What differs is the content, the picture, and
 * anything of ours that shows the example better than words. `demo` is the place kept for a recording or screenshot:
 * it appears with the example once the file is supplied, and the page is complete without it.
 */
const PICTURES: Record<string, { opening: PhotoName; example?: ReactNode; /** The example sits beside its heading. */ aside?: boolean; drawing?: ComponentProps<typeof ServiceDrawing>['of']; demo?: keyof typeof media }> = {
  'ai-agent-development': { opening: 'checking-the-work', example: <Authority />, demo: 'ai-agent' },
  'ai-automation': { opening: 'two-machines', drawing: 'automation', demo: 'ai-automation' },
  'business-process-automation': { opening: 'one-entry', demo: 'process-automation' },
  'ai-integrations': { opening: 'code-and-documentation', drawing: 'integrations', demo: 'ai-integration' },
  'custom-software-development': { opening: 'writing-software', example: <Media name="engineers-reviewing" ratio="4 / 3" />, aside: true, drawing: 'software', demo: 'custom-software' },
  'web-application-development': { opening: 'app-in-hand', drawing: 'applications', demo: 'web-app-desktop' },
  'saas-development': { opening: 'designing-the-product', drawing: 'saas', demo: 'saas-product' },
  'technical-consulting': { opening: 'drawing-the-plan' },
};

export default async function ServicePage({ params }: PageProps<'/services/[slug]'>) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const { opening, example, aside, drawing, demo } = PICTURES[service.slug];
  const { title, lead, before, after, items } = service.example;
  const related = service.related.flatMap((slug) => getService(slug) ?? []);

  return (
    <>
      <PageIntro
        tone="ink"
        media={<Media name={opening} ratio="4 / 3" sizes="(min-width: 90rem) 42rem, (min-width: 64rem) 48vw, 100vw" priority />}
        title={service.headline}
        lead={service.intro}
        breadcrumbs={<Breadcrumbs trail={[{ name: 'Services', path: '/services' }, { name: service.name, path: `/services/${service.slug}` }]} />}
      >
        <ButtonLink href="/contact" variant="signal">Discuss your project</ButtonLink>
        <ButtonLink href="#how-it-works">See how it works</ButtonLink>
      </PageIntro>

      <Band id="problem" tone="white" title={service.problem.title} lead={service.problem.lede} layout="split">
        <Compare {...service.problem} />
      </Band>

      <Band id="what-we-build" title={service.builds.title} layout="aside">
        <Anatomy items={service.builds.items} />
      </Band>

      <Band id="example" tone="ink" title={title} lead={lead} layout={aside ? 'aside' : 'split'}>
        <div>
          {before && after && <BeforeAfter before={before} after={after} />}
          {items && <Anatomy items={items} layout="columns" />}
          {example}
          {drawing && <ServiceDrawing of={drawing} />}
          {demo && media[demo].ready && <div className="s-demo">{demo === 'web-app-desktop' ? <Screens /> : <Media name={demo} sizes="(min-width: 90rem) 86rem, 100vw" />}</div>}
        </div>
      </Band>

      <Band id="how-it-works" title="How it works" lead="In this order, with a decision for you between stages.">
        <Steps items={service.steps} layout="row" />
      </Band>

      <section className="s-band" {...field('white')}>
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

      <section className="s-related" aria-labelledby="related-title" {...field('paper')}>
        <Container>
          <div className="s-related__head">
            <h2 id="related-title" className="wt-type-h2">Related services</h2>
            <Link className="s-next" href="/services">See all services <ArrowRight aria-hidden="true" /></Link>
          </div>
          <ServiceIndex items={related} layout="columns" />
        </Container>
      </section>

      <CtaBand {...service.ask} />
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={faqSchema(service.faqs)} />
    </>
  );
}
