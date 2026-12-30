import { describe, expect, it } from 'vitest';
import { FEATURED, MINUTES, MORNING, tally } from '@/components/chart/morning';

/** The home page quotes these numbers beside the chart, and the example run repeats the featured times. */
describe('the running chart', () => {
  it('shows the same invoices both ways', () => {
    expect(MORNING.hand.map((i) => i.arrival)).toEqual(MORNING.system.map((i) => i.arrival));
  });

  it('with a system, everything is finished and only a few stop', () => {
    const { total, finished, straight, stopped } = tally('system');
    expect(finished).toBe(total);
    expect(straight + stopped).toBe(total);
    expect(stopped).toBe(3);
    expect(MORNING.system.every((i) => i.done !== null && i.done <= MINUTES)).toBe(true);
  });

  it('by hand, every invoice waits', () => {
    expect(tally('hand').straight).toBe(0);
  });

  it('holds the featured invoice at 10:42', () => {
    expect(Math.round(FEATURED.from)).toBe(2 * 60 + 42);
  });
});
