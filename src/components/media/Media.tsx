import type { CSSProperties } from 'react';
import Image from 'next/image';
import { AppWindow, Camera, Play } from '@ds/icons';
import '@ds/components/content/frame.css';
import { slotFor, type MediaName, type PhotoName } from '@/content/media';
import { MediaVideo } from './MediaVideo';
import './media.css';

const KINDS = {
  video: { Icon: Play, soon: 'Video coming soon' },
  screenshot: { Icon: AppWindow, soon: 'Screenshot coming soon' },
  photo: { Icon: Camera, soon: 'Photograph coming soon' },
};

interface MediaProps {
  name: MediaName;
  /** Photograph to show until the asset is supplied, where a placeholder would leave the page looking unfinished. */
  until?: PhotoName;
  caption?: string;
  /** Proportions of the space, such as '4 / 3', when they should differ from the file's. The picture is cropped to fit. */
  ratio?: string;
  /** Rendered width, for choosing the image size. */
  sizes?: string;
  /**
   * Above the fold: load at once. Not a preload: someone arriving from the home page may hold a larger copy of the
   * same picture, which the browser uses instead, and the preloaded one would be downloaded for nothing.
   * React preloads eager pictures by itself unless they sit in a <picture>, which is why this one does.
   */
  priority?: boolean;
}

/** One real image or video, or a branded placeholder in the same space until `ready` is set in content/media.ts. */
export function Media({ name, until, caption, ratio, sizes = '(min-width: 64rem) 56rem, 100vw', priority }: MediaProps) {
  const wanted = slotFor(name);
  const slot = until && !wanted.ready ? slotFor(until) : wanted;
  const { Icon, soon } = KINDS[slot.kind];
  const box = { '--_ratio': ratio ?? `${slot.width} / ${slot.height}` } as CSSProperties;
  return (
    <figure className="md" data-kind={slot.kind} data-wide={slot.width / slot.height > 1.9 || undefined}>
      {!slot.ready ? (
        <div className="wt-frame md__soon" style={box} data-theme={slot.kind === 'video' ? 'dark' : undefined}>
          <span className="md__mark" aria-hidden="true"><Icon /></span>
          <p><b>{slot.title}</b><span>{soon}</span></p>
        </div>
      ) : (
        <div className="wt-frame" style={box}>
          {slot.kind === 'video' ? (
            <MediaVideo src={slot.src} poster={slot.poster} captions={slot.captions} label={slot.alt} title={slot.title} focus={slot.focus} />
          ) : (
            <picture>
              <Image src={slot.src} alt={slot.alt} width={slot.width} height={slot.height} sizes={sizes} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} style={{ objectPosition: slot.focus }} />
            </picture>
          )}
        </div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** One application on two screens. */
export function Screens() {
  return (
    <div className="md-screens">
      <Media name="web-app-desktop" sizes="(min-width: 64rem) 48rem, 78vw" />
      <Media name="web-app-phone" sizes="(min-width: 64rem) 13rem, 22vw" />
    </div>
  );
}
