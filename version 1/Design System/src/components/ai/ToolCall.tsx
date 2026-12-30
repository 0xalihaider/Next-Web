import type { ReactNode } from 'react';
import { ChevronRight, Wrench } from 'lucide-react';
import { StatusIndicator } from '../feedback/StatusIndicator';
import './ai.css';

export interface ToolCallProps {
  tool: string;
  summary: string;
  state: 'running' | 'success' | 'failed';
  duration?: string;
  input: string;
  output?: string;
  icon?: ReactNode;
  defaultOpen?: boolean;
}

/** One tool invocation by an agent: collapsed to a line, expandable to input and output. Native <details>. */
export function ToolCall({ tool, summary, state, duration, input, output, icon, defaultOpen }: ToolCallProps) {
  const label = state === 'running' ? 'Running' : state === 'success' ? 'Done' : 'Failed';
  return (
    <details className="wt-tool" open={defaultOpen}>
      <summary>
        <ChevronRight className="wt-tool__chev" aria-hidden="true" />
        <span className="wt-tool__icon" aria-hidden="true">{icon ?? <Wrench width={16} height={16} />}</span>
        <span className="wt-tool__name">{tool}</span>
        <span className="wt-tool__summary wt-truncate">{summary}</span>
        <span className="wt-tool__right">
          {duration && <span>{duration}</span>}
          <StatusIndicator status={state} label={label} />
        </span>
      </summary>
      <div className="wt-tool__body">
        <div><p className="wt-tool__label">Input</p><pre className="wt-tool__pre">{input}</pre></div>
        {output && <div><p className="wt-tool__label">Output</p><pre className="wt-tool__pre">{output}</pre></div>}
      </div>
    </details>
  );
}
