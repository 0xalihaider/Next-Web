import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../../lib/cx';
import './status.css';

export type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'running';

export interface BadgeProps extends ComponentPropsWithoutRef<'span'> {
  /** Colour carries meaning. Neutral is the default; never colour a badge for decoration. */
  tone?: Tone;
  shape?: 'square' | 'pill';
}

/** Static metadata: a status, a count, a version. Not interactive. */
export function Badge({ tone = 'neutral', shape = 'square', className, ...rest }: BadgeProps) {
  return <span className={cx('wt-badge', className)} data-tone={tone} data-shape={shape} {...rest} />;
}
