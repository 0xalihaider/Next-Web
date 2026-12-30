'use client';

import { useId, useRef, type ReactNode } from 'react';
import { Play } from 'lucide-react';
import { Button } from '../actions/Button';
import './ai.css';

export interface PromptEditorProps {
  value: string;
  onChange: (v: string) => void;
  onRun: () => void;
  label: string;
  variables?: string[];
  /** Model selector or other controls for the bar. */
  controls?: ReactNode;
  running?: boolean;
  placeholder?: string;
  maxChars?: number;
}

/** Prompt authoring: monospace text, insertable {{variables}}, a count, ⌘/Ctrl+Enter to run. */
export function PromptEditor({ value, onChange, onRun, label, variables = [], controls, running, placeholder, maxChars = 8000 }: PromptEditorProps) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const id = useId();
  const insert = (v: string) => {
    const el = ref.current; if (!el) return;
    const token = `{{${v}}}`; const s = el.selectionStart, e = el.selectionEnd;
    onChange(value.slice(0, s) + token + value.slice(e));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + token.length, s + token.length); });
  };
  const over = value.length > maxChars;
  return (
    <div className="wt-prompt">
      <label htmlFor={id} className="wt-sr-only">{label}</label>
      <textarea
        ref={ref} id={id} value={value} placeholder={placeholder} spellCheck={false} aria-describedby={`${id}-count`} aria-invalid={over || undefined}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && !running) { e.preventDefault(); onRun(); } }}
      />
      {variables.length > 0 && (
        <div className="wt-prompt__vars">
          <span>Insert variable</span>
          {variables.map((v) => <button key={v} type="button" className="wt-prompt__var" onClick={() => insert(v)}>{`{{${v}}}`}</button>)}
        </div>
      )}
      <div className="wt-prompt__bar">
        <span className="wt-prompt__count" id={`${id}-count`} style={over ? { color: 'var(--wt-status-danger-fg)' } : undefined}>
          {value.length.toLocaleString()} / {maxChars.toLocaleString()} characters
        </span>
        {controls}
        <Button variant="primary" size="sm" leadingIcon={<Play aria-hidden />} onClick={onRun} loading={running} disabled={over || !value.trim()}>
          Run prompt <kbd aria-hidden="true" style={{ marginLeft: 4, background: 'transparent', color: 'inherit', borderColor: 'currentColor', opacity: 0.6 }}>⌘↵</kbd>
        </Button>
      </div>
    </div>
  );
}
