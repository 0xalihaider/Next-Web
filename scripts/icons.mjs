// Builds the icon family from icons8.json: two mask sheets, and the components that show them.
//   npm run icons
// Pictures come from Icons8 while this runs, never while the site does. To add an icon: find its id in the locked
// pack, add it to icons8.json under "site" (the website and what it imports) or "system" (the rest), and run this.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { ROOT } from './brand.mjs';

const CELL = 96; // four times the 24 px the icons are drawn for
const PITCH = 120; // the gap stops a neighbour's edge from showing when a sheet is scaled
const OUT = join(ROOT, 'Design System/src/icons');
const { items } = JSON.parse(readFileSync(join(ROOT, 'icons8.json'), 'utf8')).icons;

async function drawing(name, { id, rotate = 0, flip = false }) {
  const response = await fetch(`https://img.icons8.com/?id=${encodeURIComponent(id)}&format=png&size=${CELL}&color=000000`);
  if (!response.ok) throw new Error(`${name}: ${response.status}`);
  let picture = sharp(Buffer.from(await response.arrayBuffer())).ensureAlpha();
  const { width, height } = await picture.metadata();
  if (width !== CELL || height !== CELL) throw new Error(`${name}: expected ${CELL} px, got ${width} x ${height}`);
  if (flip) picture = sharp(await picture.flop().png().toBuffer());
  if (rotate) {
    const turned = await picture.rotate(rotate, { background: '#0000' }).png().toBuffer();
    const size = (await sharp(turned).metadata()).width;
    const edge = Math.floor((size - CELL) / 2);
    picture = sharp(turned).extract({ left: edge, top: edge, width: CELL, height: CELL });
  }
  return picture.png().toBuffer();
}

mkdirSync(OUT, { recursive: true });
const sheets = {};
for (const sheet of ['site', 'system']) {
  const names = Object.keys(items).filter((n) => items[n].sheet === sheet);
  const cells = await Promise.all(names.map((n) => drawing(n, items[n])));
  const width = (names.length - 1) * PITCH + CELL;
  const { size } = await sharp({ create: { width, height: CELL, channels: 4, background: '#0000' } })
    .composite(cells.map((input, i) => ({ input, left: i * PITCH, top: 0 })))
    .png({ palette: true, colours: 16, compressionLevel: 9, effort: 10 })
    .toFile(join(OUT, `${sheet}.png`));
  sheets[sheet] = { names, width };
  console.log(`${sheet}: ${names.length} icons, ${(size / 1024).toFixed(1)} KB`);
}

const at = (i, width) => Number(((i * PITCH * 100) / (width - CELL)).toFixed(4));
writeFileSync(join(OUT, 'index.ts'), `// Written by scripts/icons.mjs from icons8.json. Do not edit: change that file and run \`npm run icons\`.
import { icon } from './icon';

export type { IconComponent, IconProps } from './icon';

${Object.entries(sheets).map(([sheet, { names, width }]) => names.map((n, i) => `export const ${n} = icon('${sheet}', ${at(i, width)});`).join('\n')).join('\n\n')}
`);
writeFileSync(join(OUT, 'sheets.css'), `/* Written by scripts/icons.mjs. A sheet is downloaded only on a page that shows one of its icons. */
@layer components {
${Object.entries(sheets).map(([sheet, { width }]) => `  .wt-icon[data-sheet='${sheet}'] { mask-image: url('./${sheet}.png'); mask-size: ${Number(((width * 100) / CELL).toFixed(4))}% 100%; }`).join('\n')}
}
`);
