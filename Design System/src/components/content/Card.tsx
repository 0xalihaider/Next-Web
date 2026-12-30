import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../lib/cx';
import './content.css';

export interface CardProps extends Omit<ComponentPropsWithoutRef<'article'>, 'title'> {
  title?: ReactNode;
  /** When set, the title becomes a link and the whole card is clickable (one tab stop). */
  href?: string;
  headingLevel?: 2 | 3 | 4;
  media?: ReactNode;
  footer?: ReactNode;
  /** default = bordered surface; featured = stronger edge (one per group); ghost = no fill */
  variant?: 'default' | 'featured' | 'ghost';
  density?: 'default' | 'compact';
  /** Cuts the lower right corner at 60 degrees. Brand surfaces only, never product UI. */
  cut?: boolean;
}

export function Card({ title, href, headingLevel = 3, media, footer, variant = 'default', density = 'default', cut, className, children, ...rest }: CardProps) {
  const H = `h${headingLevel}` as const;
  return (
    <article className={cx('wt-card', cut && 'wt-cut', className)} data-variant={variant} data-density={density} data-interactive={href ? '' : undefined} {...rest}>
      {media && <div className="wt-card__media">{media}</div>}
      {title && <H className="wt-card__title">{href ? <a className="wt-card__link" href={href}>{title}</a> : title}</H>}
      {children && <div className="wt-card__body">{children}</div>}
      {footer && <div className="wt-card__footer">{footer}</div>}
    </article>
  );
}
