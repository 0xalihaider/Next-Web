'use client';

import { useId, type ReactNode } from 'react';
import { cx } from '../../lib/cx';
import './forms.css';

export interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: ReactNode;
  disabled?: boolean;
  className?: string;
}

/**
 * Immediate on/off setting (takes effect without a Save button).
 * For a choice submitted with a form, use Checkbox.
 */
export function Switch({ checked, onCheckedChange, label, disabled, className }: SwitchProps) {
  const id = useId();
  return (
    <span className={cx('wt-switch', className)}>
      <button id={id} type="button" role="switch" aria-checked={checked} disabled={disabled} className="wt-switch__track" onClick={() => onCheckedChange(!checked)}>
        <span className="wt-switch__thumb" />
      </button>
      <label htmlFor={id}>{label}</label>
    </span>
  );
}
