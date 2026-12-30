'use client';

import type { ReactNode } from 'react';
import { Popover as P } from 'radix-ui';
import './overlays.css';

export interface PopoverProps {
  trigger: ReactNode;
  children: ReactNode;
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
  /** Accessible name for the popover region. */
  label: string;
}

/** Non-modal floating panel anchored to its trigger. Scales from the trigger, closes on Escape and outside click. */
export function Popover({ trigger, children, side = 'bottom', align = 'start', label }: PopoverProps) {
  return (
    <P.Root>
      <P.Trigger asChild>{trigger}</P.Trigger>
      <P.Portal>
        <P.Content className="wt-popover" side={side} align={align} sideOffset={8} collisionPadding={16} aria-label={label}>
          {children}
        </P.Content>
      </P.Portal>
    </P.Root>
  );
}
