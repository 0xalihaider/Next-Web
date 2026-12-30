'use client';

import { forwardRef } from 'react';
import { Search, X } from 'lucide-react';
import { Input, type InputProps } from './Input';
import { IconButton } from '../actions/IconButton';

export interface SearchInputProps extends Omit<InputProps, 'type' | 'leading' | 'trailing'> {
  /** Accessible name when there is no visible label. */
  label: string;
  onClear?: () => void;
  /** Shortcut hint, e.g. "/" or "⌘K". Decorative only; the shortcut must be wired by the caller. */
  shortcut?: string;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput({ label, onClear, shortcut, value, ...rest }, ref) {
  const hasValue = typeof value === 'string' ? value.length > 0 : false;
  return (
    <div role="search">
      <Input
        ref={ref}
        type="search"
        aria-label={label}
        value={value}
        leading={<Search />}
        trailing={hasValue && onClear ? <IconButton label="Clear search" icon={<X aria-hidden />} size="sm" onClick={onClear} /> : shortcut ? <kbd aria-hidden="true">{shortcut}</kbd> : undefined}
        {...rest}
      />
    </div>
  );
});
