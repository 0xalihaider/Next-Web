import { Choices, Demo } from './Demo';

const OUTCOMES = [
  { id: 'post', name: 'Post to accounting', detail: 'No one has to touch it' },
  { id: 'ask', name: 'Ask an approver', detail: 'Over $5,000' },
  { id: 'back', name: 'Return to supplier', detail: 'Totals differ' },
];

export function AutomationDemo() {
  return (
    <Demo kind="flow" title="Workflow · supplier invoices" note="Pick an invoice and follow its route.">
      <Choices name="invoice" legend="Send an invoice through" options={[['post', '$312, matches'], ['ask', '$7,420, matches'], ['back', '$2,480, differs']]} />
      <ol className="fl" role="list">
        <li className="fl__node">
          <span>Invoice arrives<small>Trigger · shared inbox</small></span>
        </li>
        <li className="fl__node">
          <span>Fields are read<small>AI · supplier, total, order</small></span>
        </li>
        <li className="fl__node">
          <span>Rules check it<small>Totals match? Over limit?</small></span>
        </li>
        <li className="fl__ends">
          <ul role="list">
            {OUTCOMES.map(({ id, name, detail }) => (
              <li key={id} className="fl__node" data-end={id}>
                <span>{name}<small>{detail}</small></span>
              </li>
            ))}
          </ul>
        </li>
      </ol>
      <p className="fl__result" data-when="post">Posted to accounting and logged.</p>
      <p className="fl__result" data-when="ask">Held. The approver sees the invoice beside the order.</p>
      <p className="fl__result" data-when="back">Nothing posted. The supplier gets the reason.</p>
    </Demo>
  );
}
