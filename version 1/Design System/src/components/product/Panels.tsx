import type { ReactNode } from 'react';
import './product.css';

export function Panel({ title, actions, children, headingLevel = 3 }: { title: string; actions?: ReactNode; children: ReactNode; headingLevel?: 2 | 3 | 4 }) {
  const H = `h${headingLevel}` as const;
  return (
    <section className="wt-panel" aria-label={title}>
      <div className="wt-panel__head"><H className="wt-panel__title">{title}</H>{actions}</div>
      {children}
    </section>
  );
}

export interface Notice { id: string; title: string; meta: string; read?: boolean }

/** Notification list. Unread state is a coral dot plus visually hidden text. */
export function NotificationPanel({ notices, actions }: { notices: Notice[]; actions?: ReactNode }) {
  const unread = notices.filter((n) => !n.read).length;
  return (
    <Panel title={`Notifications${unread ? ` (${unread} unread)` : ''}`} actions={actions}>
      <ul role="list" style={{ padding: 0, margin: 0 }}>
        {notices.map((n) => (
          <li key={n.id} className="wt-notice" data-read={n.read || undefined}>
            <span className="wt-notice__unread" aria-hidden="true" />
            <span>
              <span className="wt-notice__title">{!n.read && <span className="wt-sr-only">Unread: </span>}{n.title}</span>
              <br />
              <span className="wt-notice__meta">{n.meta}</span>
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export interface SettingsRowProps { label: string; description?: string; control: ReactNode }

/** Label + description on the left, control on the right; stacks on phones. */
export function SettingsRow({ label, description, control }: SettingsRowProps) {
  return (
    <div className="wt-settings__row">
      <div><p className="wt-settings__label">{label}</p>{description && <p className="wt-settings__desc">{description}</p>}</div>
      {control}
    </div>
  );
}
export function SettingsPanel({ children }: { children: ReactNode }) {
  return <div className="wt-settings">{children}</div>;
}
