import type { ReactNode } from 'react';
import './content.css';

export interface LogoCloudItem { name: string; mark?: ReactNode }

/**
 * A row of names or marks. Label it truthfully: "Integrates with" for tools, "Clients" only with permission.
 * Third-party marks keep their own colours and proportions.
 */
export function LogoCloud({ label, items }: { label: string; items: LogoCloudItem[] }) {
  return (
    <section className="wt-logo-cloud" aria-label={label}>
      <p className="wt-logo-cloud__label">{label}</p>
      <ul className="wt-logo-cloud__list" role="list">
        {items.map((i) => <li key={i.name} className="wt-logo-cloud__item">{i.mark}{i.name}</li>)}
      </ul>
    </section>
  );
}
