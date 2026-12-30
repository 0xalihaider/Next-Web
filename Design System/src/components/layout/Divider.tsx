import { cx } from '../../lib/cx';
import './layout.css';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  tone?: 'default' | 'subtle';
  /** Decorative dividers are hidden from assistive tech. Set false when the rule separates content semantically. */
  decorative?: boolean;
  className?: string;
}

export function Divider({ orientation = 'horizontal', tone = 'default', decorative = true, className }: DividerProps) {
  return (
    <div
      className={cx('wt-divider', className)}
      data-orientation={orientation}
      data-tone={tone}
      role={decorative ? 'none' : 'separator'}
      aria-orientation={decorative ? undefined : orientation}
    />
  );
}
