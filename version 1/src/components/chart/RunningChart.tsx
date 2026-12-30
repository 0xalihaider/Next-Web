import { FEATURED, MINUTES, MORNING, START_HOUR, STATIONS, tally, trace, type Frame, type Mode } from './morning';
import './running-chart.css';

const HOURS = Array.from({ length: MINUTES / 60 + 1 }, (_, i) => i);
const clock = (minutes: number) => `${String(START_HOUR + Math.floor(minutes / 60)).padStart(2, '0')}:${String(Math.round(minutes % 60)).padStart(2, '0')}`;

/* Wide: time across. One step is 62 units down and 35.8 across, which is the monogram's 60 degrees. */
const WIDE = { w: 1288, h: 340, y0: 36, dy: 62 };
const wide: Frame = { row: (s) => WIDE.y0 + s * WIDE.dy, time: (m) => (m / MINUTES) * WIDE.w, lane: 6, swap: false };
/* Tall: the same morning turned a quarter, so a phone reads it by scrolling down. */
const TALL = { w: 360, h: 560, x0: 28, dx: 74 };
const tall: Frame = { row: (s) => TALL.x0 + s * TALL.dx, time: (m) => (m / MINUTES) * TALL.h, lane: 6, swap: true };

const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`;

function Lines({ mode, frame }: { mode: Mode; frame: Frame }) {
  const traced = MORNING[mode].map((item) => trace(item, frame));
  return (
    <g className="rc-lines" data-mode={mode}>
      {traced.map(({ run }, i) => <path key={i} className="rc-run" d={run} />)}
      {traced.map(({ hold }, i) => hold && <path key={i} className="rc-hold" d={hold} />)}
    </g>
  );
}

/** The home page's opening picture. Two native radios switch the morning; no client JavaScript. */
export function RunningChart() {
  const system = tally('system');
  const hand = tally('hand');
  const words = {
    system: <><b>{system.total} invoices.</b> {system.straight} go straight through. {system.stopped} stop, because a person should decide.</>,
    hand: <><b>The same {hand.total} invoices, by hand.</b> Each one waits at every step. {hand.finished} {hand.finished === 1 ? 'is' : 'are'} recorded by noon.</>,
  };
  return (
    <figure className="rc" aria-label="One morning of invoices, with a system and by hand">
      <div className="rc__bar">
        <fieldset>
          <legend className="wt-sr-only">Show the morning</legend>
          <label><input type="radio" name="morning" value="system" defaultChecked />With a system</label>
          <label><input type="radio" name="morning" value="hand" />By hand</label>
        </fieldset>
        <div className="rc__words" aria-live="polite">
          <p data-mode="system">{words.system}</p>
          <p data-mode="hand">{words.hand}</p>
        </div>
        <p className="rc__key"><span data-key="run">Moving</span><span data-key="hold">Waiting for a person</span></p>
      </div>

      <div className="rc__wide" aria-hidden="true">
        <div className="rc__stations">
          {STATIONS.map((s, i) => <span key={s} style={{ top: pct(wide.row(i), WIDE.h) }}>{s}</span>)}
        </div>
        <div className="rc__plot">
          <svg viewBox={`0 0 ${WIDE.w} ${WIDE.h}`}>
            {Array.from({ length: MINUTES / 15 + 1 }, (_, i) => <path key={i} className={i % 4 ? 'rc-grid' : 'rc-hour'} d={`M${wide.time(i * 15)} 0V${WIDE.h}`} />)}
            {STATIONS.map((s, i) => <path key={s} className="rc-row" d={`M0 ${wide.row(i)}H${WIDE.w}`} />)}
            <Lines mode="system" frame={wide} />
            <Lines mode="hand" frame={wide} />
          </svg>
          {HOURS.slice(0, -1).map((h) => <span key={h} className="rc__hour" style={{ left: pct(wide.time(h * 60), WIDE.w) }}>{clock(h * 60)}</span>)}
          <span className="rc__note" data-mode="system" style={{ left: pct(wide.time(FEATURED.from), WIDE.w), top: pct(wide.row(FEATURED.station), WIDE.h) }}>
            <b>{clock(FEATURED.from)}</b> $7,420 is over the limit
          </span>
        </div>
      </div>

      <div className="rc__tall" aria-hidden="true">
        <p className="rc__heads">{STATIONS.map((s) => <span key={s}>{s}</span>)}</p>
        <div>
          <svg viewBox={`0 0 ${TALL.w} ${TALL.h}`}>
            {HOURS.map((h) => <path key={h} className="rc-hour" d={`M0 ${tall.time(h * 60)}H${TALL.w}`} />)}
            {STATIONS.map((s, i) => <path key={s} className="rc-row" d={`M${tall.row(i)} 0V${TALL.h}`} />)}
            <Lines mode="system" frame={tall} />
            <Lines mode="hand" frame={tall} />
          </svg>
          {HOURS.slice(0, -1).map((h) => <span key={h} className="rc__hour" style={{ top: pct(tall.time(h * 60), TALL.h) }}>{clock(h * 60)}</span>)}
        </div>
      </div>

      <figcaption>An invented morning, drawn to explain the idea. Not client data.</figcaption>
    </figure>
  );
}
