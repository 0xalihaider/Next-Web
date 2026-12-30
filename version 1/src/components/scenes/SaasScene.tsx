import { ShieldCheck } from 'lucide-react';
import { Badge } from '@ds/components/feedback/Badge';
import { Facts, Panel, Scene } from './Scene';

const BARS = [34, 52, 41, 63, 58, 72, 49, 80, 68, 90, 76, 84];

export function SaasScene() {
  return (
    <Scene title="Admin · your product" label="Illustration of a software product admin screen for one customer account" note="Each customer sees only their own data, people and bill.">
      <p className="sc-tenants"><span data-on>Acme Fitness</span><span>Blue Harbor</span><span>Corvid Labs</span><small><ShieldCheck aria-hidden="true" />Isolated per customer</small></p>
      <div className="sc-cols" data-cols="three">
        <Panel title="Plan and billing" aside={<Badge tone="success">Paid</Badge>}>
          <p className="sc-figure">$290<small>per month</small></p>
          <Facts items={[['Seats', '12 of 15'], ['Renews', '1 January']]} />
        </Panel>
        <Panel title="Usage, last 12 weeks">
          <div className="sc-bars" role="img" aria-label="Usage rising over twelve weeks">
            {BARS.map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
          </div>
        </Panel>
        <Panel title="People and roles">
          <Facts items={[['J. Park', 'Owner'], ['S. Amari', 'Admin'], ['T. Novak', 'Member']]} />
        </Panel>
      </div>
    </Scene>
  );
}
