import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import lock from '../icons8.json';

const walk = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const code = walk('src').concat(walk('Design System/src')).filter((f) => /\.(tsx?|css)$/.test(f)).map((f) => [f, readFileSync(f, 'utf8')] as const);
const items: Record<string, { id: string; pack?: string; sheet: string }> = lock.icons.items;

describe('icons', () => {
  it('come from one family', () => {
    expect(lock.icons.pack).toBe('forma-light-sharp');
    // The locked pack has no plain play or pause; the same drawings with rounder corners do.
    expect(Object.keys(items).filter((n) => items[n].pack).sort()).toEqual(['Pause', 'Play']);
    expect(code.filter(([, t]) => /lucide|react-icons|heroicons|font-?awesome/i.test(t)).map(([f]) => f)).toEqual([]);
  });

  // The student plan asks for a visible link. It is the only place the site may name their address.
  it('are served by us, never by Icons8, and credited in the footer', () => {
    expect(code.filter(([, t]) => t.includes('icons8.com')).map(([f]) => f)).toEqual(['src/components/site/SiteFooter.tsx']);
    expect(readFileSync('src/components/site/SiteFooter.tsx', 'utf8')).toMatch(/<a href="https:\/\/icons8\.com"[^>]*>Icons by Icons8<\/a>/);
  });

  it('match the lock file', () => {
    const built = readFileSync('Design System/src/icons/index.ts', 'utf8');
    expect([...built.matchAll(/export const (\w+)/g)].map((m) => m[1]).sort()).toEqual(Object.keys(items).sort());
  });

  it('stay small, and the website needs only its own sheet', () => {
    expect(statSync('Design System/src/icons/site.png').size).toBeLessThan(16_000);
    const used = code.filter(([f]) => f.startsWith('src')).flatMap(([, t]) => [...t.matchAll(/import \{([^}]+)\} from '@ds\/icons'/g)].flatMap((m) => m[1].split(',').map((n) => n.trim().split(' as ')[0])));
    expect(used.filter((n) => n && !n.startsWith('type ') && items[n]?.sheet !== 'site')).toEqual([]);
  });
});
