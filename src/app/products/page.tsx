import { Media } from '@/components/media/Media';
import { Band } from '@/components/sections/Band';
import { CtaBand } from '@/components/sections/CtaBand';
import type { Tone } from '@/components/sections/field';
import { Steps } from '@/components/sections/Lists';
import { PageIntro } from '@/components/sections/PageIntro';
import { Showcase } from '@/components/sections/Showcase';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { pages } from '@/content/site';
import { systemKinds } from '@/content/systems';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(pages.products);

const VISUALS = [<Media key="a" name="ai-automation" until="checking-the-work" />, <Media key="b" name="custom-software" until="writing-software" />, <Media key="c" name="saas-product" until="designing-the-product" />];
const TONES: Tone[] = ['white', 'ink', 'paper'];

export default function ProductsPage() {
  return (
    <>
      <PageIntro
        title="We build systems to order"
        lead="WOETECH does not sell a packaged product today. These are the three kinds of system we build for the organisation that will run them."
        breadcrumbs={<Breadcrumbs trail={[{ name: 'Products', path: '/products' }]} />}
      >
        <nav className="s-jump" aria-label="Kinds of system">
          {systemKinds.map((k) => <a key={k.id} href={`#${k.id}`}>{k.name}</a>)}
        </nav>
      </PageIntro>
      {systemKinds.map((kind, i) => (
        <Showcase key={kind.id} kind={kind} visual={VISUALS[i]} flip={i % 2 === 1} tone={TONES[i]} />
      ))}
      <Band id="scoping" tone="white" title="How a build is scoped" lead="You see what you are buying before you commit to it." layout="split">
        <Steps
          layout="row"
          items={[
            { title: 'Short discovery', body: 'We study the process or idea and the systems around it.' },
            { title: 'Written scope', body: 'What the first release does, what it leaves out, the risks and what it costs.' },
            { title: 'Your decision', body: 'Build it with us, take the scope elsewhere or stop. Each is a reasonable outcome.' },
          ]}
        />
      </Band>
      <CtaBand title="Have a system in mind?" body="Tell us who would use it and what they need to get done." />
    </>
  );
}
