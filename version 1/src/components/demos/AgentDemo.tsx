import { Check } from 'lucide-react';
import { Demo } from './Demo';

const STEPS = [
  { name: 'Reads the request', detail: 'Duplicate charge, order 20931' },
  { name: 'Checks the order system', detail: 'Two charges of $84.00 found' },
  { name: 'Reads the help article', detail: 'Duplicates are refunded' },
  { name: 'Prepares the refund', detail: '$84.00, reply drafted' },
];

export function AgentDemo() {
  return (
    <Demo kind="agent" title="Support agent · ticket 4182" note="Press approve or decline. The agent cannot move money on its own.">
      <div className="ag">
        <p className="ag__ask">
          <small>Customer</small>
          I was charged twice for order 20931. Can you refund one?
        </p>
        <ol className="ag__steps" role="list">
          {STEPS.map(({ name, detail }) => (
            <li key={name}>
              <span>
                {name}
                <small>{detail}</small>
              </span>
              <Check aria-label="Done" />
            </li>
          ))}
        </ol>
        <fieldset className="ag__gate">
          <legend>A person decides</legend>
          <label className="ag__yes">
            <input type="radio" name="agent-decision" value="yes" />
            Approve refund
          </label>
          <label>
            <input type="radio" name="agent-decision" value="no" />
            Decline
          </label>
          <label className="ag__reset">
            <input type="radio" name="agent-decision" value="wait" defaultChecked />
            Start again
          </label>
          <p data-when="wait">Paused. Nothing has been sent.</p>
          <p data-when="yes">Refund sent, customer told, run logged.</p>
          <p data-when="no">Nothing sent. Handed to your team with the facts.</p>
        </fieldset>
        <div className="ag__apps">
          <small>May use</small>
          <span>Order system · read</span>
          <span>Help articles · read</span>
          <span>Refunds · needs approval</span>
          <span data-off>Delete records · never</span>
        </div>
      </div>
    </Demo>
  );
}
