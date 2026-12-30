import { Scene } from './Scene';

const COLUMNS = [
  { name: 'Submitted', cards: [{ id: 'PR-318', what: 'Laptop × 2', meta: '$2,600 · today' }] },
  { name: 'With manager', cards: [{ id: 'PR-315', what: 'Forklift hire', meta: '$900 · due today', hot: true }, { id: 'PR-317', what: 'Safety boots', meta: '$240 · 1 day' }] },
  { name: 'With finance', cards: [{ id: 'PR-309', what: 'Racking', meta: '$7,800 · 2nd approval' }] },
  { name: 'Recorded', cards: [{ id: 'PR-301', what: 'Printer lease', meta: 'Approved by L. Haddad' }, { id: 'PR-298', what: 'Site signage', meta: 'Rejected, with reason' }] },
];

export function ProcessScene() {
  return (
    <Scene title="Purchase requests" label="Illustration of a purchase request board showing where each request is" note="Every request has a place, an owner and a deadline.">
      <div className="sc-board">
        {COLUMNS.map((column) => (
          <div key={column.name} className="sc-board__col">
            <p>{column.name}<small>{column.cards.length}</small></p>
            <ul role="list">
              {column.cards.map((card) => (
                <li key={card.id} data-hot={'hot' in card || undefined}>
                  <small>{card.id}</small>
                  <b>{card.what}</b>
                  <small>{card.meta}</small>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Scene>
  );
}
