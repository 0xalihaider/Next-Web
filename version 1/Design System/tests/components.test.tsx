import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import {
  ApprovalRequest, Button, Checkbox, DataTable, Dialog, Field, IconButton, Input, Switch, Tabs, WorkflowCanvas, Alert, AgentCard, Progress, Pagination,
} from '../src/components';

async function expectNoAxeViolations(container: HTMLElement) {
  const r = await axe.run(container, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
  expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
}

describe('Button', () => {
  it('renders a native button by default and an anchor with href', () => {
    render(<><Button>Save changes</Button><Button href="/contact">Contact us</Button></>);
    expect(screen.getByRole('button', { name: 'Save changes' })).toHaveProperty('type', 'button');
    expect(screen.getByRole('link', { name: 'Contact us' }).getAttribute('href')).toBe('/contact');
  });
  it('is busy and blocks clicks while loading', async () => {
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>Deploy</Button>);
    const b = screen.getByRole('button', { name: /Deploy/ });
    expect(b.getAttribute('aria-busy')).toBe('true');
    expect(b).toHaveProperty('disabled', true);
    await userEvent.click(b);
    expect(onClick).not.toHaveBeenCalled();
  });
  it('icon buttons always have an accessible name', () => {
    render(<IconButton label="Open settings" icon={<svg />} />);
    expect(screen.getByRole('button', { name: 'Open settings' })).toBeTruthy();
  });
});

describe('Field', () => {
  it('links label, description and error to the control', async () => {
    const { container } = render(<Field label="Work email" description="We reply here." error="Enter a valid email."><Input /></Field>);
    const input = screen.getByLabelText('Work email');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    const ids = input.getAttribute('aria-describedby')!.split(' ');
    expect(ids.map((id) => document.getElementById(id)?.textContent)).toEqual(['We reply here.', 'Enter a valid email.']);
    await expectNoAxeViolations(container);
  });
});

describe('Choice controls', () => {
  it('checkbox exposes mixed state', () => {
    render(<Checkbox label="All systems" indeterminate />);
    const cb = screen.getByRole('checkbox', { name: 'All systems' }) as HTMLInputElement;
    expect(cb.indeterminate).toBe(true);
  });
  it('switch toggles aria-checked and is labelled', async () => {
    const onChange = vi.fn();
    render(<Switch checked={false} onCheckedChange={onChange} label="Failure alerts" />);
    await userEvent.click(screen.getByRole('switch', { name: 'Failure alerts' }));
    expect(onChange).toHaveBeenCalledWith(true);
  });
});

describe('Tabs', () => {
  it('moves with arrow keys', async () => {
    render(<Tabs label="Run" items={[{ value: 'a', label: 'Overview', content: 'A' }, { value: 'b', label: 'Logs', content: 'B' }]} />);
    const first = screen.getByRole('tab', { name: 'Overview' });
    first.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(document.activeElement).toBe(screen.getByRole('tab', { name: 'Logs' }));
  });
});

describe('Dialog', () => {
  it('opens from its trigger, is named, and closes with Escape', async () => {
    render(<Dialog trigger={<Button>Pause agent</Button>} title="Pause this agent?" description="Runs stop." />);
    await userEvent.click(screen.getByRole('button', { name: 'Pause agent' }));
    expect(screen.getByRole('dialog', { name: 'Pause this agent?' })).toBeTruthy();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

describe('DataTable', () => {
  const rows = [{ id: '1', name: 'Beta', runs: 3 }, { id: '2', name: 'Alpha', runs: 9 }];
  it('sorts and reports aria-sort', async () => {
    render(<DataTable caption="Runs" rows={rows} columns={[{ key: 'name', header: 'Name', sortable: true, rowHeader: true }, { key: 'runs', header: 'Runs', sortable: true }]} />);
    await userEvent.click(screen.getByRole('button', { name: /Name/ }));
    expect(screen.getByRole('columnheader', { name: /Name/ }).getAttribute('aria-sort')).toBe('ascending');
    const firstRow = screen.getAllByRole('row')[1];
    expect(within(firstRow).getByRole('rowheader').textContent).toBe('Alpha');
  });
});

describe('AI components', () => {
  it('approval asks for a reason before rejecting', async () => {
    const onReject = vi.fn();
    render(<ApprovalRequest agent="Invoice intake" action="post a bill" reason="Over threshold" facts={[{ label: 'Amount', value: '$12,480.00' }]} onApprove={() => {}} onReject={onReject} />);
    await userEvent.click(screen.getByRole('button', { name: 'Reject' }));
    const confirm = screen.getByRole('button', { name: 'Reject step' });
    expect(confirm).toHaveProperty('disabled', true);
    await userEvent.type(screen.getByLabelText('Why are you rejecting this?'), 'Wrong PO');
    await userEvent.click(confirm);
    expect(onReject).toHaveBeenCalledWith('Wrong PO');
  });
  it('workflow nodes are named buttons in execution order', async () => {
    const onSelect = vi.fn();
    const { container } = render(<WorkflowCanvas label="Flow" onSelect={onSelect} nodes={[
      { id: 'b', kind: 'agent', title: 'Extract fields', col: 1, row: 0, state: 'running' },
      { id: 'a', kind: 'trigger', title: 'New email', col: 0, row: 0, state: 'done' },
    ]} edges={[{ from: 'a', to: 'b' }]} />);
    const buttons = screen.getAllByRole('button');
    expect(buttons[0].getAttribute('aria-label')).toMatch(/^New email\. Step 1 of 2\. Trigger\. Done\. Next: Extract fields\./);
    await userEvent.click(buttons[1]);
    expect(onSelect).toHaveBeenCalledWith('b');
    await expectNoAxeViolations(container);
  });
  it('agent card and feedback components pass axe', async () => {
    const { container } = render(<div>
      <AgentCard name="Invoice intake" role="Finance" state="running" description="Reads invoices." tools={['Gmail']} stats={[{ label: 'Runs', value: '42' }]} />
      <Alert tone="danger" title="Run failed">Retry the failed items.</Alert>
      <Progress label="Importing" value={40} />
      <Pagination page={2} pageCount={9} onPageChange={() => {}} />
    </div>);
    await expectNoAxeViolations(container);
  });
});
