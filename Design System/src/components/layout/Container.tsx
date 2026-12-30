import type { ComponentPropsWithoutRef, ElementType } from 'react';
import { cx } from '../../lib/cx';
import './layout.css';

export interface ContainerProps extends ComponentPropsWithoutRef<'div'> {
  /** default = 1280px content, wide = 1440px, reading = 672px (~68ch), narrow = 512px */
  size?: 'default' | 'wide' | 'reading' | 'narrow';
  as?: ElementType;
}

/** Centres content with the responsive page gutter. The only way to set page width. */
export function Container({ size = 'default', as: Tag = 'div', className, ...rest }: ContainerProps) {
  return <Tag className={cx('wt-container', className)} data-size={size === 'default' ? undefined : size} {...rest} />;
}
