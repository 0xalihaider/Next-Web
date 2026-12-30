import { cx } from '../../lib/cx';
import './status.css';

export type Status = 'online' | 'running' | 'success' | 'paused' | 'warning' | 'failed' | 'error' | 'idle' | 'offline' | 'info';

export interface StatusIndicatorProps {
  status: Status;
  /** Visible text. Colour is never the only signal, so a label is required. */
  label: string;
  className?: string;
}

/** Dot + label. "running" pulses (static under reduced motion). */
export function StatusIndicator({ status, label, className }: StatusIndicatorProps) {
  return (
    <span className={cx('wt-status', className)} data-status={status}>
      <span className="wt-status__dot" aria-hidden="true" />
      {label}
    </span>
  );
}
