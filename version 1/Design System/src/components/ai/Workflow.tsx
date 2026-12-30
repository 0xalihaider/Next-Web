'use client';

import type { ReactNode } from 'react';
import { Bot, GitBranch, Mail, ShieldCheck, Webhook, Wrench } from 'lucide-react';
import { StatusIndicator, type Status } from '../feedback/StatusIndicator';
import './ai.css';

export type NodeKind = 'trigger' | 'agent' | 'tool' | 'condition' | 'approval' | 'action';
export type NodeState = 'idle' | 'done' | 'running' | 'waiting' | 'failed' | 'skipped';

export interface WorkflowNodeData {
  id: string;
  kind: NodeKind;
  title: string;
  detail?: string;
  state?: NodeState;
  /** Grid position: column (left→right order of execution) and row. */
  col: number;
  row: number;
}
export interface WorkflowEdge { from: string; to: string; label?: string }

const KIND: Record<NodeKind, { label: string; icon: ReactNode }> = {
  trigger: { label: 'Trigger', icon: <Webhook aria-hidden /> },
  agent: { label: 'Agent', icon: <Bot aria-hidden /> },
  tool: { label: 'Tool', icon: <Wrench aria-hidden /> },
  condition: { label: 'Condition', icon: <GitBranch aria-hidden /> },
  approval: { label: 'Human approval', icon: <ShieldCheck aria-hidden /> },
  action: { label: 'Action', icon: <Mail aria-hidden /> },
};
const STATE: Record<NodeState, { status: Status; label: string }> = {
  idle: { status: 'idle', label: 'Not run' },
  done: { status: 'success', label: 'Done' },
  running: { status: 'running', label: 'Running' },
  waiting: { status: 'warning', label: 'Waiting' },
  failed: { status: 'failed', label: 'Failed' },
  skipped: { status: 'offline', label: 'Skipped' },
};

const NODE_W = 168, NODE_H = 104, GAP_X = 40, GAP_Y = 24;
const pos = (n: WorkflowNodeData) => ({ x: n.col * (NODE_W + GAP_X), y: n.row * (NODE_H + GAP_Y) });

export interface WorkflowCanvasProps {
  label: string;
  nodes: WorkflowNodeData[];
  edges: WorkflowEdge[];
  selectedId?: string;
  onSelect?: (id: string) => void;
}

/**
 * Read-and-select workflow view. Nodes are an ordered list of buttons (keyboard and screen-reader
 * friendly); edges are a decorative SVG layer described in each node's accessible name.
 * Below 48rem it becomes a vertical sequence. Editing (drag, connect) belongs to a dedicated
 * builder built on this same node anatomy.
 */
export function WorkflowCanvas({ label, nodes, edges, selectedId, onSelect }: WorkflowCanvasProps) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const W = Math.max(...nodes.map((n) => pos(n).x)) + NODE_W;
  const H = Math.max(...nodes.map((n) => pos(n).y)) + NODE_H;
  const ordered = [...nodes].sort((a, b) => a.col - b.col || a.row - b.row);
  const edgeState = (e: WorkflowEdge) => {
    const a = byId.get(e.from)?.state, b = byId.get(e.to)?.state;
    if (b === 'running' || b === 'waiting') return 'active';
    if (a === 'done' && (b === 'done' || b === 'failed')) return 'done';
    return 'idle';
  };
  return (
    <div className="wt-flow" role="region" aria-label={label}>
      <div className="wt-flow__stage" style={{ width: W, height: H }}>
        <svg className="wt-flow__edges" width={W} height={H} aria-hidden="true">
          {edges.map((e) => {
            const a = byId.get(e.from), b = byId.get(e.to);
            if (!a || !b) return null;
            const p = pos(a), q = pos(b);
            const x1 = p.x + NODE_W, y1 = p.y + NODE_H / 2, x2 = q.x, y2 = q.y + NODE_H / 2;
            const mx = (x1 + x2) / 2;
            // Level, then 60 degrees where the gap is wide enough, then level: the same line as the rest of the system.
            const run = Math.min(Math.abs(y2 - y1) / Math.tan(Math.PI / 3), (x2 - x1) * 0.8);
            return (
              <g key={`${e.from}-${e.to}`}>
                <path className="wt-flow__edge" data-state={edgeState(e)} d={`M${x1},${y1} H${mx - run / 2} L${mx + run / 2},${y2} H${x2}`} />
                {e.label && <text className="wt-flow__edge-label" x={mx} y={(y1 + y2) / 2 - 6} textAnchor="middle">{e.label}</text>}
              </g>
            );
          })}
        </svg>
        <ol className="wt-flow__nodes">
          {ordered.map((n, i) => {
            const st = STATE[n.state ?? 'idle'];
            const next = edges.filter((e) => e.from === n.id).map((e) => byId.get(e.to)?.title).filter(Boolean);
            return (
              <WorkflowNode key={n.id} node={n} style={{ left: pos(n).x, top: pos(n).y }} selected={selectedId === n.id}
                onSelect={onSelect} statusLabel={st.label} status={st.status}
                description={`Step ${i + 1} of ${nodes.length}. ${KIND[n.kind].label}. ${st.label}.${next.length ? ` Next: ${next.join(', ')}.` : ''}`} />
            );
          })}
        </ol>
      </div>
    </div>
  );
}

interface WorkflowNodeProps {
  node: WorkflowNodeData;
  style?: React.CSSProperties;
  selected?: boolean;
  onSelect?: (id: string) => void;
  status: Status;
  statusLabel: string;
  description: string;
}

/** Automation node anatomy: kind tile, type, title, one line of detail, state. Used by canvas and builder. */
export function WorkflowNode({ node, style, selected, onSelect, status, statusLabel, description }: WorkflowNodeProps) {
  const k = KIND[node.kind];
  return (
    <li className="wt-node" data-kind={node.kind} data-state={node.state} data-selected={selected || undefined} style={{ ...style, ['--_w' as string]: `${NODE_W}px`, minHeight: NODE_H }}>
      <button type="button" className="wt-node__select" aria-label={`${node.title}. ${description}`} aria-pressed={selected} onClick={() => onSelect?.(node.id)} />
      <span className="wt-node__port" data-side="in" aria-hidden="true" />
      <span className="wt-node__port" data-side="out" aria-hidden="true" />
      <div className="wt-node__top">
        <span className="wt-node__kind">{k.icon}</span>
        <span className="wt-node__type">{k.label}</span>
      </div>
      <div>
        <p className="wt-node__title">{node.title}</p>
        {node.detail && <p className="wt-node__detail wt-truncate">{node.detail}</p>}
      </div>
      <StatusIndicator status={status} label={statusLabel} />
    </li>
  );
}
