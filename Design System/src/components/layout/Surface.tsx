import type { ComponentPropsWithoutRef, ElementType } from 'react';
import { cx } from '../../lib/cx';
import './layout.css';

export interface SurfaceProps extends ComponentPropsWithoutRef<'div'> {
  /** flat = border only (default), raised = shadow + raised fill (floating UI), inset = sunken well */
  elevation?: 'flat' | 'raised' | 'inset';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  as?: ElementType;
}

/** The base box every card, panel and well is built from. */
export function Surface({ elevation = 'flat', padding = 'md', as: Tag = 'div', className, ...rest }: SurfaceProps) {
  return <Tag className={cx('wt-surface', className)} data-elevation={elevation} data-padding={padding} {...rest} />;
}
