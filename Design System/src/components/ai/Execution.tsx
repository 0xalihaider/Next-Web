'use client';

import { useMemo, useState } from 'react';
import { AgentStatus, type AgentState } from './AgentStatus';
import { FilterChip } from '../product/Toolbar';
import './ai.css';

export interface RunStep { label: string; state: 'pending' | 'done' | 'running' | 'failed' }

/** Header of one workflow run: state, id, timing, and a step bar. */
export function ExecutionStatus({ runId, state, started, duration, steps, trigger }: { runId: string; state: AgentState; started: string; duration: string; steps: RunStep[]; trigger: string }) {
  const done = steps.filter((s) => s.state === 'done').length;
  return (
    <section className="wt-run" aria-label={`Run ${runId}`}>
      <div className="wt-run__head">
        <AgentStatus state={state} />
        <span className="wt-run__id">{runId}</span>
        <span className="wt-run__meta">
          <span>Started <b>{started}</b></span>
          <span>Duration <b>{duration}</b></span>
          <span>Trigger <b>{trigger}</b></span>
        </span>
      </div>
      <ol className="wt-steps" aria-label={`${done} of ${steps.length} steps complete`}>
        {steps.map((s) => (
          <li key={s.label} className="wt-steps__item" data-state={s.state}>
            <span className="wt-steps__bar" aria-hidden="true" />
            <span className="wt-truncate">{s.label}<span className="wt-sr-only">: {s.state}</span></span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export interface LogLine { id: string; time: string; level: 'info' | 'warn' | 'error' | 'debug'; message: string }

/** Execution log. Monospace, filterable by level, scrolls inside its frame. */
export function ExecutionLog({ lines, label = 'Execution log' }: { lines: LogLine[]; label?: string }) {
  const [levels, setLevels] = useState<Set<LogLine['level']>>(new Set(['info', 'warn', 'error']));
  const shown = useMemo(() => lines.filter((l) => levels.has(l.level)), [lines, levels]);
  const toggle = (l: LogLine['level']) => { const s = new Set(levels); if (s.has(l)) s.delete(l); else s.add(l); setLevels(s); };
  return (
    <section className="wt-log" aria-label={label}>
      <div className="wt-log__bar" role="toolbar" aria-label="Log levels">
        {(['info', 'warn', 'error', 'debug'] as const).map((l) => <FilterChip key={l} label={l} active={levels.has(l)} onToggle={() => toggle(l)} />)}
        <span className="wt-type-meta wt-text-muted" style={{ marginLeft: 'auto' }}>{shown.length} lines</span>
      </div>
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <ol className="wt-log__lines" tabIndex={0} aria-label="Log lines">
        {shown.map((l) => (
          <li key={l.id} className="wt-log__line" data-level={l.level}>
            <span className="wt-log__time">{l.time}</span>
            <span className="wt-log__level">{l.level}</span>
            <span className="wt-log__msg">{l.message}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
