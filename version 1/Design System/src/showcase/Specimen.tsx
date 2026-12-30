import type { ReactNode } from 'react';
import { Check, X } from 'lucide-react';

export function DsSection({ id, title, intro, children }: { id: string; title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="ds-section" aria-labelledby={`${id}-h`}>
      <header className="ds-section__head">
        <h2 id={`${id}-h`}>{title}</h2>
        <p>{intro}</p>
      </header>
      {children}
    </section>
  );
}

export function Sub({ title, intro, children }: { title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <div className="ds-sub">
      <h3>{title}</h3>
      {intro && <p>{intro}</p>}
      {children}
    </div>
  );
}

export function Specimen({ children, note, code, stack, inset }: { children: ReactNode; note?: ReactNode; code?: string; stack?: boolean; inset?: boolean }) {
  return (
    <div className="ds-specimen">
      <div className="ds-specimen__stage" data-stack={stack || undefined} data-inset={inset || undefined}>{children}</div>
      {(note || code) && <div className="ds-specimen__note"><span>{note}</span>{code && <code>{code}</code>}</div>}
    </div>
  );
}

export function DoDont({ items }: { items: Array<{ kind: 'do' | 'dont'; title: string; body: string }> }) {
  return (
    <div className="ds-dodont">
      {items.map((i) => (
        <div key={i.title} data-kind={i.kind}>
          <b>{i.kind === 'do' ? <Check aria-hidden /> : <X aria-hidden />}<span>{i.kind === 'do' ? 'Do: ' : 'Don’t: '}{i.title}</span></b>
          <span>{i.body}</span>
        </div>
      ))}
    </div>
  );
}
