const HOLDERS = ['Software', 'A person', 'Nobody'] as const;

const ACTIONS: Array<[action: string, holder: (typeof HOLDERS)[number]]> = [
  ['Read an order', 'Software'],
  ['Match it to an invoice', 'Software'],
  ['Draft a reply', 'Software'],
  ['Send a refund', 'A person'],
  ['Pay more than $5,000', 'A person'],
  ['Delete a record', 'Nobody'],
];

/** The limits of a system as a table: one mark per row, in the column of whoever holds the authority. */
export function Authority() {
  return (
    <table className="s-authority">
      <caption>An example of the limits for an accounts team.</caption>
      <thead>
        <tr>
          <th scope="col">Action</th>
          {HOLDERS.map((h) => <th key={h} scope="col">{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {ACTIONS.map(([action, holder]) => (
          <tr key={action}>
            <th scope="row">{action}</th>
            {HOLDERS.map((h) => <td key={h}>{h === holder && <span data-holder={h}><span className="wt-sr-only">Yes</span></span>}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
