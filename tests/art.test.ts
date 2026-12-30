import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ogImagePath } from '@/content/art';
import { media, type MediaSlot } from '@/content/media';
import { services } from '@/content/services';
import { allPages } from '@/content/site';
import photos from '@/content/photos.json';
import renders from '@/content/renders.json';
import { pageMetadata } from '@/lib/seo';
import figures from '../scripts/figures.json';

const onDisk = (src: string) => join('public', src);

/** Every image the pages reference exists in public/ and stays inside its size budget. */
describe('artwork and social cards', () => {
  it('has every published media file on disk, and none waiting unpublished', () => {
    for (const [name, slot] of Object.entries<MediaSlot>(media)) {
      const files = slot.kind === 'video' ? [slot.src, slot.poster, slot.captions] : [slot.src];
      for (const src of files) expect(existsSync(onDisk(src)), `${name}: ${src} with ready: ${slot.ready}`).toBe(slot.ready);
    }
  });

  it('has every photograph on disk, described, with its source and licence in the plan', () => {
    const plan = readFileSync('MEDIA_ASSET_PLAN.md', 'utf8');
    for (const [name, { alt, width, height, source }] of Object.entries(photos)) {
      expect(name in media, `${name} is also a media slot, which would win`).toBe(false);
      const file = onDisk(`/images/photos/woetech-${name}.webp`);
      expect(existsSync(file), name).toBe(true);
      expect(statSync(file).size, name).toBeLessThan(400 * 1024);
      expect(alt.length, name).toBeGreaterThan(20);
      const row = plan.split('\n').find((line) => line.includes(`| \`woetech-${name}.webp\``)) ?? '';
      for (const fact of [`${width} × ${height}`, source.original.join(' × '), source.page, source.by, source.licence, source.terms]) expect(row, `${name}: ${fact}`).toContain(fact);
    }
  });

  it('has every rendered scene on disk, listed in the plan, under a name no photograph uses', () => {
    const plan = readFileSync('MEDIA_ASSET_PLAN.md', 'utf8');
    for (const [name, { width, height }] of Object.entries(renders)) {
      expect(name in media || name in photos, name).toBe(false);
      const file = onDisk(`/images/renders/woetech-${name}.webp`);
      expect(statSync(file).size, name).toBeLessThan(400 * 1024);
      const row = plan.split('\n').find((line) => line.includes(`| \`woetech-${name}.webp\``)) ?? '';
      expect(row, name).toContain(`${width} × ${height}`);
    }
  });

  it('keeps no picture that nothing uses', () => {
    expect(readdirSync(onDisk('/images')).sort()).toEqual(['og', 'photos', 'renders']);
    expect(readdirSync(onDisk('/images/renders')).sort()).toEqual(Object.keys(renders).map((n) => `woetech-${n}.webp`).sort());
    expect(readdirSync(onDisk('/images/photos')).sort()).toEqual(Object.keys(photos).map((n) => `woetech-${n}.webp`).sort());
    const pages = ['src/app/page.tsx', 'src/app/products/page.tsx', 'src/app/services/page.tsx', 'src/app/services/[slug]/page.tsx', 'src/components/sections/ServiceGallery.tsx'].map((f) => readFileSync(f, 'utf8')).join();
    for (const name of [...Object.keys(photos), ...Object.keys(renders)]) expect(pages, name).toMatch(new RegExp(`['"]${name}['"]`));
  });

  it('lists every media slot in the inventory', () => {
    const inventory = readFileSync('MEDIA_ASSET_PLAN.md', 'utf8');
    for (const [name, slot] of Object.entries<MediaSlot>(media)) {
      expect(inventory, name).toContain(slot.src);
      expect(inventory, name).toContain(`${slot.width} × ${slot.height}`);
    }
  });

  it('has a social card drawing for every service and section, all on the logo’s 60 degree angle', () => {
    for (const name of [...services.map((s) => s.slug), 'services', 'products', 'about', 'contact']) expect(name in figures, name).toBe(true);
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
