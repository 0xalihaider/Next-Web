import photos from './photos.json';
import renders from './renders.json';

/**
 * Every picture and video on the site. Used by `Media` and `Photo`.
 *
 * `photos` are licensed photographs with one grade. photos.json also records where each came from, its licence and how
 * it was cropped and graded; `npm run photos` makes the files. `media` below lists WOETECH's own footage, which has to
 * be supplied. No page may say or suggest that a licensed photograph shows WOETECH's people, offices, clients or work.
 *
 * To publish an asset: put the file (for a video also its poster and captions) in `public` at the paths
 * below, correct `width`, `height` and `alt` if the real thing differs, and set `ready: true`.
 * Until then nothing requests the file: service pages leave it out, products shows a photograph (`until`).
 * `renders` lists the home opening visuals. An entry with `src` uses that supplied asset; otherwise `npm run renders`
 * creates it. The intended image for each entry is in MEDIA_ASSET_PLAN.md.
 */
interface Base {
  ready: boolean;
  src: string;
  /** Size of the file in pixels. It also sets the proportions of the space on the page. */
  width: number;
  height: number;
  /** Short name of what is shown. Appears on the placeholder. */
  title: string;
  /** Describes the picture or video to people who cannot see it. */
  alt: string;
  /** The part to keep when the space crops the picture, as a CSS object-position. */
  focus?: string;
}
export interface VideoSlot extends Base {
  kind: 'video';
  poster: string;
  /** WebVTT. A silent recording still needs a file that says what happens. */
  captions: string;
}
export interface ImageSlot extends Base {
  kind: 'screenshot' | 'photo';
}
export type MediaSlot = VideoSlot | ImageSlot;

const video = (name: string, title: string, alt: string): VideoSlot => ({
  kind: 'video', ready: false, title, alt, width: 1920, height: 1080,
  src: `/media/${name}.mp4`, poster: `/media/${name}-poster.webp`, captions: `/media/${name}.vtt`,
});
const image = (kind: ImageSlot['kind'], name: string, [width, height]: [number, number], title: string, alt: string): ImageSlot => ({
  kind, ready: false, title, alt, width, height, src: `/media/${name}.webp`,
});

export const media = {
  'ai-agent': video('ai-agent', 'An agent handling a request', 'An AI agent reads a request, prepares an action and waits for a person to approve it'),
  'ai-automation': video('ai-automation', 'From document to checked record', 'A document is read, checked and passed to the next system'),
  'process-automation': video('process-automation', 'An approval, start to finish', 'A request is submitted, routed, approved and recorded'),
  'ai-integration': video('ai-integration', 'AI inside an existing tool', 'An AI feature used inside business software, with its sources shown'),
  'custom-software': image('screenshot', 'custom-software', [1600, 1000], 'An internal system in use', 'Main screen of an internal system built by WOETECH'),
  'web-app-desktop': image('screenshot', 'web-app-desktop', [1600, 1000], 'On a desktop', 'A web application built by WOETECH, on a desktop screen'),
  'web-app-phone': image('screenshot', 'web-app-phone', [780, 1560], 'On a phone', 'The same web application on a phone'),
  'saas-product': image('screenshot', 'saas-product', [1600, 1000], 'A product and its admin', 'Admin screen of a SaaS product built by WOETECH'),
  'about-team': image('photo', 'about-team', [2400, 1200], 'The people who build it', 'The WOETECH team at work'),
} satisfies Record<string, MediaSlot>;

export type PhotoName = keyof typeof photos;
export type RenderName = keyof typeof renders;
export type MediaName = keyof typeof media | PhotoName | RenderName;

export function slotFor(name: MediaName): MediaSlot {
  if (name in media) return media[name as keyof typeof media];
  const drawn = name in renders;
  const { alt, width, height, focus, src }: { alt: string; width: number; height: number; focus?: string; src?: string } = drawn ? renders[name as RenderName] : photos[name as PhotoName];
  return { kind: 'photo', ready: true, src: src ?? `/images/${drawn ? 'renders' : 'photos'}/woetech-${name}.webp`, title: alt, alt, width, height, focus };
}
