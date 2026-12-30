import { Media } from '@/components/media/Media';
import { Band } from '@/components/sections/Band';
import { CtaBand } from '@/components/sections/CtaBand';
import { PageIntro } from '@/components/sections/PageIntro';
import { ServiceIndex } from '@/components/sections/ServiceIndex';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { serviceGroups } from '@/content/services';
import { pages } from '@/content/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(pages.services);

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        tone="ink"
        media={<Media name="lit-screen" sizes="(min-width: 90rem) 42rem, (min-width: 64rem) 48vw, 100vw" priority />}
        title="Software and AI engineering services"
        lead="Start with the problem you recognise. If you are unsure which of these you need, that is a normal place to begin."
        breadcrumbs={<Breadcrumbs trail={[{ name: 'Services', path: '/services' }]} />}
      />
      {/* One ground throughout: three groups of one list, not three sections. */}
      {serviceGroups.map(({ id, title, lead, services }) => (
        <Band key={id} id={id} title={title} lead={lead} tone="white" layout="aside">
          <ServiceIndex symptoms items={services} />
        </Band>
      ))}
      <CtaBand title="Not sure where it fits?" body="Describe the problem and we will suggest where to start." />
    </>
  );
}
