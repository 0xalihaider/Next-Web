import { FileText, Mail, ScanLine } from 'lucide-react';
import { Badge } from '@ds/components/feedback/Badge';
import { Facts, Panel, Scene } from './Scene';

const INBOX = [
  { Icon: Mail, name: 'Brightline Freight', meta: 'Email attachment', tone: 'success', state: 'Posted' },
  { Icon: FileText, name: 'Northgate Supply', meta: 'Supplier portal', tone: 'warning', state: 'Check total', current: true },
  { Icon: ScanLine, name: 'Harbor Print', meta: 'Scanned post', tone: 'running', state: 'Reading' },
] as const;

export function AutomationScene() {
  return (
    <Scene title="Invoice intake · today" label="Illustration of invoice intake with one exception held for a person" note="Doubtful items go to a person with the reason shown.">
      <div className="sc-cols" data-cols="list-detail">
        <Panel title="Inbox">
          <ul className="sc-rows" role="list">
            {INBOX.map(({ Icon, name, meta, tone, state, ...row }) => (
              <li key={name} data-current={'current' in row || undefined}>
                <Icon aria-hidden="true" />
                <span>{name}<small>{meta}</small></span>
                <Badge tone={tone}>{state}</Badge>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel keyPanel title="Northgate Supply · NS-771" aside={<Badge tone="warning">Exception</Badge>}>
          <Facts items={[['Order', 'PO-2207'], ['Invoice total', '$2,480.00'], ['Order total', '$2,240.00'], ['Difference', '$240.00']]} />
          <p className="sc-note" data-tone="warning">The totals differ, so nothing has been posted.</p>
          <p className="sc-chips" aria-label="Choices for the reviewer"><span>Accept with reason</span><span>Return to supplier</span></p>
        </Panel>
      </div>
    </Scene>
  );
}
