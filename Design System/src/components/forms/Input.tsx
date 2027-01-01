'use client';

import { forwardRef, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import { useFieldProps } from './Field';
import './forms.css';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  leading?: ReactNode;
  trailing?: ReactNode;
}

/** Single-line text input. Put it inside <Field> for its label and messages. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ leading, trailing, className, ...rest }, ref) {
  const props = useFieldProps(rest);
  const input = <input ref={ref} className={cx('wt-input', className)} {...props} />;
  if (!leading && !trailing) return input;
  return (
    <div className="wt-input-wrap" data-leading={leading ? '' : undefined} data-trailing={trailing ? '' : undefined}>
      {leading && <span className="wt-input-wrap__leading" aria-hidden="true">{leading}</span>}
      {input}
      {trailing && <span className="wt-input-wrap__trailing">{trailing}</span>}
    </div>
  );
});

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea({ className, ...rest }, ref) {
  const props = useFieldProps(rest);
  return <textarea ref={ref} className={cx('wt-textarea', className)} {...props} />;
});

/**
 * Native <select>: fully accessible on every platform, including mobile pickers.
 * Use a Radix-based Combobox only when options need search or rich content.
 */
export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(function Select({ className, ...rest }, ref) {
  const props = useFieldProps(rest);
  return <select ref={ref} className={cx('wt-select', className)} {...props} />;
});
