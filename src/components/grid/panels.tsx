import type { CSSProperties, ReactNode } from 'react';
import { Ground, Link, Mark, Move, Shadow, Solid, path, project } from './iso';

/**
 * The artwork of the technical grid: one object a panel, all in the same material, angle and light. Pink marks what matters.
 * Each is complete standing still. `at` is when a part moves, in seconds into the panel's turn (technical-grid.css, Motion.tsx).
 * Everything stays within 250 units of the middle, so a phone can show the drawing larger and let the empty sides go.
 */
function Scene({ x = 320, y = 200, scale = 1, children }: { x?: number; y?: number; scale?: number; children: ReactNode }) {
  return (
    <svg className="tg-art" viewBox="0 0 640 400" aria-hidden="true" style={{ '--_scale': scale } as CSSProperties}>
      <Ground x={x} y={y} step={40 * scale} />
      <g transform={`translate(${x} ${y}) scale(${scale})`}>{children}</g>
    </svg>
  );
}

/** Words beside an object. With `at` they light up with it. */
function Label({ x, y, align = 'middle', at, as = 'stay', children }: { x: number; y: number; align?: 'start' | 'middle' | 'end'; at?: number; as?: 'light' | 'stay'; children: string }) {
  return (
    <>
      <text x={x} y={y} textAnchor={align}>{children}</text>
      {at !== undefined && <Move as={as} at={at}><text data-lit x={x} y={y} textAnchor={align}>{children}</text></Move>}
    </>
  );
}

type Bar = [x: number, y: number, w: number, d: number, r?: number];
const Marks = ({ x, y, z, bars, lit }: { x: number; y: number; z: number; bars: Bar[]; lit?: boolean }) => bars.map(([bx, by, w, d, r]) => <Mark key={`${bx} ${by}`} x={x + bx} y={y + by} z={z} w={w} d={d} r={r} tone={lit ? 'lit' : 'dim'} />);

/** A record comes in from a form, is held once, and goes on to the systems that need it. */
export function Connected() {
  const FAR = 192;
  const systems: Array<{ x: number; y: number; name: string; at?: number; bars: Bar[] }> = [
    { x: 0, y: -FAR, name: 'Customers', at: 2.8, bars: [[0, -13, 22, 22, 11], [0, 14, 44, 16, 8]] },
    { x: -FAR, y: 0, name: 'Website form', at: 0.1, bars: [[0, -18, 46, 9], [0, -2, 46, 9], [-10, 17, 26, 13]] },
    { x: 0, y: FAR, name: 'Phone app', bars: [[0, 0, 28, 48, 7]] },
    { x: FAR, y: 0, name: 'Accounts', at: 2.8, bars: [[-16, 9, 9, 28], [0, 2, 9, 42], [16, 14, 9, 18]] },
  ];
  return (
    <Scene y={196}>
      <Link d={path([-FAR + 42, 0], [-72, 0])} at={0.6} />
      <Link d={path([0, FAR - 42], [0, 72])} />
      <Link d={path([72, 0], [FAR - 42, 0])} at={2.1} />
      <Link d={path([0, -72], [0, -FAR + 42])} at={2.1} />
      <Shadow w={144} d={144} r={32} />
      {systems.map(({ x, y, name }) => <Shadow key={name} x={x} y={y} w={84} d={84} r={18} />)}
      <Solid w={144} d={144} h={6} r={32} tone="base" />
      <Solid z={6} w={112} d={112} h={34} r={24} />
      <Move z={10} at={1.5}><Solid z={40} w={62} d={62} h={18} r={14} tone="lit" /></Move>
      {systems.map(({ x, y, name, at, bars }) => {
        const [sx, sy] = project(x, y);
        return (
          <g key={name}>
            <Solid x={x} y={y} w={84} d={84} h={20} r={18} />
            <Marks x={x} y={y} z={20} bars={bars} />
            {at !== undefined && <Move as="stay" at={at}><Marks x={x} y={y} z={20} bars={bars} lit /></Move>}
            <Label x={sx} y={sy < 0 ? sy - 72 : sy + 68} at={at}>{name}</Label>
          </g>
        );
      })}
      <Label x={0} y={104}>One record</Label>
    </Scene>
  );
}

/** Four layers with room between them. A request goes down through each, and only that one answers. */
export function Layers() {
  return (
    <Scene x={260} y={282}>
      <Shadow w={176} d={176} r={30} />
      {/* The layers were lifted straight up: these show where they belong. */}
      {[-137, 0, 137].map((x) => <path key={x} className="iso-guide" d={`M${x} ${x ? 0 : 78}v-174`} />)}
      {['Records', 'Data', 'Rules', 'Screens'].map((name, i) => {
        const at = (3 - i) * 1.1;
        const [x, y] = project(78, -78, i * 58 + 6);
        return (
          <g key={name}>
            <Solid z={i * 58} w={176} d={176} h={12} r={30} />
            <Move as="light" at={at}><Solid z={i * 58} w={176} d={176} h={12} r={30} tone="warm" /></Move>
            <path className="iso-line" d={`M${x + 2} ${y}h38`} />
            <path className="iso-port" d={`M${x + 2} ${y}h0`} />
            <Label x={x + 52} y={y + 6} align="start" as="light" at={at}>{name}</Label>
          </g>
        );
      })}
      {[-42, -2].map((y) => <Mark key={y} y={y} z={186} w={116} d={24} r={7} />)}
      <Solid x={-32} y={44} z={186} w={52} d={26} h={7} r={8} tone="lit" />
    </Scene>
  );
}

/** A bar of light reads down a document. Each thing it finds fills the field beside it. */
export function Documents() {
  const rows = [96, 68, 88, 52, 92, 64];
  const row = (i: number): Bar => [-(100 - rows[i]) / 2, -66 + i * 27, rows[i], 11];
  return (
    <Scene y={214}>
      <g transform="translate(-104 -6)">
        <Shadow w={152} d={192} r={16} />
        <Solid w={152} d={192} h={8} r={16} />
        <Marks x={0} y={0} z={8} bars={rows.map((_, i) => row(i))} />
        {[0, 2, 4].map((i, n) => <Move key={i} as="stay" at={0.45 + n * 0.5}><Marks x={0} y={0} z={8} bars={[row(i)]} lit /></Move>)}
        <Move y={166} at={0.1}><Solid y={-84} z={16} w={178} d={10} h={8} r={5} tone="lit" /></Move>
      </g>
      {['Supplier', 'Amount', 'Date'].map((name, n) => (
        <g key={name}>
          <g transform={`translate(112 ${n * 92 - 92})`}>
            <Shadow w={88} d={44} />
            <Solid w={88} d={44} h={14} r={12} />
            <Mark z={14} w={52} d={11} />
            <Move as="stay" at={0.85 + n * 0.5}><Mark z={14} w={52} d={11} tone="lit" /></Move>
          </g>
          <Label x={178} y={n * 92 - 90} align="start" at={0.85 + n * 0.5}>{name}</Label>
        </g>
      ))}
    </Scene>
  );
}

/** The same parts, laid out again for a desk, a tablet and a phone. */
export function Screens() {
  const devices: Array<{ name: string; at: number; label: [x: number, y: number]; frame: Bar; parts: Bar[]; key: [x: number, y: number] }> = [
    { name: 'Desktop', at: 0.2, label: [84, -78], frame: [0, 0, 240, 152], parts: [[0, -57, 210, 11], [-70, 13, 70, 98], [37, -9, 122, 54]], key: [4, 45] },
    { name: 'Tablet', at: 1.3, label: [-214, 134], frame: [-58, 162, 118, 140], parts: [[0, -53, 90, 10], [0, -16, 90, 42], [0, 22, 90, 16]], key: [-20, 50] },
    { name: 'Phone', at: 2.4, label: [44, 148], frame: [66, 151, 74, 118], parts: [[0, -44, 50, 9], [0, -14, 50, 34], [0, 15, 50, 12]], key: [0, 40] },
  ];
  return (
    <Scene x={393} y={184} scale={1.08}>
      {devices.map(({ name, frame: [x, y, w, d] }) => <Shadow key={name} x={x} y={y} w={w} d={d} r={15} />)}
      {devices.map(({ name, at, label: [lx, ly], frame: [x, y, w, d], parts, key: [kx, ky] }) => (
        <g key={name}>
          <Move z={14} at={at}>
            <Solid x={x} y={y} w={w} d={d} h={9} r={15} />
            <Marks x={x} y={y} z={9} bars={parts} />
            <Solid x={x + kx} y={y + ky} z={9} w={46} d={19} h={6} r={6} tone="lit" />
          </Move>
          <Label x={lx} y={ly} at={at}>{name}</Label>
        </g>
      ))}
    </Scene>
  );
}

/** Nine places of one size, eight parts of one kind. The ninth fits like the rest. */
export function Parts() {
  const spots = [-76, 0, 76].flatMap((x) => [-76, 0, 76].map((y): [number, number] => [x, y])).sort((a, b) => a[0] + a[1] - b[0] - b[1]);
  return (
    <Scene y={224} scale={1.28}>
      <Shadow w={258} d={258} r={42} />
      <Solid w={258} d={258} h={12} r={42} tone="base" />
      {spots.map(([x, y]) => (x === 76 && y === 76 ? <Mark key="gap" x={x} y={y} z={12} w={60} d={60} r={16} tone="lit-line" /> : <Solid key={`${x} ${y}`} x={x} y={y} z={12} w={60} d={60} h={20} r={16} />))}
      <Move z={-62} at={0.4}><Solid x={76} y={76} z={74} w={60} d={60} h={20} r={16} tone="lit" /></Move>
    </Scene>
  );
}

/** Work travels a track to a gate. The gate opens when a person presses the button, and not before. */
export function Supervised() {
  const work = { w: 50, d: 32, h: 19, r: 10, z: 12 };
  const shift = (name: string, x: number) => { const [dx, dy] = project(x, 0); return { [`--_${name}x`]: `${dx}px`, [`--_${name}y`]: `${dy}px` }; };
  return (
    <Scene x={312} y={200} scale={1.12}>
      <Shadow w={452} d={84} r={42} />
      <Shadow x={36} y={118} w={104} d={104} r={52} />
      <Solid w={452} d={84} h={12} r={42} tone="base" />
      <Mark z={12} w={420} d={52} r={26} tone="line" />
      {[-168, -104].map((x) => <Solid key={x} x={x} {...work} />)}
      <Solid x={168} {...work} />
      <g className="tg-work" style={{ ...shift('a', -72), ...shift('d', 116) } as CSSProperties}><Solid x={-12} {...work} tone="lit" /></g>
      <g className="tg-gate"><Solid x={32} z={12} w={9} d={60} h={34} r={4} tone="person" /></g>
      <Solid x={36} y={118} w={104} d={104} h={12} r={52} tone="base" />
      <g className="tg-press"><Solid x={36} y={118} z={12} w={70} d={70} h={18} r={35} tone="person" /></g>
      <Label x={-66} y={-112} align="start" at={0.1}>Agent prepares</Label>
      <Label x={-71} y={156} at={2}>A person approves</Label>
      <Label x={160} y={34} align="start" at={2.9}>Sent</Label>
    </Scene>
  );
}
