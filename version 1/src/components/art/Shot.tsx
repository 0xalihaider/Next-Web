import { getImageProps } from 'next/image';
import type { WorkItem } from '@/content/work';

/** A concept screen, always shown whole: the upright version on small screens. */
export function Shot({ item, sizes }: { item: WorkItem; sizes: string }) {
  const common = { alt: item.alt, sizes };
  const { props: wide } = getImageProps({ ...common, ...item.image });
  const { props: tall } = getImageProps({ ...common, ...item.phone });
  return (
    <picture className="s-shot">
      <source media="(max-width: 55.99rem)" srcSet={tall.srcSet} sizes={sizes} width={tall.width} height={tall.height} />
      <img {...wide} alt={item.alt} />
    </picture>
  );
}
