'use client';

import { useMemo, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { cx } from '../../lib/cx';
import './product.css';

export interface Column<T> {
  key: keyof T & string;
  header: string;
  /** Custom cell. Defaults to String(value). */
  cell?: (row: T) => ReactNode;
  sortable?: boolean;
  align?: 'start' | 'end';
  /** The column that names the row: rendered as a row header (<th scope="row">). */
  rowHeader?: boolean;
}

export interface DataTableProps<T extends { id: string }> {
  caption: string;
  /** Hide the caption visually but keep it for screen readers. */
  hideCaption?: boolean;
  columns: Column<T>[];
  rows: T[];
  density?: 'default' | 'compact';
  selectable?: boolean;
  selected?: Set<string>;
  onSelectedChange?: (s: Set<string>) => void;
  empty?: ReactNode;
}

type Sort = { key: string; dir: 'ascending' | 'descending' } | null;

/**
 * Real <table> with caption, scoped headers, aria-sort and optional row selection.
 * Scrolls horizontally inside its frame on small screens; the page never scrolls sideways.
 * For more than ~200 rows, paginate or virtualise.
 */
export function DataTable<T extends { id: string }>({ caption, hideCaption, columns, rows, density = 'default', selectable, selected = new Set(), onSelectedChange, empty }: DataTableProps<T>) {
  const [sort, setSort] = useState<Sort>(null);
  const sorted = useMemo(() => {
    if (!sort) return rows;
    const k = sort.key as keyof T;
    return [...rows].sort((a, b) => {
      const x = a[k], y = b[k];
      const r = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y));
      return sort.dir === 'ascending' ? r : -r;
    });
  }, [rows, sort]);
  const all = rows.length > 0 && rows.every((r) => selected.has(r.id));
  const some = !all && rows.some((r) => selected.has(r.id));
  const toggle = (id: string) => { const s = new Set(selected); if (s.has(id)) s.delete(id); else s.add(id); onSelectedChange?.(s); };

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div className="wt-table-wrap" tabIndex={0} role="region" aria-label={caption}>
      <table className="wt-table" data-density={density}>
        <caption className={cx(hideCaption && 'wt-sr-only')}>{caption}</caption>
        <thead>
          <tr>
            {selectable && (
              <th className="wt-table__check" scope="col">
                <input type="checkbox" className="wt-choice__control" aria-label="Select all rows" checked={all} ref={(el) => { if (el) el.indeterminate = some; }} onChange={() => onSelectedChange?.(all ? new Set() : new Set(rows.map((r) => r.id)))} />
              </th>
            )}
            {columns.map((c) => {
              const active = sort?.key === c.key;
              return (
                <th key={c.key} scope="col" data-align={c.align} aria-sort={active ? sort!.dir : c.sortable ? 'none' : undefined}>
                  {c.sortable ? (
                    <button type="button" className="wt-table__sort" onClick={() => setSort(active && sort!.dir === 'ascending' ? { key: c.key, dir: 'descending' } : { key: c.key, dir: 'ascending' })}>
                      {c.header}
                      {active ? (sort!.dir === 'ascending' ? <ArrowUp aria-hidden /> : <ArrowDown aria-hidden />) : <ArrowUpDown aria-hidden />}
                    </button>
                  ) : c.header}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 && (
            <tr><td colSpan={columns.length + (selectable ? 1 : 0)} style={{ height: 'auto', padding: 'var(--wt-space-6)' }}>{empty ?? 'No rows'}</td></tr>
          )}
          {sorted.map((r) => (
            <tr key={r.id} aria-selected={selectable ? selected.has(r.id) : undefined}>
              {selectable && (
                <td className="wt-table__check">
                  <input type="checkbox" className="wt-choice__control" aria-label={`Select ${String(r[(columns.find((c) => c.rowHeader) ?? columns[0]).key])}`} checked={selected.has(r.id)} onChange={() => toggle(r.id)} />
                </td>
              )}
              {columns.map((c) => {
                const content = c.cell ? c.cell(r) : String(r[c.key]);
                return c.rowHeader
                  ? <th key={c.key} scope="row" className="wt-table__primary" data-align={c.align}>{content}</th>
                  : <td key={c.key} data-align={c.align}>{content}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
