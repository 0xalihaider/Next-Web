import { FrameChrome } from '@ds/components/content/Frame';
import '@ds/components/actions/actions.css';
import '@ds/components/forms/forms.css';
import { STATIONS } from '@/components/chart/morning';
import { RunApproval, type Stage } from './RunApproval';
import './live-run.css';

interface Step {
  time: string;
  detail: string;
  /** The label shown in each stage of the example. */
  state: Array<[when: string, tone: string, label: string]>;
}

const ALL = 'waiting posting posted rejected';

/** The five steps of the chart above, for the one invoice that stopped. */
const STEPS: Step[] = [
  { time: '10:22', detail: 'Email from Brightline Freight', state: [[ALL, 'done', 'Done']] },
  { time: '10:29', detail: 'Supplier, total and order number', state: [[ALL, 'done', 'Done']] },
  { time: '10:35', detail: 'Matches order PO-1184', state: [[ALL, 'done', 'Done']] },
  { time: '10:42', detail: 'Over the $5,000 limit', state: [['waiting', 'wait', 'Waiting for you'], ['posting posted', 'done', 'Approved by you'], ['rejected', 'fail', 'Rejected by you']] },
  { time: '', detail: 'Accounting', state: [['waiting', 'idle', 'Not run'], ['posting', 'run', 'Running'], ['posted', 'done', 'Done'], ['rejected', 'idle', 'Skipped']] },
];

const SUMMARY: Record<Stage, string> = {
  waiting: 'The run is paused until a person decides.',
  posting: 'Approved. The payment is being posted.',
  posted: 'Posted to the ledger and recorded in the run log.',
  rejected: 'Rejected. Nothing was paid.',
};

/** A working example of human-in-the-loop: the visitor's decision moves the run. Only the decision ships script. */
export function LiveRun() {
  return (
    <div className="run wt-frame">
      <FrameChrome url="Invoice BF-2291. Example with fictional data" />
      <RunApproval summaries={SUMMARY}>
        <ol className="run__steps" role="list" aria-label="Example invoice workflow">
          {STEPS.map(({ time, detail, state }, i) => (
            <li key={STATIONS[i]}>
              <span className="run__time">{time}</span>
              <span className="run__title">{STATIONS[i]}</span>
              <span className="run__detail">{detail}</span>
              {state.map(([when, tone, label]) => <span key={label} className="run__state" data-when={when} data-tone={tone}>{label}</span>)}
            </li>
          ))}
        </ol>
      </RunApproval>
    </div>
  );
}
