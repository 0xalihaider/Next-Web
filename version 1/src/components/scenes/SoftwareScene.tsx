import { CalendarDays, ClipboardList, Users } from 'lucide-react';
import { StatusIndicator } from '@ds/components/feedback/StatusIndicator';
import { Panel, Scene } from './Scene';

export function SoftwareScene() {
  return (
    <Scene title="Operations · jobs" label="Illustration of an internal job management application" note="One record per job, with its history beside it.">
      <div className="sc-app">
        <ul className="sc-nav" role="list" aria-label="Sections in the illustrated app">
          <li data-current><ClipboardList aria-hidden="true" />Jobs</li>
          <li><CalendarDays aria-hidden="true" />Schedule</li>
          <li><Users aria-hidden="true" />Customers</li>
        </ul>
        <div className="sc-cols" data-cols="main-side">
          <Panel title="Open jobs" aside={<span className="sc-meta">This week</span>}>
            <table className="sc-table">
              <thead><tr><th scope="col">Job</th><th scope="col">Owner</th><th scope="col">State</th></tr></thead>
              <tbody>
                <tr data-current><th scope="row">J-1042 Boiler service</th><td>R. Okafor</td><td><StatusIndicator status="running" label="On site" /></td></tr>
                <tr><th scope="row">J-1043 Lift inspection</th><td>M. Silva</td><td><StatusIndicator status="warning" label="Needs part" /></td></tr>
                <tr><th scope="row">J-1044 Meter fitting</th><td>A. Chen</td><td><StatusIndicator status="idle" label="Booked" /></td></tr>
                <tr><th scope="row">J-1045 Pump repair</th><td>R. Okafor</td><td><StatusIndicator status="success" label="Done" /></td></tr>
              </tbody>
            </table>
          </Panel>
          <Panel title="J-1042 history">
            <ol className="sc-history" role="list">
              <li><b>Booked</b><small>Mon 09:12, by the office</small></li>
              <li><b>Part reserved</b><small>Mon 09:14, automatically</small></li>
              <li><b>Engineer on site</b><small>Tue 10:03, R. Okafor</small></li>
            </ol>
          </Panel>
        </div>
      </div>
    </Scene>
  );
}
