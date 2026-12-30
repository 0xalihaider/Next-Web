import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { hasFigure } from '@/components/figure/Figure';
import { ogImagePath } from '@/content/art';
import figures from '@/content/figures.json';
import { services } from '@/content/services';
import { allPages } from '@/content/site';
import { work } from '@/content/work';
import { pageMetadata } from '@/lib/seo';

const onDisk = (src: string) => join('public', src);

/** Every image the pages reference exists in public/ and stays inside its size budget. */
describe('artwork and social cards', () => {
  it('has every example screen on disk, under 150 KB each', () => {
    const images = work.flatMap((w) => [w.image, w.phone]);
    expect(images.length).toBe(8);
    for (const { src } of images) {
      expect(existsSync(onDisk(src)), src).toBe(true);
      expect(statSync(onDisk(src)).size, src).toBeLessThan(150 * 1024);
    }
  });

  it('has a drawing for every service and section, all on the logo’s 60 degree angle', () => {
    for (const name of [...services.map((s) => s.slug), 'services', 'products', 'about', 'contact']) expect(hasFigure(name), name).toBe(true);
    for (const [name, { run }] of Object.entries(figures))
      for (const d of run) {
        let [x, y] = [0, 0];
        for (const [, op, a, b] of d.matchAll(/([MLHV])([\d.]+)(?: ([\d.]+))?/g)) {
          const [nx, ny] = op === 'H' ? [Number(a), y] : op === 'V' ? [x, Number(a)] : [Number(a), Number(b)];
          if (op === 'L') expect((Math.atan2(Math.abs(ny - y), Math.abs(nx - x)) * 180) / Math.PI, `${name}: ${d}`).toBeCloseTo(60, 0);
          [x, y] = [nx, ny];
        }
      }
  });

  it('gives every indexable page its own social card', () => {
    const cards = allPages.map((p) => ogImagePath(p.path));
    expect(new Set(cards).size).toBe(allPages.length);
    for (const card of cards) {
      expect(existsSync(onDisk(card)), card).toBe(true);
      expect(statSync(onDisk(card)).size, card).toBeLessThan(300 * 1024);
    }
  });

  it('puts the page card in Open Graph and Twitter metadata', () => {
    const meta = pageMetadata(allPages[0]);
    const og = meta.openGraph?.images;
    expect(Array.isArray(og) ? og[0] : og).toMatchObject({ url: '/images/og/home.png', width: 1200, height: 630 });
    expect(meta.twitter?.images).toEqual(['/images/og/home.png']);
  });
});
