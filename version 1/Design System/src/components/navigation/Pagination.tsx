'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../actions/Button';
import { IconButton } from '../actions/IconButton';
import './sections.css';

export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** e.g. "Showing 21–40 of 312 runs" */
  summary?: string;
}

function pages(page: number, count: number): Array<number | '…'> {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const set = new Set([1, count, page - 1, page, page + 1].filter((p) => p >= 1 && p <= count));
  const sorted = [...set].sort((a, b) => a - b);
  const out: Array<number | '…'> = [];
  sorted.forEach((p, i) => { if (i && p - sorted[i - 1] > 1) out.push('…'); out.push(p); });
  return out;
}

export function Pagination({ page, pageCount, onPageChange, summary }: PaginationProps) {
  return (
    <nav className="wt-pagination" aria-label="Pagination">
      {summary && <p className="wt-pagination__summary">{summary}</p>}
      <ul className="wt-pagination__pages" role="list">
        <li><IconButton label="Previous page" icon={<ChevronLeft aria-hidden />} size="sm" variant="secondary" disabled={page <= 1} onClick={() => onPageChange(page - 1)} /></li>
        {pages(page, pageCount).map((p, i) =>
          p === '…' ? <li key={`e${i}`} aria-hidden="true" style={{ display: 'grid', placeItems: 'center', width: 32, color: 'var(--wt-text-muted)' }}>…</li> : (
            <li key={p}>
              <Button size="sm" variant={p === page ? 'secondary' : 'ghost'} className="wt-pagination__page wt-tabular" aria-current={p === page ? 'page' : undefined} aria-label={`Page ${p}`} onClick={() => onPageChange(p)}>{p}</Button>
            </li>
          ),
        )}
        <li><IconButton label="Next page" icon={<ChevronRight aria-hidden />} size="sm" variant="secondary" disabled={page >= pageCount} onClick={() => onPageChange(page + 1)} /></li>
      </ul>
    </nav>
  );
}
