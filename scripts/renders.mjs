// Render the home opening visuals without a supplied `src`: model, light, render, develop and compress them locally.
//   BPY_PYTHON=/path/to/python npm run renders                 all of them (allow several minutes each)
//   BPY_PYTHON=/path/to/python npm run renders -- hero agents  only those
// BPY_PYTHON is a Python with Blender's module, NumPy and Pillow (`pip install bpy numpy pillow`). Nothing is sent anywhere.
// SCALE=0.3 SAMPLES=24 gives a quick look; OUT=folder keeps it away from the site; KEEP=folder keeps the raw renders.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { ROOT } from './brand.mjs';

const { SCALE = '1', SAMPLES = '160', KEEP } = process.env;
const OUT = process.env.OUT ?? join(ROOT, 'public/images/renders');
const scenes = JSON.parse(readFileSync(join(ROOT, 'src/content/renders.json'), 'utf8'));
const requestedNames = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(scenes);
const names = requestedNames.filter((name) => !scenes[name].src);

if (!names.length) {
  console.log('All requested scenes use supplied images; nothing to render.');
  process.exit(0);
}

const python = process.env.BPY_PYTHON;
if (!python) throw new Error('Set BPY_PYTHON to a Python that has bpy, numpy and pillow.');

mkdirSync(OUT, { recursive: true });
const work = KEEP ?? mkdtempSync(join(tmpdir(), 'woetech-renders-'));
mkdirSync(work, { recursive: true });
try {
  const env = { ...process.env, PYTHONDONTWRITEBYTECODE: '1' };
  const missing = names.filter((n) => !KEEP || !existsSync(join(work, `${n}.npy`)));
  if (missing.length) execFileSync(python, [join(ROOT, 'scripts/renders/scenes.py'), work, SCALE, SAMPLES, ...missing], { env, stdio: ['ignore', 'ignore', 'inherit'] });
  const jobs = names.map((name) => ({ name, source: join(work, `${name}.npy`), out: join(work, `${name}.png`), width: Math.round(scenes[name].width * SCALE), height: Math.round(scenes[name].height * SCALE) }));
  // Neutral 950, the design system's darkest ground in use.
  execFileSync(python, [join(ROOT, 'scripts/renders/finish.py')], { env, input: JSON.stringify({ ink: '#1E0B16', jobs }), stdio: ['pipe', 'inherit', 'inherit'] });
  await Promise.all(jobs.map(async ({ name, out }) => {
    const file = join(OUT, `woetech-${name}.webp`);
    await sharp(out).webp({ quality: 86, effort: 5 }).toFile(file);
    console.log(name, `${Math.round(statSync(file).size / 1024)} KB`);
  }));
} finally {
  if (!KEEP) rmSync(work, { recursive: true, force: true });
}
