import type { ReactNode } from 'react';
import './demos.css';

/**
 * Frame shared by the service demos. They are interactive with no client JavaScript: each control is a
 * native radio, and CSS `:has()` shows the matching state.
 */
export function Demo({ kind, title, note, children }: { kind: string; title: string; note: string; children: ReactNode }) {
  return (
    <figure className="dm" data-demo={kind} aria-label={`${title}, an interactive example`}>
      <div className="dm__frame">
        <div className="dm__bar">
          <span>{title}</span>
          <span>Example · fictional data</span>
        </div>
        <div className="dm__body">{children}</div>
      </div>
      <figcaption>{note}</figcaption>
    </figure>
  );
}

export function Choices({ name, legend, options }: { name: string; legend: string; options: Array<[value: string, label: string]> }) {
  return (
    <fieldset className="dm-choices">
      <legend>{legend}</legend>
      {options.map(([value, label], i) => (
        <label key={value}>
          <input type="radio" name={name} value={value} defaultChecked={i === 0} />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
