import type { ReactNode } from 'react';
import { CopyButton } from '../actions/CopyButton';
import './content.css';

export interface CodeBlockProps {
  code: string;
  /** Shown in the bar: a filename or language. */
  title?: ReactNode;
  /** Pre-highlighted markup. Plain text is rendered when omitted. Highlight at build time, never ship a runtime highlighter for marketing pages. */
  highlighted?: ReactNode;
  copyable?: boolean;
}

/** Scrollable, keyboard-focusable code with a copy action. */
export function CodeBlock({ code, title, highlighted, copyable = true }: CodeBlockProps) {
  return (
    <div className="wt-code">
      {(title || copyable) && (
        <div className="wt-code__bar">
          <span>{title}</span>
          {copyable && <CopyButton value={code} subject="code" size="sm" />}
        </div>
      )}
      {/* tabIndex lets keyboard users scroll long lines. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <pre tabIndex={0} aria-label={typeof title === 'string' ? `Code: ${title}` : 'Code'}><code>{highlighted ?? code}</code></pre>
    </div>
  );
}
