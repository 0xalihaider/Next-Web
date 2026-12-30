import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { contrastPairs, semanticTokens } from '../src/tokens/tokens.generated';

const read = (p: string) => readFileSync(p, 'utf8');
const walk = (dir: string): string[] => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : [p]; });

describe('design tokens', () => {
  it('every computed contrast pair meets its WCAG minimum', () => {
    const failing = contrastPairs.filter((p) => p.ratio < p.min);
    expect(failing).toEqual([]);
    expect(contrastPairs.length).toBeGreaterThan(50);
  });

  it('keeps the four official brand colours unchanged', () => {
    const json = JSON.parse(read('tokens/tokens.json'));
    const b = json.primitive.color.brand;
    expect([b.orange.$value, b.pink.$value, b.black.$value, b.ivory.$value]).toEqual(['#FF4810', '#FF1F79', '#000000', '#F7F6EB']);
  });

  it('every semantic token has a light and dark value', () => {
    for (const t of semanticTokens) { expect(t.light, t.name).toBeTruthy(); expect(t.dark, t.name).toBeTruthy(); }
  });

  it('every var(--wt-*) used in CSS and TSX is defined by the token build', () => {
    const defined = new Set<string>();
    for (const f of ['src/styles/tokens.css', 'src/styles/themes.css']) for (const m of read(f).matchAll(/(--wt-[a-z0-9-]+)\s*:/g)) defined.add(m[1]);
    const files = walk('src').filter((f) => /\.(css|tsx?)$/.test(f) && !f.includes('tokens.generated'));
    const missing = new Set<string>();
    for (const f of files) for (const m of read(f).matchAll(/var\((--wt-[a-z0-9-]*[a-z0-9])\b(?!-)/g)) if (!defined.has(m[1])) missing.add(`${m[1]} in ${f}`);
    expect([...missing]).toEqual([]);
  });

  it('component CSS uses no raw hex colours (tokens only)', () => {
    const files = walk('src/components').filter((f) => f.endsWith('.css'));
    const offenders = files.flatMap((f) => [...read(f).replace(/url\([^)]*\)/g, '').matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map((m) => `${f}: ${m[0]}`));
    expect(offenders).toEqual([]);
  });

  it('component CSS uses spacing only from the scale (no arbitrary px padding/margin/gap)', () => {
    const allowed = new Set(['0', '1px', '2px', '4px', '8px', '12px', '16px', '24px', '32px', '48px', '64px', '-1px', '-4px', '-4.5px', '-8px', '6px', '3px']);
    const files = walk('src/components').filter((f) => f.endsWith('.css'));
    const bad: string[] = [];
    for (const f of files) for (const m of read(f).matchAll(/\b(padding|margin|gap)[a-z-]*:\s*([^;]+);/g)) for (const v of m[2].match(/-?\d+(\.\d+)?px/g) ?? []) if (!allowed.has(v)) bad.push(`${f}: ${m[0]}`);
    expect(bad).toEqual([]);
  });
});
