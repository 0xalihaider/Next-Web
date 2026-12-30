import { DrawnList } from './DrawnList';

/** One request passed along: who holds it at each step, and what they do with it. The coral stop is the person. */
const STEPS = [
  { who: 'An application', does: 'takes the request once, in a form that asks for what the next step needs.' },
  { who: 'An automation', does: 'checks it, files it and passes it to the right place. Nobody retypes it.' },
  { who: 'An agent', does: 'reads the free text, gathers the facts and prepares the reply.' },
  { who: 'A person', does: 'approves what matters. The decision is kept with its reason.', person: true },
];

export function Relay() {
  return (
    <DrawnList className="h-relay">
      {STEPS.map(({ who, does, person }) => (
        <li key={who} data-person={person}>
          <h3>{who}</h3>
          <p>{does}</p>
        </li>
      ))}
    </DrawnList>
  );
}
