'use client';

import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import './product.css';

/** Row above a table or list: search, filters, then actions pushed right. */
export function Toolbar({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return <div role="toolbar" aria-label={label} className={cx('wt-toolbar', className)}>{children}</div>;
}
export function ToolbarSpacer() { return <span className="wt-toolbar__spacer" aria-hidden="true" />; }

export interface FilterChipProps { label: string; active: boolean; onToggle: () => void; icon?: ReactNode }

/** Toggle filter. Dashed when off, solid when on; state is exposed with aria-pressed. */
export function FilterChip({ label, active, onToggle, icon }: FilterChipProps) {
  return <button type="button" className="wt-filter-chip" aria-pressed={active} onClick={onToggle}>{icon}{label}</button>;
}

/** FilterBar = Toolbar of FilterChips with a result count announced politely. */
export function FilterBar({ label, children, resultCount, noun = 'results' }: { label: string; children: ReactNode; resultCount?: number; noun?: string }) {
  return (
    <Toolbar label={label}>
      {children}
      <ToolbarSpacer />
      {resultCount !== undefined && <span className="wt-type-meta wt-text-muted" role="status" aria-live="polite">{resultCount} {noun}</span>}
    </Toolbar>
  );
}
