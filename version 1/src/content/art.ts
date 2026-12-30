/** A picture in public/images with its size, so space is reserved before it loads. */
export interface ArtImage {
  src: string;
  width: number;
  height: number;
}

/** Social card for a page path: /images/og/<last segment>.png, or home.png for the root. */
export const ogImagePath = (path: string) => `/images/og/${path === '/' ? 'home' : path.split('/').pop()}.png`;
