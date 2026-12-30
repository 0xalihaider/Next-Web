'use client';

import type { ReactNode } from 'react';
import { Dialog as D } from 'radix-ui';
import { X } from 'lucide-react';
import { IconButton } from '../actions/IconButton';
import './overlays.css';

export interface DialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the dialog. Focus returns to it on close. */
  trigger?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Footer actions. Order: secondary first, primary last (right-aligned). */
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  children?: ReactNode;
}

/**
 * Modal dialog. Radix handles focus trap, Escape, scroll lock, inert background and focus return.
 * Below 30rem it becomes a bottom sheet.
 */
export function Dialog({ open, onOpenChange, trigger, title, description, footer, size = 'md', children }: DialogProps) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <D.Trigger asChild>{trigger}</D.Trigger>}
      <D.Portal>
        <D.Overlay className="wt-overlay" />
        <D.Content className="wt-dialog" data-size={size}>
          <div className="wt-dialog__header">
            <D.Title className="wt-dialog__title">{title}</D.Title>
            {description ? <D.Description className="wt-dialog__description">{description}</D.Description> : <D.Description className="wt-sr-only">{title}</D.Description>}
          </div>
          {children && <div className="wt-dialog__body">{children}</div>}
          {footer && <div className="wt-dialog__footer">{footer}</div>}
          <D.Close asChild>
            <IconButton className="wt-dialog__close" label="Close" icon={<X aria-hidden />} size="sm" />
          </D.Close>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}

/** Wrap a footer button to close the dialog without extra state. */
export const DialogClose = D.Close;

export interface DrawerProps extends Omit<DialogProps, 'size'> {
  side?: 'right' | 'left';
}

/** Side panel for detail views and settings that keep page context. Same behaviour as Dialog. */
export function Drawer({ open, onOpenChange, trigger, title, description, footer, side = 'right', children }: DrawerProps) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <D.Trigger asChild>{trigger}</D.Trigger>}
      <D.Portal>
        <D.Overlay className="wt-overlay" />
        <D.Content className="wt-drawer" data-side={side}>
          <div className="wt-dialog__header">
            <D.Title className="wt-dialog__title">{title}</D.Title>
            {description ? <D.Description className="wt-dialog__description">{description}</D.Description> : <D.Description className="wt-sr-only">{title}</D.Description>}
          </div>
          <div className="wt-dialog__body">{children}</div>
          {footer && <div className="wt-dialog__footer">{footer}</div>}
          <D.Close asChild>
            <IconButton className="wt-dialog__close" label="Close panel" icon={<X aria-hidden />} size="sm" />
          </D.Close>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
