import type { CSSProperties } from 'react';
import Image from 'next/image';
import { slotFor, type PhotoName, type RenderName } from '@/content/media';
import './media.css';

interface PhotoProps {
  name: PhotoName | RenderName;
  /** Rendered width, for choosing the image size. */
  sizes: string;
  /** The part to keep when the space crops the picture, if not the photograph's own. */
  focus?: string;
  /** Above the fold: load at once. */
  priority?: boolean;
  /** Drifts a little against the scroll. For the few full-width pictures only. */
  drift?: boolean;
  /** Empty where the words over the picture already say everything, as in a link. */
  alt?: string;
}

/** A photograph or rendered scene that fills whatever holds it, with no frame. The holder sets the shape. `Media` is the framed kind. */
export function Photo({ name, sizes, focus, priority, drift, alt }: PhotoProps) {
  const { src, alt: described, focus: kept = '50% 50%' } = slotFor(name);
  return (
    <div className="ph" data-drift={drift || undefined} style={{ '--_focus': focus ?? kept } as CSSProperties}>
      <Image src={src} alt={alt ?? described} fill sizes={sizes} preload={priority} />
    </div>
  );
}
