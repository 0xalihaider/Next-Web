import type { CSSProperties, ComponentPropsWithoutRef, ElementType } from 'react';
import { cx } from '../../lib/cx';
import type { SpaceStep } from './Stack';
import './layout.css';

export interface GridProps extends ComponentPropsWithoutRef<'div'> {
  /** Fixed column count that collapses 1 → 2 → n at 48rem / 64rem. Omit for an auto-fit grid. */
  columns?: 2 | 3 | 4 | 12;
  /** Minimum track width for auto-fit grids. */
  min?: string;
  gap?: SpaceStep;
  as?: ElementType;
}

export function Grid({ columns, min, gap = 6, as: Tag = 'div', className, style, ...rest }: GridProps) {
  return (
    <Tag
      className={cx('wt-grid', className)}
      data-columns={columns}
      style={{ '--_grid-gap': `var(--wt-space-${gap})`, ...(min ? { '--_grid-min': min } : {}), ...style } as CSSProperties}
      {...rest}
    />
  );
}
