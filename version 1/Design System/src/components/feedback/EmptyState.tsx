import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import './feedback.css';

export interface EmptyStateProps {
  icon?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  /** danger turns this into an error state: say what failed and how to recover. */
  tone?: 'neutral' | 'danger';
  headingLevel?: 2 | 3 | 4;
  className?: string;
}

/** Empty and error states. An empty screen is an invitation to act, so include the next action. */
export function EmptyState({ icon, title, children, actions, tone = 'neutral', headingLevel = 3, className }: EmptyStateProps) {
  const H = `h${headingLevel}` as const;
  return (
    <div className={cx('wt-empty', className)} data-tone={tone} role={tone === 'danger' ? 'alert' : undefined}>
      {icon && <div className="wt-empty__icon" aria-hidden="true">{icon}</div>}
      <H className="wt-empty__title">{title}</H>
      {children && <p className="wt-empty__body">{children}</p>}
      {actions && <div className="wt-empty__actions">{actions}</div>}
    </div>
  );
}

/** Error state preset. */
export function ErrorState(props: Omit<EmptyStateProps, 'tone'>) {
  return <EmptyState tone="danger" {...props} />;
}
