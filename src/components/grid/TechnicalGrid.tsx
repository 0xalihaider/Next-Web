import Link from 'next/link';
import type { ComponentType, CSSProperties } from 'react';
import { ArrowUpRight } from '@ds/icons';
import { Shades } from './iso';
import { Motion } from './Motion';
import { Connected, Documents, Layers, Parts, Screens, Supervised } from './panels';

interface Panel {
  title: string;
  text: string;
  Art: ComponentType;
  /** When it comes on, in seconds. One moves at a time: a line above it shows whose turn it is. */
  turn: number;
}
const PANELS: Panel[] = [
  { title: 'Connected systems', text: 'Entered once. Every tool that needs it receives the same record.', Art: Connected, turn: 0 },
  { title: 'Clear architecture', text: 'Screens, rules, data and records stay separate, so one can change without the rest.', Art: Layers, turn: 5.2 },
  { title: 'Intelligent automation', text: 'Documents are read into fields, then checked against your rules.', Art: Documents, turn: 10.4 },
  { title: 'Any screen', text: 'One application, laid out for a desk, a tablet and a phone.', Art: Screens, turn: 15.6 },
  { title: 'Reusable parts', text: 'Built once, tested once and used on every screen.', Art: Parts, turn: 20.8 },
  { title: 'Supervised by people', text: 'What is costly or hard to undo waits for someone. Nothing goes on until they decide.', Art: Supervised, turn: 26 },
];

/** What a finished system is made of, in six drawings of one kind on one ruled sheet. */
export function TechnicalGrid() {
  return (
    <Motion mode="story">
      <Shades />
      <ul className="tg__sheet" role="list">
        {PANELS.map(({ title, text, Art, turn }) => (
          <li key={title} style={{ '--_turn': `${turn}s` } as CSSProperties}>
            <Art />
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
        <li data-link>
          <div>
            <h3><Link href="/about">How we approach engineering</Link></h3>
            <p>Tests, limits and records, in plain words.</p>
          </div>
          <ArrowUpRight aria-hidden="true" />
        </li>
      </ul>
    </Motion>
  );
}
