'use client';

import type { ReactNode } from 'react';
import { Tabs as T } from 'radix-ui';
import { cx } from '../../lib/cx';
import './sections.css';

export interface TabItem { value: string; label: ReactNode; content: ReactNode; disabled?: boolean }

export interface TabsProps {
  items: TabItem[];
  defaultValue?: string;
  value?: string;
  onValueChange?: (v: string) => void;
  /** underline = page-level sections; segmented = switching views of the same data (compact). */
  variant?: 'underline' | 'segmented';
  label: string;
  className?: string;
}

/** Tabs switch views within one page. Arrow keys move, Home/End jump; never auto-rotate. */
export function Tabs({ items, defaultValue, value, onValueChange, variant = 'underline', label, className }: TabsProps) {
  return (
    <T.Root className={cx('wt-tabs', className)} data-variant={variant} defaultValue={defaultValue ?? items[0]?.value} value={value} onValueChange={onValueChange}>
      <T.List className="wt-tabs__list" aria-label={label}>
        {items.map((t) => <T.Trigger key={t.value} value={t.value} className="wt-tabs__trigger" disabled={t.disabled}>{t.label}</T.Trigger>)}
      </T.List>
      {items.map((t) => <T.Content key={t.value} value={t.value} className="wt-tabs__content">{t.content}</T.Content>)}
    </T.Root>
  );
}
