import { Lock, Sparkles } from 'lucide-react';
import { Badge } from '@ds/components/feedback/Badge';
import { Facts, Panel, Scene } from './Scene';

export function IntegrationScene() {
  return (
    <Scene title="CRM · Harbor Print" label="Illustration of an AI summary inside a CRM, with sensitive fields withheld" note="The feature sits where the work is, and shows what was sent.">
      <div className="sc-cols" data-cols="even">
        <Panel title="Account record">
          <Facts items={[['Contact', 'Dana Reyes'], ['Open tickets', '3'], ['Renewal', '14 March'], ['Card on file', <span key="c" className="sc-redact"><Lock aria-hidden="true" />Not sent</span>]]} />
        </Panel>
        <Panel title="Summary" aside={<Badge tone="info">Draft</Badge>} className="sc-panel--lift">
          <p className="sc-summary">
            <Sparkles aria-hidden="true" />
            Three open tickets, two about late delivery. Renewal is in March, so agree a fix before then.
          </p>
          <p className="sc-chips" aria-label="Sources cited"><span>Ticket 88</span><span>Ticket 91</span><span>Contract p. 2</span></p>
          <p className="sc-meta">Sent: 3 tickets, 1 contract clause. Logged.</p>
        </Panel>
      </div>
    </Scene>
  );
}
