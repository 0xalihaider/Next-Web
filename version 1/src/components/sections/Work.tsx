import { Shot } from '@/components/art/Shot';
import { work } from '@/content/work';

export function Work() {
  return (
    <>
      <ul className="s-work" role="list">
        {work.map((item) => (
          <li key={item.slug}>
            <div className="s-work__shot">
              <Shot item={item} sizes="(min-width: 56rem) 40rem, 100vw" />
            </div>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ul>
      {work.some((item) => item.concept) && <p className="s-note">Concept illustrations with fictional data, not client projects.</p>}
    </>
  );
}
