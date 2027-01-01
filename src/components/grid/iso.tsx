import type { CSSProperties, ReactNode } from 'react';

/**
 * The one drawing system behind the technical grid: solid objects in true isometric, lit from the upper left, with a
 * hairline edge. x runs down to the right, y down to the left, z up; all in drawing units. Colours are in technical-grid.css.
 */
type Point = [x: number, y: number];
export type Tone = 'body' | 'base' | 'warm' | 'lit' | 'person';

const COS = Math.sqrt(3) / 2;
const round = (n: number) => Math.round(n * 10) / 10;
export const project = (x: number, y: number, z = 0): Point => [round((x - y) * COS), round((x + y) / 2 - z)];
/** A line through points in space. */
export const path = (...points: Array<[number, number, number?]>) => `M${points.map((p) => project(...p).join(' ')).join('L')}`;
const face = (points: Point[]) => `M${points.map((p) => p.join(' ')).join('L')}Z`;

/** The outline of a rounded rectangle centred on x and y, at height z. */
function outline(x: number, y: number, z: number, w: number, d: number, r: number) {
  const corners: Point[] = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
  return corners.flatMap(([sx, sy], corner) => Array.from({ length: 6 }, (_, i) => {
    const a = ((corner + i / 5) * Math.PI) / 2;
    return project(x + sx * (w / 2 - r) + r * Math.cos(a), y + sy * (d / 2 - r) + r * Math.sin(a), z);
  }));
}

interface Shape { x?: number; y?: number; z?: number; w: number; d: number; r?: number }

/** A flat mark on a surface. */
export function Mark({ x = 0, y = 0, z = 0, w, d, r = 3, tone }: Shape & { tone?: 'dim' | 'lit' | 'line' | 'lit-line' }) {
  return <path className="iso-mark" data-tone={tone ?? 'dim'} d={face(outline(x, y, z, w, d, Math.min(r, w / 2, d / 2)))} />;
}

/** A solid with rounded corners. With `r` at half its width it is a disc. */
export function Solid({ x = 0, y = 0, z = 0, w, d, h, r = 12, tone = 'body' }: Shape & { h: number; tone?: Tone }) {
  const top = outline(x, y, z + h, w, d, r);
  const at = (pick: (...n: number[]) => number) => top.findIndex((p) => p[0] === pick(...top.map((q) => q[0])));
  // The side runs along the near edge, from the leftmost point to the rightmost.
  const [left, right] = [at(Math.min), at(Math.max)];
  const near: Point[] = [];
  for (let i = right; ; i = (i + 1) % top.length) {
    near.push(top[i]);
    if (i === left) break;
  }
  const foot = near.map(([px, py]): Point => [px, round(py + h)]).reverse();
  return (
    <g className="iso" data-tone={tone}>
      <path className="iso-side" fill={`url(#iso-${tone})`} d={face([...near, ...foot])} />
      <path className="iso-top" d={face(top)} />
      <path className="iso-edge" d={`M${near.map((p) => p.join(' ')).join('L')}`} />
    </g>
  );
}

/** The surface the objects stand on: an isometric dot lattice about x and y, thinning out towards the edges of the drawing. */
export function Ground({ x, y, step }: { x: number; y: number; step: number }) {
  const rings = ['', '', ''];
  for (let i = -12; i <= 12; i++) {
    for (let j = -12; j <= 12; j++) {
      const [px, py] = project(i * step, j * step);
      const [sx, sy] = [round(x + px), round(y + py)];
      const far = Math.hypot((sx - 320) / 300, (sy - 200) / 196);
      if (far < 1) rings[far < 0.56 ? 0 : far < 0.8 ? 1 : 2] += `M${sx} ${sy}h0`;
    }
  }
  return <g className="iso-ground">{rings.map((d, i) => <path key={i} d={d} />)}</g>;
}

/** Where an object meets the ground: its own outline, cast away from the light. */
export function Shadow({ x = 0, y = 0, w, d, r = 12 }: Shape) {
  return <g className="iso-shadow">{[16, 8].map((off) => <path key={off} d={face(outline(x + off, y + off / 4, 0, w, d, r))} />)}</g>;
}

/** Something that moves: by how much, in space, and when, in seconds into the panel's turn. */
export function Move({ x = 0, y = 0, z = 0, at, as = 'lift', children }: { x?: number; y?: number; z?: number; at: number; as?: 'lift' | 'light' | 'stay' | 'gate'; children: ReactNode }) {
  const [dx, dy] = project(x, y, z);
  return <g className={`tg-${as}`} style={{ '--_dx': `${dx}px`, '--_dy': `${dy}px`, '--_at': `${at}s` } as CSSProperties}>{children}</g>;
}

/** The side of a solid turns away from the light: these shade it, once for the whole page. */
export function Shades() {
  return (
    <svg className="iso-shades" width="0" height="0" aria-hidden="true">
      <defs>
        {(['body', 'base', 'warm', 'lit', 'person'] as const).map((tone) => (
          <linearGradient key={tone} id={`iso-${tone}`} className="iso-shade" data-tone={tone}><stop offset=".3" /><stop offset=".62" /></linearGradient>
        ))}
      </defs>
    </svg>
  );
}

/** A path that draws itself in the accent over its own quiet line, then lets go. */
export function Link({ d, at }: { d: string; at?: number }) {
  return (
    <>
      <path className="iso-line" d={d} />
      <path className="iso-port" d={d.slice(1).split('L').map((point) => `M${point}h0`).join('')} />
      {at !== undefined && <path className="tg-draw" d={d} pathLength={100} style={{ '--_at': `${at}s` } as CSSProperties} />}
    </>
  );
}
