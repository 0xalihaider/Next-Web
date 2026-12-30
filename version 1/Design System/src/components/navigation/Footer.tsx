import type { ElementType, ReactNode } from 'react';
import { Container } from '../layout/Container';
import { Logo } from '../brand/Logo';
import './navigation.css';

export interface FooterColumn { heading: string; links: Array<{ label: string; href: string }> }

export function Footer({ columns, statement, legal, linkComponent: A = 'a' }: { columns: FooterColumn[]; statement: ReactNode; legal: ReactNode; linkComponent?: ElementType }) {
  return (
    <footer className="wt-footer" data-theme="dark">
      <Container>
        <div className="wt-footer__grid">
          <div className="wt-footer__brand">
            <p className="wt-footer__statement">{statement}</p>
            <Logo variant="horizontal" height={32} ground="dark" />
          </div>
          {columns.map((c) => (
            <nav key={c.heading} aria-label={c.heading}>
              <h2 className="wt-footer__heading">{c.heading}</h2>
              <ul className="wt-footer__links" role="list">
                {c.links.map((l) => <li key={l.label}><A href={l.href}>{l.label}</A></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <div className="wt-footer__legal">{legal}</div>
      </Container>
    </footer>
  );
}
