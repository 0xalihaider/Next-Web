import { StatusIndicator, type Status } from '../feedback/StatusIndicator';

export type AgentState = 'idle' | 'running' | 'waiting' | 'paused' | 'failed' | 'offline' | 'succeeded';

const MAP: Record<AgentState, { status: Status; label: string }> = {
  idle: { status: 'idle', label: 'Idle' },
  running: { status: 'running', label: 'Running' },
  waiting: { status: 'warning', label: 'Waiting for approval' },
  paused: { status: 'paused', label: 'Paused' },
  failed: { status: 'failed', label: 'Failed' },
  offline: { status: 'offline', label: 'Offline' },
  succeeded: { status: 'success', label: 'Succeeded' },
};

/** The single vocabulary for agent and run states across every WOETECH product. */
export function AgentStatus({ state, label }: { state: AgentState; label?: string }) {
  const m = MAP[state];
  return <StatusIndicator status={m.status} label={label ?? m.label} />;
}
export const agentStateLabel = (s: AgentState) => MAP[s].label;
