const LANES = {
  rule: { title: 'Use a rule', body: 'The answer is the same every time, so plain code does it. Cheaper, faster and easy to test.' },
  model: { title: 'Use a model', body: 'The input is free text. A model reads it, and a person checks what matters.' },
  person: { title: 'Ask a person', body: 'A mistake is costly or hard to undo. The system prepares the facts and waits.' },
  nothing: { title: 'Change nothing', body: 'The work does not need software. We will say so.' },
};

const TASKS: Array<[id: string, label: string, lane: keyof typeof LANES]> = [
  ['total', 'Add up an invoice', 'rule'],
  ['sort', 'Sort customer emails', 'model'],
  ['pay', 'Release a $9,000 payment', 'person'],
  ['route', 'Send a form to the right team', 'rule'],
  ['draft', 'Draft a reply to a complaint', 'model'],
  ['report', 'Automate a report nobody reads', 'nothing'],
];

/** Pick a task, see how we would handle it. Native radios and :has(), no script. */
export function Chooser() {
  return (
    <div className="s-chooser">
      <fieldset>
        <legend>Pick a task</legend>
        {TASKS.map(([id, label], i) => (
          <label key={id}>
            <input type="radio" name="task" value={id} defaultChecked={i === 0} />
            {label}
          </label>
        ))}
      </fieldset>
      <div aria-live="polite">
        {TASKS.map(([id, label, lane]) => {
          const { title, body } = LANES[lane];
          return (
            <div key={id} className="s-answer" data-task={id} data-lane={lane}>
              <p className="s-answer__task">{label}</p>
              <h3>{title}</h3>
              <p className="wt-type-body-lg">{body}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
