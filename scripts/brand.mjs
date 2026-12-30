// Shared by the image scripts: colours and fonts read from the design system, so pictures cannot drift from the site.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tokens = JSON.parse(readFileSync(join(ROOT, 'Design System/tokens/tokens.json'), 'utf8')).primitive.color;
export const color = (ramp, step) => tokens[ramp][step].$value;
export const inline = (rel, type) => `data:${type};base64,${readFileSync(join(ROOT, rel)).toString('base64')}`;
const face = (family, pkg) => `@font-face{font-family:${family};src:url(${inline(`node_modules/@fontsource-variable/${pkg}/files/${pkg}-latin-wght-normal.woff2`, 'font/woff2')}) format('woff2');font-weight:300 800}`;
export const fonts = `${face('Display', 'funnel-display')}${face('Text', 'funnel-sans')}`;
/** The page's dark ground, so a photograph's shadows meet it without a seam. */
export const ground = color('neutral', 900);
export const ink = color('neutral', 950);
export const paper = color('neutral', 50);
export const coral = color('signal', 500);
/** Light in the photographs that was blue or purple. */
export const wine = color('signal', 700);
