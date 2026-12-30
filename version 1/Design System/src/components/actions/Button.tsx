import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode, type Ref } from 'react';
import { cx } from '../../lib/cx';
import { Spinner } from '../feedback/Spinner';
import './actions.css';

export type ButtonVariant = 'signal' | 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  /**
   * signal    – the single most important action in a view (coral, slanted edge). One per view.
   * primary   – strong neutral action (ink, slanted edge). Use when signal is already used or the context is product UI.
   * secondary – default for everything else.
   * ghost     – low-emphasis actions in toolbars and dense rows.
   * danger    – destructive actions, always paired with a confirmation.
   */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner, keeps the width, sets aria-busy and blocks clicks. */
  loading?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  fullWidth?: boolean;
  children?: ReactNode;
}

type AsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
export type ButtonProps = AsButton | AsLink;

/** Renders <button>, or <a> when href is given. Never a div. */
export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(function Button(props, ref) {
  const { variant = 'secondary', size = 'md', loading, leadingIcon, trailingIcon, fullWidth, className, children, ...rest } = props;
  const shared = {
    className: cx('wt-button', className),
    'data-variant': variant,
    'data-size': size,
    'data-loading': loading || undefined,
    'data-full-width': fullWidth || undefined,
    'aria-busy': loading || undefined,
  };
  const content = (
    <>
      {leadingIcon}
      {children}
      {trailingIcon}
      {loading && (
        <span className="wt-button__spinner">
          <Spinner size="sm" label="Loading" />
        </span>
      )}
    </>
  );
  if ('href' in rest && rest.href !== undefined) {
    const anchor = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return <a ref={ref as Ref<HTMLAnchorElement>} {...shared} {...anchor}>{content}</a>;
  }
  const { type = 'button', disabled, ...button } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button ref={ref as Ref<HTMLButtonElement>} type={type} disabled={disabled || loading} {...shared} {...button}>
      {content}
    </button>
  );
});
