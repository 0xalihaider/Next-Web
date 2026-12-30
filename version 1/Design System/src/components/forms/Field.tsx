'use client';

import { createContext, useContext, useId, type AriaAttributes, type ReactNode } from 'react';
import { CircleAlert } from 'lucide-react';
import { cx } from '../../lib/cx';
import './forms.css';

interface FieldContextValue { id: string; descriptionId?: string; errorId?: string; invalid: boolean; required: boolean }
const FieldContext = createContext<FieldContextValue | null>(null);

/**
 * Wires a control to its label, description and error with the right ids.
 * Controls read this context, so callers never hand-write aria-describedby.
 */
type FieldWired = { id?: string; 'aria-describedby'?: string; 'aria-invalid'?: AriaAttributes['aria-invalid']; required?: boolean };
export function useFieldProps<P extends FieldWired>(props: P): P {
  const field = useContext(FieldContext);
  if (!field) return props;
  const describedBy = [props['aria-describedby'], field.descriptionId, field.errorId].filter(Boolean).join(' ') || undefined;
  return {
    ...props,
    id: props.id ?? field.id,
    'aria-describedby': describedBy,
    'aria-invalid': field.invalid || props['aria-invalid'] || undefined,
    required: props.required ?? (field.required || undefined),
  };
}

export interface FieldProps {
  label: ReactNode;
  /** Help text under the label. Linked with aria-describedby. */
  description?: ReactNode;
  /** Validation message. Its presence marks the control invalid. Shown after the user leaves the field or submits. */
  error?: ReactNode;
  required?: boolean;
  /** Marks optional fields instead of required ones (preferred when most fields are required). */
  optional?: boolean;
  id?: string;
  className?: string;
  children: ReactNode;
}

export function Field({ label, description, error, required = false, optional, id, className, children }: FieldProps) {
  const auto = useId();
  const fieldId = id ?? `f${auto}`;
  const value: FieldContextValue = {
    id: fieldId,
    descriptionId: description ? `${fieldId}-desc` : undefined,
    errorId: error ? `${fieldId}-err` : undefined,
    invalid: Boolean(error),
    required,
  };
  return (
    <FieldContext.Provider value={value}>
      <div className={cx('wt-field', className)}>
        <label className="wt-field__label" htmlFor={fieldId}>
          {label}
          {optional && <span className="wt-field__optional">(optional)</span>}
        </label>
        {description && <p className="wt-field__description" id={value.descriptionId}>{description}</p>}
        {children}
        <ValidationMessage id={value.errorId}>{error}</ValidationMessage>
      </div>
    </FieldContext.Provider>
  );
}

/** Rendered by Field. Use directly only for custom layouts. Lives in the DOM so screen readers read it with the control. */
export function ValidationMessage({ id, children }: { id?: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p className="wt-field__message" id={id}>
      <CircleAlert aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function FieldDescription({ id, children }: { id?: string; children: ReactNode }) {
  return <p className="wt-field__description" id={id}>{children}</p>;
}
