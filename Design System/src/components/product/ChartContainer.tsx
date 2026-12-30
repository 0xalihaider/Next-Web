'use client';

import { useId, useState, type ReactNode } from 'react';
import './product.css';

export interface ChartContainerProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
  /** Accessible alternative: the same data as a table. Always provide it. */
  table: ReactNode;
}

/** Frame for any visualisation: title, controls in one row, plot, and a screen-reader table. */
export function ChartContainer({ title, subtitle, actions, children, table }: ChartContainerProps) {
  const id = useId();
  return (
    <figure className="wt-chart" aria-labelledby={id}>
      <div className="wt-chart__head">
        <div>
          <figcaption id={id} className="wt-chart__title">{title}</figcaption>
          {subtitle && <p className="wt-chart__subtitle">{subtitle}</p>}
        </div>
        {actions}
      </div>
      <div className="wt-chart__plot">{children}</div>
      <div className="wt-sr-only">{table}</div>
    </figure>
  );
}

export interface BarDatum { label: string; value: number }

/**
 * Single-series column chart. Neutral bars; the current period in ink.
 * No legend (one series), 2px gaps, 4px rounded tops, hover/focus tooltip on a hit area wider than the bar.
 */
export function BarChart({ data, unit = '', currentIndex }: { data: BarDatum[]; unit?: string; currentIndex?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 600, H = 200, pad = { t: 8, r: 0, b: 24, l: 32 };
  const max = Math.max(...data.map((d) => d.value)) || 1;
  const nice = Math.ceil(max / 4 / 10) * 10 * 4 || 4;
  const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
  const step = iw / data.length, bw = Math.max(4, step - 2 * 4);
  const y = (v: number) => pad.t + ih - (v / nice) * ih;
  const ticks = [0, nice / 4, nice / 2, (3 * nice) / 4, nice];
  return (
    <>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={`Column chart, ${data.length} values, peak ${max}${unit}`}>
        {ticks.map((t) => (
          <g key={t}>
            <line className="wt-chart__grid" x1={pad.l} x2={W} y1={y(t)} y2={y(t)} />
            <text className="wt-chart__axis" x={pad.l - 8} y={y(t) + 4} textAnchor="end">{t}</text>
          </g>
        ))}
        {data.map((d, i) => {
          const x = pad.l + i * step + (step - bw) / 2;
          const h = Math.max(0, y(0) - y(d.value));
          const r = Math.min(4, h / 2, bw / 2);
          const top = y(d.value);
          const path = `M${x},${y(0)} V${top + r} Q${x},${top} ${x + r},${top} H${x + bw - r} Q${x + bw},${top} ${x + bw},${top + r} V${y(0)} Z`;
          return (
            <g key={d.label}>
              <rect className="wt-chart__hit" role="img" x={pad.l + i * step} y={pad.t} width={step} height={ih} tabIndex={0} aria-label={`${d.label}: ${d.value}${unit}`}
                onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} />
              <path className="wt-chart__bar" d={path} data-current={i === currentIndex ? '' : undefined} />
              <text className="wt-chart__axis" x={x + bw / 2} y={H - 6} textAnchor="middle">{d.label}</text>
            </g>
          );
        })}
      </svg>
      {hover !== null && (
        <div className="wt-chart__tip" style={{ left: `${((pad.l + hover * step + step / 2) / W) * 100}%`, top: `${(y(data[hover].value) / H) * 100}%` }}>
          {data[hover].label} · <strong>{data[hover].value}{unit}</strong>
        </div>
      )}
    </>
  );
}
