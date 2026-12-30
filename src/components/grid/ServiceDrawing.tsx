import { Shades } from './iso';
import { Motion } from './Motion';
import { Connected, Documents, Layers, Parts, Screens } from './panels';

/** What a service does, in the technical grid's artwork. It plays once when it is reached. */
const DRAWINGS = {
  integrations: { Art: Connected, title: 'Connected systems', text: 'Entered once. Every tool that needs it receives the same record.' },
  saas: { Art: Parts, title: 'Reusable parts', text: 'Built once, tested once and used on every screen.' },
  automation: { Art: Documents, title: 'Read, then checked', text: 'Documents are read into fields, then checked against your rules.' },
  applications: { Art: Screens, title: 'Any screen', text: 'One application, laid out for a desk, a tablet and a phone.' },
  software: { Art: Layers, title: 'Clear architecture', text: 'Screens, rules, data and records stay separate, so one can change without the rest.' },
};

export function ServiceDrawing({ of }: { of: keyof typeof DRAWINGS }) {
  const { Art, title, text } = DRAWINGS[of];
  return (
    <div className="tg-one">
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <Motion mode="once"><Shades /><div className="tg-one__art"><Art /></div></Motion>
    </div>
  );
}
