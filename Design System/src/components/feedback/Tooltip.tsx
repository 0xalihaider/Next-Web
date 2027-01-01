'use client';

import type { ReactNode } from 'react';
import { Tooltip as T } from 'radix-ui';
import './feedback.css';

export const TooltipProvider = T.Provider;

export interface TooltipProps {
  content: ReactNode;
  /** Keyboard shortcut shown after the content, e.g. "⌘K". */
  shortcut?: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
  children: ReactNode;
}

/**
 * Supplementary hint on hover and keyboard focus. Never the only place information lives,
 * and never on disabled controls (they cannot receive focus).
 */
export function Tooltip({ content, shortcut, side = 'top', children }: TooltipProps) {
  return (
    <T.Root delayDuration={400}>
      <T.Trigger asChild>{children}</T.Trigger>
      <T.Portal>
        <T.Content className="wt-tooltip" side={side} sideOffset={6} collisionPadding={8}>
          {content}
          {shortcut && <kbd>{shortcut}</kbd>}
        </T.Content>
      </T.Portal>
    </T.Root>
  );
}
