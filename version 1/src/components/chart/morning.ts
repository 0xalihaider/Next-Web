/**
 * One invented morning of supplier invoices, drawn as a running chart: time across, steps down.
 * A slanted line is work moving. A flat line is work waiting. Every number quoted beside the chart is
 * counted from this data, so the words and the picture cannot disagree.
 */
export const STATIONS = ['Arrives', 'Read', 'Checked', 'Decided', 'Recorded'] as const;
export const START_HOUR = 8;
export const MINUTES = 240;

const DECIDED = 3;
/** Minutes one step takes while work is moving. */
const STEP = 6.67;

const ARRIVALS = [4, 15, 27, 41, 56, 66, 80, 95, 108, 122, 142, 178, 190, 204];
/** With a system, only these stop, and only at the decision: [invoice, minutes until someone decides]. */
const HOLDS = new Map([[2, 25], [10, 38], [13, 9]]);
/** By hand, every invoice waits at every step until someone gets to it. */
const BY_HAND = [[22, 48, 35], [38, 31, 52], [44, 57, 20], [47, 40, 66], [51, 62, 31], [58, 29, 44], [63, 55, 38], [66, 41, 70], [70, 48, 25], [74, 36, 50], [70, 60, 40], [58, 44, 30], [62, 50, 30], [55, 40, 30]];

export type Mode = 'system' | 'hand';
export interface Wait { station: number; from: number; to: number; lane: number }
export interface Item { arrival: number; waits: Wait[]; done: number | null }

const LAST = STATIONS.length - 1;

function build(mode: Mode): Item[] {
  // Each station's queue: when a lane is free again. Later arrivals stack underneath.
  const lanes: number[][] = STATIONS.map(() => []);
  return ARRIVALS.map((arrival, i) => {
    let t = arrival;
    const waits: Wait[] = [];
    for (let station = 1; station < LAST; station++) {
      t += STEP;
      const wait = mode === 'hand' ? BY_HAND[i][station - 1] : station === DECIDED ? (HOLDS.get(i) ?? 0) : 0;
      if (!wait) continue;
      const free = lanes[station].findIndex((until) => until + 4 < t);
      const lane = free === -1 ? lanes[station].length : free;
      lanes[station][lane] = t + wait;
      waits.push({ station, from: t, to: t + wait, lane });
      t += wait;
    }
    t += STEP;
    return { arrival, waits, done: t <= MINUTES ? t : null };
  });
}

export const MORNING: Record<Mode, Item[]> = { system: build('system'), hand: build('hand') };

export const tally = (mode: Mode) => {
  const items = MORNING[mode];
  return { total: items.length, finished: items.filter((i) => i.done !== null).length, straight: items.filter((i) => i.waits.length === 0).length, stopped: items.filter((i) => i.waits.length > 0).length };
};

/** The invoice the page follows: BF-2291, held at 10:42. */
export const FEATURED = MORNING.system[10].waits[0];

export interface Frame { row: (station: number) => number; time: (minutes: number) => number; lane: number; swap: boolean }

/** One item as two paths: the moving line and its holds. `swap` turns the chart so time runs down. */
export function trace(item: Item, { row, time, lane, swap }: Frame) {
  const at = (minutes: number, y: number) => (swap ? `${y.toFixed(1)} ${time(minutes).toFixed(1)}` : `${time(minutes).toFixed(1)} ${y.toFixed(1)}`);
  let run = `M${at(item.arrival, row(0))}`;
  let hold = '';
  for (const w of item.waits) {
    if (w.from > MINUTES) return { run, hold };
    const y = row(w.station) + w.lane * lane;
    const to = Math.min(w.to, MINUTES);
    run += `L${at(w.from, y)}M${at(to, y)}`;
    hold += `M${at(w.from, y)}L${at(to, y)}`;
    if (w.to > MINUTES) return { run, hold };
  }
  if (item.done !== null) run += `L${at(item.done, row(LAST))}`;
  return { run, hold };
}
