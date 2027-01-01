'use client';

import { useEffect, type ReactNode } from 'react';
import { Command } from 'cmdk';
import { Dialog as D } from 'radix-ui';
import './overlays.css';

export interface CommandItem { id: string; label: string; icon?: ReactNode; keywords?: string[]; shortcut?: string; onRun: () => void }
export interface CommandGroup { heading: string; items: CommandItem[] }

export interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  groups: CommandGroup[];
  placeholder?: string;
  /** Registers ⌘K / Ctrl+K globally. Default true. */
  hotkey?: boolean;
}

/**
 * Keyboard-first command palette (cmdk inside a Radix dialog).
 * Opens without animation: it is used many times a day.
 */
export function CommandMenu({ open, onOpenChange, groups, placeholder = 'Search commands, agents, workflows…', hotkey = true }: CommandMenuProps) {
  useEffect(() => {
    if (!hotkey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); onOpenChange(!open); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [hotkey, open, onOpenChange]);

  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <D.Portal>
        <D.Overlay className="wt-overlay" style={{ animation: 'none' }} />
        <D.Content className="wt-command" aria-describedby={undefined}>
          <D.Title className="wt-sr-only">Command menu</D.Title>
          <Command label="Command menu" loop>
            <Command.Input placeholder={placeholder} />
            <Command.List>
              <Command.Empty>No results. Try an agent name or a workflow.</Command.Empty>
              {groups.map((g) => (
                <Command.Group key={g.heading} heading={g.heading}>
                  {g.items.map((it) => (
                    <Command.Item key={it.id} value={`${it.label} ${(it.keywords ?? []).join(' ')}`} onSelect={() => { it.onRun(); onOpenChange(false); }}>
                      {it.icon}
                      <span>{it.label}</span>
                      {it.shortcut && <kbd style={{ marginLeft: 'auto' }}>{it.shortcut}</kbd>}
                    </Command.Item>
                  ))}
                </Command.Group>
              ))}
            </Command.List>
          </Command>
          <div className="wt-command__footer" aria-hidden="true">
            <span><kbd>↑</kbd><kbd>↓</kbd> to move</span>
            <span><kbd>↵</kbd> to run</span>
            <span><kbd>esc</kbd> to close</span>
          </div>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
