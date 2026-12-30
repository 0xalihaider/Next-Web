import type { CSSProperties } from 'react';
import { cx } from '../../lib/cx';
import './feedback.css';

export interface SkeletonProps {
  shape?: 'block' | 'text' | 'circle';
  width?: CSSProperties['width'];
  height?: CSSProperties['height'];
  className?: string;
}

/**
 * Placeholder with the final dimensions of the content it stands for (prevents layout shift).
 * Decorative: wrap the loading region in aria-busy="true" and announce once.
 */
export function Skeleton({ shape = 'block', width, height, className }: SkeletonProps) {
  return <span className={cx('wt-skeleton', className)} data-shape={shape} style={{ width, height }} aria-hidden="true" />;
}
