import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import './sections.css';

export interface SidebarLink { label: string; href: string; icon?: ReactNode; count?: number; current?: boolean }
export interface SidebarGroup { heading?: string; links: SidebarLink[] }

/** Product and docs navigation. The current item carries the signal marker and aria-current. */
export function Sidebar({ groups, label = 'Sections', className }: { groups: SidebarGroup[]; label?: string; className?: string }) {
  return (
    <nav className={cx('wt-sidebar', className)} aria-label={label}>
      {groups.map((g, i) => (
        <div className="wt-sidebar__group" key={g.heading ?? i}>
          {g.heading && <p className="wt-sidebar__heading">{g.heading}</p>}
          {g.links.map((l) => (
            <a key={l.href} href={l.href} className="wt-sidebar__link" aria-current={l.current ? 'page' : undefined}>
              {l.icon}
              <span className="wt-truncate">{l.label}</span>
              {l.count !== undefined && <span className="wt-sidebar__count" aria-label={`${l.count} items`}>{l.count}</span>}
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
}
