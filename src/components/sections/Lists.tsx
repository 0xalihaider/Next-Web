import { Check } from '@ds/icons';
import type { TitledText } from '@/content/types';
import { DrawnList } from './DrawnList';

/** Stages in order on one ink line. The coral stop at the end of each is the reader's decision to go on. `gain` is what they hold by then. */
export function Steps({ items, layout = 'column' }: { items: Array<TitledText & { gain?: string }>; layout?: 'column' | 'row' }) {
  return (
    <DrawnList className="s-steps" data-layout={layout}>
      {items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          {item.gain && <p className="s-steps__gain"><span>You get</span> {item.gain}</p>}
        </li>
      ))}
    </DrawnList>
  );
}

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="s-checks" role="list">
      {items.map((item) => (
        <li key={item}>
          <Check aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
