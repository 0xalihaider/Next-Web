'use client';

import { useEffect, useState, type ElementType, type ReactNode } from 'react';
import { Dialog as D, NavigationMenu as N } from 'radix-ui';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Container } from '../layout/Container';
import { Logo } from '../brand/Logo';
import { IconButton } from '../actions/IconButton';
import './navigation.css';

export interface NavChild { label: string; href: string; description?: string }
export interface NavItem { label: string; href?: string; children?: NavChild[]; current?: boolean }

export interface HeaderProps {
  items: NavItem[];
  /** Right-side actions on desktop, e.g. a ghost "Contact" and one signal CTA. */
  actions?: ReactNode;
  /** Actions repeated at the bottom of the mobile menu, full width. */
  mobileActions?: ReactNode;
  homeHref?: string;
  /** Extra controls that stay visible on every width (e.g. theme toggle). */
  utilities?: ReactNode;
  /** Anchor renderer for internal links, e.g. next/link. Defaults to a plain <a>. */
  linkComponent?: ElementType;
}

/**
 * Site header: skip link, logo, primary navigation (disclosure panels via Radix NavigationMenu,
 * not role="menu"), actions. Below 64rem the nav moves into a full-screen menu.
 */
export function Header({ items, actions, mobileActions, homeHref = '#', utilities, linkComponent: A = 'a' }: HeaderProps) {
  const [open, setOpen] = useState(false);
  // The full-screen menu belongs to narrow viewports only; rotating or resizing closes it.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 64rem)');
    const close = () => wide.matches && setOpen(false);
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);
  return (
    <>
      <a className="wt-skip-link" href="#main">Skip to content</a>
      <header className="wt-header">
        <Container className="wt-header__inner">
          <A className="wt-header__brand" href={homeHref} aria-label="WOETECH home">
            <Logo variant="horizontal" height={24} />
          </A>
          <PrimaryNavigation items={items} linkComponent={A} />
          <div className="wt-header__actions">
            {utilities}
            <div className="wt-header__desktop-only">{actions}</div>
            <MobileNavigation open={open} onOpenChange={setOpen} items={items} actions={mobileActions ?? actions} utilities={utilities} linkComponent={A} />
          </div>
        </Container>
      </header>
    </>
  );
}

export function PrimaryNavigation({ items, linkComponent: A = 'a' }: { items: NavItem[]; linkComponent?: ElementType }) {
  return (
    <N.Root className="wt-header__nav" aria-label="Primary" delayDuration={150}>
      <N.List className="wt-nav-list">
        {items.map((item) =>
          item.children ? (
            <N.Item key={item.label} style={{ position: 'relative' }}>
              <N.Trigger className="wt-nav-link">
                {item.label}
                <ChevronDown aria-hidden="true" />
              </N.Trigger>
              <N.Content className="wt-nav-panel">
                <ul className="wt-nav-panel__inner" role="list">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <N.Link className="wt-nav-panel__link" asChild>
                        <A href={c.href}>
                          <span className="wt-nav-panel__title">{c.label}</span>
                          {c.description && <span className="wt-nav-panel__desc">{c.description}</span>}
                        </A>
                      </N.Link>
                    </li>
                  ))}
                </ul>
              </N.Content>
            </N.Item>
          ) : (
            <N.Item key={item.label}>
              <N.Link className="wt-nav-link" active={item.current} asChild>
                <A href={item.href} aria-current={item.current ? 'page' : undefined}>{item.label}</A>
              </N.Link>
            </N.Item>
          ),
        )}
      </N.List>
    </N.Root>
  );
}

export interface MobileNavigationProps { open: boolean; onOpenChange: (o: boolean) => void; items: NavItem[]; actions?: ReactNode; utilities?: ReactNode; linkComponent?: ElementType }

/** Full-screen menu for narrow viewports. Large tap targets (48px), grouped by section. */
export function MobileNavigation({ open, onOpenChange, items, actions, linkComponent: A = 'a' }: MobileNavigationProps) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <D.Trigger asChild>
        <IconButton className="wt-header__mobile" label="Open menu" icon={<Menu aria-hidden />} variant="ghost" />
      </D.Trigger>
      <D.Portal>
        {/* The overlay is what makes Radix lock page scroll. */}
        <D.Overlay className="wt-mobile-nav__overlay" />
        <D.Content className="wt-mobile-nav" aria-describedby={undefined}>
          <div className="wt-mobile-nav__top">
            <Logo variant="horizontal" height={24} />
            <D.Title className="wt-sr-only">Menu</D.Title>
            <D.Close asChild>
              <IconButton label="Close menu" icon={<X aria-hidden />} variant="ghost" />
            </D.Close>
          </div>
          <nav className="wt-mobile-nav__body" aria-label="Primary">
            {items.map((item) => (
              <div key={item.label} className="wt-mobile-nav__group">
                {item.children ? (
                  <>
                    <p className="wt-mobile-nav__heading">{item.label}</p>
                    {item.children.map((c) => (
                      <A key={c.href} className="wt-mobile-nav__link" href={c.href} onClick={() => onOpenChange(false)}>{c.label}</A>
                    ))}
                  </>
                ) : (
                  <A className="wt-mobile-nav__link" href={item.href} aria-current={item.current ? 'page' : undefined} onClick={() => onOpenChange(false)}>{item.label}</A>
                )}
              </div>
            ))}
          </nav>
          {actions && (
            // Following any link in the action area closes the menu; keyboard activation fires click too.
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
            <div className="wt-mobile-nav__actions" onClick={(e) => (e.target as Element).closest('a') && onOpenChange(false)}>{actions}</div>
          )}
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
