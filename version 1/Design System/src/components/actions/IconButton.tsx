import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../lib/cx';
import type { ButtonSize, ButtonVariant } from './Button';
import './actions.css';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label' | 'children'> {
  /** Required accessible name. Also shown as the native tooltip unless `title` is set. */
  label: string;
  icon: ReactNode;
  variant?: Exclude<ButtonVariant, 'signal'>;
  size?: ButtonSize;
}

/** Square icon-only button. The label is mandatory so it can never ship unnamed. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, icon, variant = 'ghost', size = 'md', className, type = 'button', ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} aria-label={label} className={cx('wt-button', className)} data-variant={variant} data-size={size} data-icon-only {...rest}>
      {icon}
    </button>
  );
});
