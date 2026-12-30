import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const walk = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));

/** Page copy is large and server-only; client components must receive just what they render. */
describe('client components', () => {
  it('never import the service copy', () => {
    const offenders = walk('src')
      .concat(walk('Design System/src/components'))
      .filter((f) => /\.tsx?$/.test(f))
      .filter((f) => readFileSync(f, 'utf8').startsWith("'use client'"))
      .filter((f) => /from '(@\/content\/services|@\/content\/site|@\/lib\/contact\/validate)'/.test(readFileSync(f, 'utf8').replace(/import type [^;]+;/g, '')));
    expect(offenders).toEqual([]);
  });
});
