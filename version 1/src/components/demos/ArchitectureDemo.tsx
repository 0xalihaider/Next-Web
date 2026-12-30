import { Choices, Demo } from './Demo';

/** Each part lists the requests that pass through it. */
const LAYERS: Array<[string, Array<[string, string]>]> = [
  ['What people use', [['Customer portal', 'book pay'], ['Staff app', 'book report'], ['Manager dashboard', 'report']]],
  ['Rules and API', [['Booking', 'book'], ['Billing', 'pay'], ['Reporting', 'report']]],
  ['Your data', [['Jobs', 'book report'], ['Accounts', 'pay report'], ['Audit log', 'book pay']]],
  ['Connected services', [['Email', 'book'], ['Payment provider', 'pay'], ['Accounting', 'pay report']]],
];

export function ArchitectureDemo() {
  return (
    <Demo kind="arch" title="System map · one product, four layers" note="Pick a request to see which parts of the system it touches.">
      <Choices name="request" legend="Follow a request" options={[['book', 'Book a job'], ['pay', 'Take a payment'], ['report', 'Run a report']]} />
      <ol className="ar" role="list">
        {LAYERS.map(([layer, parts]) => (
          <li key={layer}>
            <p>{layer}</p>
            <ul role="list">
              {parts.map(([name, used]) => <li key={name} data-used={used}>{name}</li>)}
            </ul>
          </li>
        ))}
      </ol>
      <p className="ar__result" data-when="book">The customer books, the job is saved, a confirmation is emailed.</p>
      <p className="ar__result" data-when="pay">The provider takes the money, the account updates, accounting receives it.</p>
      <p className="ar__result" data-when="report">The dashboard reads jobs and accounts. It changes nothing.</p>
    </Demo>
  );
}
