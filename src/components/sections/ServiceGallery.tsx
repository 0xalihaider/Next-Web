import Link from 'next/link';
import { ArrowRight } from '@ds/icons';
import { Photo } from '@/components/media/Photo';
import type { PhotoName } from '@/content/media';
import { getService } from '@/content/services';
import { Carousel } from './Carousel';

/** The four core services. Each picture shows software, and is one the site already uses. */
const CARDS: Array<[slug: string, picture: PhotoName, focus: string]> = [
  ['ai-agent-development', 'code-and-documentation', '34% 50%'],
  ['ai-automation', 'lit-screen', '56% 50%'],
  ['web-application-development', 'app-in-hand', '40% 50%'],
  ['custom-software-development', 'writing-software', '20% 50%'],
];
const ALSO = ['ai-integrations', 'business-process-automation', 'saas-development', 'technical-consulting'];

/** Four large cards to move through, then the other services as plain links, so all eight appear once. The whole card is one link. */
export function ServiceGallery() {
  return (
    <>
      <Carousel label="Core services">
        {CARDS.map(([slug, picture, focus]) => {
          const service = getService(slug);
          return (
            <li key={slug} className="h-card" data-theme="dark">
              <div className="h-card__picture"><Photo name={picture} focus={focus} sizes="(min-width: 64rem) 29vw, (min-width: 48rem) 42vw, 82vw" alt="" /></div>
              <div className="h-card__words">
                <h3><Link href={`/services/${slug}`} draggable={false}>{service?.name}</Link></h3>
                <p>{service?.summary}</p>
                <ArrowRight aria-hidden="true" />
              </div>
            </li>
          );
        })}
      </Carousel>
      <ul className="h-also" role="list" aria-label="More services">
        {ALSO.map((slug) => (
          <li key={slug}>
            <Link href={`/services/${slug}`}>{getService(slug)?.name}</Link>
            <ArrowRight aria-hidden="true" />
          </li>
        ))}
      </ul>
    </>
  );
}
