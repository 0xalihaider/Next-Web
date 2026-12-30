import type { ReactNode } from 'react';
import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react';
import { cx } from '../../lib/cx';
import './alert.css';

export interface AlertProps {
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  /** Slot for a dismiss IconButton. */
  dismiss?: ReactNode;
  /** Use "alert" only for urgent, interrupting errors; status for everything else. */
  role?: 'status' | 'alert' | 'none';
  className?: string;
}

const icons = { info: Info, success: CircleCheck, warning: TriangleAlert, danger: CircleAlert };

/** Inline, persistent message tied to a page or section. For transient confirmations use Toast. */
export function Alert({ tone = 'info', title, children, actions, dismiss, role = 'status', className }: AlertProps) {
  const Icon = icons[tone];
  return (
    <div className={cx('wt-alert', className)} data-tone={tone} role={role === 'none' ? undefined : role}>
      <Icon aria-hidden="true" />
      <div>
        <p className="wt-alert__title">{title}</p>
        {children && <div className="wt-alert__body">{children}</div>}
        {actions && <div className="wt-alert__actions">{actions}</div>}
      </div>
      {dismiss}
    </div>
  );
}
