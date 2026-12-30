import type { ReactNode } from 'react';
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import './product.css';

export interface MetricProps {
  label: string;
  value: ReactNode;
  unit?: string;
  /** Delta text, e.g. "−18% vs last week". */
  delta?: string;
  /** good/bad is about meaning, not direction: fewer failed runs is good. */
  trend?: 'good' | 'bad' | 'flat';
  direction?: 'up' | 'down' | 'flat';
}

/** One number that matters. Label quiet, value loud, delta coloured by meaning with an arrow (never colour alone). */
export function Metric({ label, value, unit, delta, trend = 'flat', direction = 'flat' }: MetricProps) {
  const Icon = direction === 'up' ? ArrowUpRight : direction === 'down' ? ArrowDownRight : Minus;
  return (
    <div className="wt-metric">
      <span className="wt-metric__label">{label}</span>
      <span className="wt-metric__value">{value}{unit && <small>{unit}</small>}</span>
      {delta && <span className="wt-metric__delta" data-trend={trend}><Icon aria-hidden="true" />{delta}</span>}
    </div>
  );
}

/** A row of metrics in one frame, divided by hairlines. Stat cards without the card repetition. */
export function MetricRow({ children, label }: { children: ReactNode; label: string }) {
  return <section className="wt-metric-row" aria-label={label}>{children}</section>;
}
