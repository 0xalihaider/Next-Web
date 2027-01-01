'use client';

import { useId } from 'react';
import { cx } from '../../lib/cx';
import './feedback.css';

export interface ProgressProps {
  label: string;
  /** 0–100. Omit for indeterminate. */
  value?: number;
  tone?: 'neutral' | 'signal' | 'success' | 'danger';
  showValue?: boolean;
  className?: string;
}

/** Determinate or indeterminate progress. The bar animates with transform only. */
export function Progress({ label, value, tone = 'neutral', showValue = true, className }: ProgressProps) {
  const id = useId();
  const indeterminate = value === undefined;
  const v = Math.max(0, Math.min(100, value ?? 0));
  return (
    <div className={cx('wt-progress', className)} data-tone={tone} data-indeterminate={indeterminate || undefined}>
      <div className="wt-progress__head">
        <span id={id}>{label}</span>
        {showValue && !indeterminate && <span className="wt-progress__value">{Math.round(v)}%</span>}
      </div>
      <div className="wt-progress__track" role="progressbar" aria-labelledby={id} aria-valuemin={0} aria-valuemax={100} aria-valuenow={indeterminate ? undefined : v}>
        <div className="wt-progress__bar" style={indeterminate ? undefined : { transform: `scaleX(${v / 100})` }} />
      </div>
    </div>
  );
}
