// Photographs for the site. Fetches the originals in src/content/photos.json from the page of the library that licenses
// them, crops and grades them (scripts/photos/grade.py: Python 3 with Pillow and NumPy) and writes
// public/images/photos/woetech-<name>.webp. Originals are kept in .photo-originals/, which is not part of the site.
//   npm run photos            all of them
//   npm run photos -- <name>  only that one
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { ROOT, ground, paper, wine } from './brand.mjs';

const OUT = join(ROOT, 'public/images/photos');
const ORIGINALS = join(ROOT, '.photo-originals');
const photos = JSON.parse(readFileSync(join(ROOT, 'src/content/photos.json'), 'utf8'));
const names = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(photos);

/** The design system keeps colours as oklch(L C H); pixels need sRGB. */
const hex = (oklch) => {
  const [L, C, H] = oklch.match(/[\d.]+/g).map(Number);
  const [a, b] = [C * Math.cos((H * Math.PI) / 180), C * Math.sin((H * Math.PI) / 180)];
  const [l, m, s] = [L + 0.3963377774 * a + 0.2158037573 * b, L - 0.1055613458 * a - 0.0638541728 * b, L - 0.0894841775 * a - 1.291485548 * b].map((v) => v ** 3);
  return `#${[4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]
    .map((v) => Math.round(Math.min(255, Math.max(0, 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)))).toString(16).padStart(2, '0')).join('')}`;
};

mkdirSync(OUT, { recursive: true });
mkdirSync(ORIGINALS, { recursive: true });
const work = mkdtempSync(join(tmpdir(), 'woetech-photos-'));
try {
  const jobs = await Promise.all(names.map(async (name) => {
    const { source, edit, width, height } = photos[name];
    const original = join(ORIGINALS, `${name}.jpg`);
    if (!existsSync(original)) {
      const response = await fetch(source.file);
      if (!response.ok) throw new Error(`${name}: ${response.status} from ${source.file}`);
      writeFileSync(original, Buffer.from(await response.arrayBuffer()));
    }
    return { name, width, height, ...edit, source: original, out: join(work, `${name}.png`) };
  }));
  execFileSync('python3', [join(ROOT, 'scripts/photos/grade.py')], { input: JSON.stringify({ colours: [ground, paper, wine].map(hex), photos: jobs }), env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' }, stdio: ['pipe', 'inherit', 'inherit'] });
  await Promise.all(jobs.map(async ({ name, out }) => {
    const file = join(OUT, `woetech-${name}.webp`);
    await sharp(out).webp({ quality: 84, effort: 5 }).toFile(file);
    console.log(name, `${photos[name].width}x${photos[name].height}`, `${Math.round(statSync(file).size / 1024)} KB`);
  }));
} finally {
  rmSync(work, { recursive: true, force: true });
}
