import { Band } from '@/components/sections/Band';
import { CtaBand } from '@/components/sections/CtaBand';
import type { Tone } from '@/components/sections/field';
import { PageIntro } from '@/components/sections/PageIntro';
import { ServiceIndex } from '@/components/sections/ServiceIndex';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { getService } from '@/content/services';
import { pages } from '@/content/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(pages.services);

const groups: Array<{ id: string; title: string; lead: string; tone: Tone; slugs: string[] }> = [
  { id: 'ai', title: 'Agents and automation', lead: 'Work that involves reading, deciding and passing things on.', tone: 'paper', slugs: ['ai-agent-development', 'ai-automation', 'business-process-automation', 'ai-integrations'] },
  { id: 'software', title: 'Software and products', lead: 'A system that does not exist yet.', tone: 'white', slugs: ['custom-software-development', 'web-application-development', 'saas-development'] },
  { id: 'advice', title: 'Advice before you build', lead: 'When the question is what to do at all.', tone: 'paper', slugs: ['technical-consulting'] },
];

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        figure="services"
        layout="across"
        tone="ink"
        title="Software and AI engineering services"
        lead="Start with the problem you recognise. If you are unsure which of these you need, that is a normal place to begin."
        breadcrumbs={<Breadcrumbs trail={[{ name: 'Services', path: '/services' }]} />}
      />
      {groups.map(({ id, title, lead, tone, slugs }) => (
        <Band key={id} id={id} title={title} lead={lead} tone={tone} layout="aside">
          <ServiceIndex symptoms items={slugs.flatMap((slug) => getService(slug) ?? [])} />
        </Band>
      ))}
      <CtaBand title="Not sure where it fits?" body="Describe the problem and we will suggest where to start." />
    </>
  );
}
