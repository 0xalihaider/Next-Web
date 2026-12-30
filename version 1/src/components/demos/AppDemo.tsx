import { Choices, Demo } from './Demo';

const STATS = [['Open jobs', '18'], ['On site now', '4'], ['Waiting for parts', '3']];
const BARS = [38, 52, 44, 63, 58, 72, 49, 80, 68, 91, 77, 100];
const JOBS = [
  ['J-1042', 'Boiler service', 'R. Okafor', 'On site'],
  ['J-1043', 'Lift inspection', 'M. Silva', 'Needs part'],
  ['J-1044', 'Meter fitting', 'A. Chen', 'Booked'],
  ['J-1045', 'Pump repair', 'J. Park', 'Done'],
];
const CUSTOMERS = [['Acme Fitness', '12 sites', '3 open'], ['Blue Harbor', '4 sites', '1 open'], ['Corvid Labs', '7 sites', 'None open']];

export function AppDemo() {
  return (
    <Demo kind="app" title="app.example · field operations" note="Change the view, then switch to phone to see the same app re-arrange itself.">
      <Choices name="device" legend="Screen" options={[['desktop', 'Desktop'], ['phone', 'Phone']]} />
      <div className="ap">
        <div className="ap__app">
          <div className="ap__grid">
          <Choices name="view" legend="View" options={[['overview', 'Overview'], ['jobs', 'Jobs'], ['customers', 'Customers']]} />
          <div className="ap__view" data-view="overview">
            <dl className="ap__stats">
              {STATS.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="ap__chart" role="img" aria-label="Jobs finished per week, rising over twelve weeks">
              {BARS.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
            </div>
            <ul className="ap__rows ap__next" role="list" aria-label="Next jobs">
              {JOBS.slice(0, 3).map(([id, job, who, state]) => (
                <li key={id}>
                  <span>{job}<small>{who}</small></span>
                  <em data-state={state}>{state}</em>
                </li>
              ))}
            </ul>
          </div>
          <ul className="ap__view ap__rows" data-view="jobs" role="list">
            {JOBS.map(([id, job, who, state]) => (
              <li key={id}>
                <code>{id}</code>
                <span>{job}<small>{who}</small></span>
                <em data-state={state}>{state}</em>
              </li>
            ))}
          </ul>
          <ul className="ap__view ap__rows" data-view="customers" role="list">
            {CUSTOMERS.map(([name, sites, open]) => (
              <li key={name}>
                <span>{name}<small>{sites}</small></span>
                <em>{open}</em>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </div>
    </Demo>
  );
}
