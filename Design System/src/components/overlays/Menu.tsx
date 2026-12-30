'use client';

import type { ReactNode } from 'react';
import { ContextMenu as C, DropdownMenu as M } from 'radix-ui';
import './overlays.css';

export interface MenuItem {
  label: string;
  icon?: ReactNode;
  shortcut?: string;
  onSelect?: () => void;
  disabled?: boolean;
  tone?: 'default' | 'danger';
}
export type MenuEntry = MenuItem | { separator: true } | { heading: string };

function isSeparator(e: MenuEntry): e is { separator: true } { return 'separator' in e; }
function isHeading(e: MenuEntry): e is { heading: string } { return 'heading' in e; }

/** Actions menu (role="menu"): arrow keys, typeahead, Escape, focus return. Not for site navigation. */
export function DropdownMenu({ trigger, items, align = 'start' }: { trigger: ReactNode; items: MenuEntry[]; align?: 'start' | 'end' }) {
  return (
    <M.Root>
      <M.Trigger asChild>{trigger}</M.Trigger>
      <M.Portal>
        <M.Content className="wt-menu" align={align} sideOffset={6} collisionPadding={8}>
          {items.map((e, i) =>
            isSeparator(e) ? <M.Separator key={i} className="wt-menu__separator" /> :
            isHeading(e) ? <M.Label key={i} className="wt-menu__label">{e.heading}</M.Label> :
            <M.Item key={i} className="wt-menu__item" data-tone={e.tone} disabled={e.disabled} onSelect={e.onSelect}>
              {e.icon}{e.label}{e.shortcut && <span className="wt-menu__shortcut">{e.shortcut}</span>}
            </M.Item>,
          )}
        </M.Content>
      </M.Portal>
    </M.Root>
  );
}

/** Right-click / long-press menu. Always duplicate its actions somewhere visible: it is undiscoverable. */
export function ContextMenu({ children, items }: { children: ReactNode; items: MenuEntry[] }) {
  return (
    <C.Root>
      <C.Trigger asChild>{children}</C.Trigger>
      <C.Portal>
        <C.Content className="wt-menu" collisionPadding={8}>
          {items.map((e, i) =>
            isSeparator(e) ? <C.Separator key={i} className="wt-menu__separator" /> :
            isHeading(e) ? <C.Label key={i} className="wt-menu__label">{e.heading}</C.Label> :
            <C.Item key={i} className="wt-menu__item" data-tone={e.tone} disabled={e.disabled} onSelect={e.onSelect}>
              {e.icon}{e.label}{e.shortcut && <span className="wt-menu__shortcut">{e.shortcut}</span>}
            </C.Item>,
          )}
        </C.Content>
      </C.Portal>
    </C.Root>
  );
}
