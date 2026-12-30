// Renders one social card per page into public/images/og/: the page's title over its own drawing,
// from src/content/figures.json, on the same ground the page opens with.
//   node scripts/generate-og.mjs
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { color, coral, fonts, ink, inline, paper, ROOT } from './brand.mjs';

const OUT = join(ROOT, 'public/images/og');
const figures = JSON.parse(readFileSync(join(ROOT, 'src/content/figures.json'), 'utf8'));
const PAGES = [
  { key: 'home', label: 'AI agents and software for operations teams', title: 'Intelligent systems, built to run.', figure: 'services' },
  { key: 'services', label: 'Services', title: 'Software and AI engineering services', dark: true },
  { key: 'products', label: 'Products', title: 'We build systems to order' },
  { key: 'about', label: 'About', title: 'An engineering company that uses AI where it is the right tool' },
  { key: 'contact', label: 'Contact', title: 'Tell us what is slowing you down' },
];
const DARK = new Set(['ai-automation', 'custom-software-development']);
// Slug, name and headline from the content file, without a TypeScript toolchain.
const source = readFileSync(join(ROOT, 'src/content/services.ts'), 'utf8');
const services = [...source.matchAll(/slug: '([^']+)',\s*name: '([^']+)',[\s\S]*?headline: '([^']+)'/g)].map(([, key, label, title]) => ({ key, label, title, dark: DARK.has(key) }));
if (services.length !== 8) throw new Error(`Expected 8 services, found ${services.length}`);

const card = ({ key, label, title, dark, figure = key }) => {
  const { run, hold } = figures[figure];
  const [ground, line] = dark ? [color('neutral', 900), paper] : [paper, ink];
  const reach = (d) => d.replace(/^M0 /, 'M-900 ').replace(/H240$/, 'H900');
  return `<!doctype html><style>${fonts}
*{margin:0;box-sizing:border-box}
body{position:relative;width:1200px;height:630px;overflow:hidden;background:${ground};color:${line};font-family:Text}
img{position:absolute;left:64px;top:56px;width:190px}
p{position:absolute;right:64px;top:62px;font-size:24px}
h1{position:absolute;left:62px;top:146px;max-width:1040px;font:500 ${title.length > 48 ? 68 : 80}px/1 Display;letter-spacing:-.032em;text-wrap:balance}
svg{position:absolute;left:540px;top:382px;width:400px;height:200px;overflow:visible;fill:none;stroke-width:4}
path{vector-effect:non-scaling-stroke}
</style><img src="${inline(`public/brand/woetech-horizontal-on-${dark ? 'dark' : 'light'}.png`, 'image/png')}"><p>${label}</p><h1>${title}</h1>
<svg viewBox="0 0 240 120" stroke="${line}">${run.map((d) => `<path d="${reach(d)}"/>`).join('')}<path d="${hold}" stroke="${coral}" stroke-width="16"/></svg>`;
};

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const item of [...PAGES, ...services]) {
  await page.setContent(card(item));
  await page.evaluate(() => document.fonts.ready);
  const clear = await page.evaluate(() => document.querySelector('h1').getBoundingClientRect().bottom < 372);
  if (!clear) throw new Error(`${item.key}: the title runs into the drawing`);
  await sharp(await page.screenshot()).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile(join(OUT, `${item.key}.png`));
}
await browser.close();
console.log(`Wrote ${PAGES.length + services.length} social cards to public/images/og`);
