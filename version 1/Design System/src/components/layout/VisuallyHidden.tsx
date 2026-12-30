import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../../lib/cx';

/** Content for screen readers only: icon-button labels, extra context on links. */
export function VisuallyHidden({ className, ...rest }: ComponentPropsWithoutRef<'span'>) {
  return <span className={cx('wt-sr-only', className)} {...rest} />;
}
