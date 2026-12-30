'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { IconButton, type IconButtonProps } from './IconButton';

export interface CopyButtonProps extends Omit<IconButtonProps, 'icon' | 'label' | 'onClick'> {
  value: string;
  /** What is being copied, used in the label: "Copy API key". */
  subject?: string;
  onCopied?: () => void;
}

/** Copies a value and confirms with an icon swap plus a polite live-region message. */
export function CopyButton({ value, subject = 'to clipboard', onCopied, ...rest }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      onCopied?.();
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };
  const label = subject === 'to clipboard' ? 'Copy to clipboard' : `Copy ${subject}`;
  return (
    <>
      <IconButton {...rest} label={copied ? 'Copied' : label} icon={copied ? <Check aria-hidden /> : <Copy aria-hidden />} onClick={copy} />
      <span className="wt-sr-only" role="status" aria-live="polite">{copied ? 'Copied' : ''}</span>
    </>
  );
}
