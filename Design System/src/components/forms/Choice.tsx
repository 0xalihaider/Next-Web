'use client';

import { forwardRef, useEffect, useId, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../lib/cx';
import './forms.css';

interface ChoiceProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: ReactNode;
  description?: ReactNode;
}

export interface CheckboxProps extends ChoiceProps { indeterminate?: boolean }

/** Native checkbox, restyled. Label is always visible and clickable. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({ label, description, indeterminate, className, disabled, id, ...rest }, ref) {
  const inner = useRef<HTMLInputElement | null>(null);
  const auto = useId();
  const inputId = id ?? auto;
  useEffect(() => { if (inner.current) inner.current.indeterminate = Boolean(indeterminate); }, [indeterminate]);
  return (
    <label className={cx('wt-choice', className)} data-disabled={disabled || undefined} htmlFor={inputId}>
      <input
        ref={(el) => { inner.current = el; if (typeof ref === 'function') ref(el); else if (ref) ref.current = el; }}
        id={inputId} type="checkbox" className="wt-choice__control" disabled={disabled}
        aria-describedby={description ? `${inputId}-d` : undefined}
        aria-checked={indeterminate ? 'mixed' : undefined}
        {...rest}
      />
      <span className="wt-choice__label">{label}</span>
      {description && <span className="wt-choice__description" id={`${inputId}-d`}>{description}</span>}
    </label>
  );
});

export const Radio = forwardRef<HTMLInputElement, ChoiceProps>(function Radio({ label, description, className, disabled, id, ...rest }, ref) {
  const auto = useId();
  const inputId = id ?? auto;
  return (
    <label className={cx('wt-choice', className)} data-disabled={disabled || undefined} htmlFor={inputId}>
      <input ref={ref} id={inputId} type="radio" className="wt-choice__control" disabled={disabled} aria-describedby={description ? `${inputId}-d` : undefined} {...rest} />
      <span className="wt-choice__label">{label}</span>
      {description && <span className="wt-choice__description" id={`${inputId}-d`}>{description}</span>}
    </label>
  );
});

export interface ChoiceGroupProps { legend: ReactNode; children: ReactNode; className?: string; error?: ReactNode }

/** fieldset + legend for radio groups and related checkboxes. Arrow keys move between radios natively. */
export function ChoiceGroup({ legend, children, className, error }: ChoiceGroupProps) {
  const id = useId();
  return (
    <fieldset className={cx('wt-fieldset', className)} aria-describedby={error ? id : undefined}>
      <legend>{legend}</legend>
      {children}
      {error && <p className="wt-field__message" id={id}>{error}</p>}
    </fieldset>
  );
}
