import { Scene } from './Scene';

const QUADRANTS = [
  { name: 'Fix', meta: 'Cheap, and it hurts now', items: ['Duplicate order entry', 'Missing approval record'] },
  { name: 'Build', meta: 'Your way of working is the advantage', items: ['Job scheduling'] },
  { name: 'Buy', meta: 'A mature product already does it', items: ['Payroll', 'Help desk'] },
  { name: 'Leave', meta: 'Works well enough', items: ['Stock count spreadsheet'] },
];

export function ConsultingScene() {
  return (
    <Scene title="Review · ranked plan" label="Illustration of systems sorted into fix, build, buy and leave" note="A review ends in a ranked decision, including what to leave alone.">
      <ul className="sc-matrix" role="list">
        {QUADRANTS.map((q) => (
          <li key={q.name} data-q={q.name}>
            <p>{q.name}<small>{q.meta}</small></p>
            <ul role="list">{q.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </li>
        ))}
      </ul>
    </Scene>
  );
}
