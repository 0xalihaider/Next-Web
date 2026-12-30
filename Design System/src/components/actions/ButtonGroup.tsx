import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../../lib/cx';
import './actions.css';

export interface ButtonGroupProps extends ComponentPropsWithoutRef<'div'> {
  /** Attached groups share borders (segmented look). Give the group an aria-label. */
  attached?: boolean;
}

export function ButtonGroup({ attached, className, ...rest }: ButtonGroupProps) {
  return <div role="group" className={cx('wt-button-group', className)} data-attached={attached || undefined} {...rest} />;
}
