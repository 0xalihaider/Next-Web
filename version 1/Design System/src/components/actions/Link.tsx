import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cx } from '../../lib/cx';
import './actions.css';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** accent = inline link in prose (default); neutral = primary text colour; quiet = navigation-like, no underline */
  tone?: 'accent' | 'neutral' | 'quiet';
  /** Opens in a new tab, adds rel="noopener noreferrer", an icon and screen-reader text. */
  external?: boolean;
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ tone = 'accent', external, className, children, ...rest }, ref) {
  return (
    <a
      ref={ref}
      className={cx('wt-link', className)}
      data-tone={tone}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
      {external && (
        <>
          <ArrowUpRight className="wt-link__icon" aria-hidden="true" />
          <span className="wt-sr-only"> (opens in a new tab)</span>
        </>
      )}
    </a>
  );
});

/** Shorthand for external destinations. */
export function ExternalLink(props: Omit<LinkProps, 'external'>) {
  return <Link external {...props} />;
}
