'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { Logo } from '@ds/components/brand/Logo';
import '@ds/components/actions/actions.css';
import '@ds/components/navigation/navigation.css';
import './header.css';

export interface NavLink {
  label: string;
  href: string;
  description: string;
  figure: ReactNode;
}

export interface NavGroup {
  title: string;
  links: NavLink[];
}

const PAGES = [
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

/**
 * The design system's header styling on native elements: `popover` for the services panel and a modal
 * `<dialog>` for the small-screen menu. The browser supplies Escape, light dismiss, the focus trap,
 * the inert background and focus return, so no overlay library ships.
 */
export function SiteHeader({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const current = (href: string) => (pathname === href ? ('page' as const) : undefined);
  const closePanel = () => panel.current?.hidePopover();
  const closeMenu = () => menu.current?.close();

  // Tabbing on past the services panel closes it, so it never covers what has focus.
  useEffect(() => {
    const item = panel.current?.parentElement;
    const leave = (e: FocusEvent) => {
      if (e.relatedTarget && !item?.contains(e.relatedTarget as Node)) panel.current?.hidePopover();
    };
    item?.addEventListener('focusout', leave);
    return () => item?.removeEventListener('focusout', leave);
  }, []);

  // The menu belongs to narrow viewports only; rotating or resizing closes it.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 64rem)');
    const close = () => (wide.matches ? menu.current?.close() : panel.current?.hidePopover());
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);

  return (
    <>
      <a className="wt-skip-link" href="#main">Skip to content</a>
      <header className="wt-header">
        <div className="wt-container wt-header__inner">
          <Link className="wt-header__brand" href="/" aria-label="WOETECH home">
            <Logo variant="horizontal" height={26} />
          </Link>

          <nav className="wt-header__nav" aria-label="Primary">
            <ul className="wt-nav-list" role="list">
              <li>
                <button type="button" className="wt-nav-link s-navtrigger" popoverTarget="nav-services">
                  Services
                  <ChevronDown aria-hidden="true" />
                </button>
                <div ref={panel} id="nav-services" popover="auto" className="wt-nav-panel s-mega">
                  <div className="s-mega__box">
                    <div className="s-mega__cols">
                      {groups.map((group) => (
                        <div key={group.title}>
                          <p className="s-mega__title">{group.title}</p>
                          <ul role="list">
                            {group.links.map((link) => (
                              <li key={link.href}>
                                <Link className="s-item" href={link.href} aria-current={current(link.href)} onClick={closePanel}>
                                  <span className="s-item__figure">{link.figure}</span>
                                  <span className="s-item__title">{link.label}</span>
                                  <span className="s-item__desc">{link.description}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <p className="s-mega__foot">
                      <Link href="/services" onClick={closePanel}>All services</Link>
                      <Link href="/products#examples" onClick={closePanel}>Example systems</Link>
                      <Link href="/contact" onClick={closePanel}>Not sure which? Ask us</Link>
                    </p>
                  </div>
                </div>
              </li>
              {PAGES.map((page) => (
                <li key={page.href}>
                  <Link className="wt-nav-link" href={page.href} aria-current={current(page.href)}>{page.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="wt-header__actions">
            <Link className="wt-button s-hdr-cta s-hdr-cta--wide" data-variant="primary" data-size="md" href="/contact">
              Discuss your project
            </Link>
            <Link className="wt-button s-hdr-cta s-hdr-cta--small" data-variant="primary" data-size="sm" href="/contact">Contact</Link>
            <button
              type="button"
              className="wt-button wt-header__mobile"
              data-variant="ghost"
              data-size="md"
              data-icon-only
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={open}
              onClick={() => {
                menu.current?.showModal();
                setOpen(true);
              }}
            >
              <span className="s-burger" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog ref={menu} className="wt-mobile-nav s-menu-dialog" aria-label="Menu" onClose={() => setOpen(false)}>
        <div className="wt-mobile-nav__top">
          <Logo variant="horizontal" height={26} />
          <button type="button" className="wt-button" data-variant="ghost" data-size="md" data-icon-only aria-label="Close menu" onClick={closeMenu}>
            <X aria-hidden="true" />
          </button>
        </div>
        <nav className="wt-mobile-nav__body s-menu" aria-label="Primary">
          <details className="s-menu__services">
            <summary className="s-menu__row">
              Services <ChevronDown aria-hidden="true" />
            </summary>
            {groups.map((group) => (
              <div key={group.title}>
                <p className="s-mega__title">{group.title}</p>
                <ul role="list">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link className="s-item" href={link.href} aria-current={current(link.href)} onClick={closeMenu}>
                        <span className="s-item__figure">{link.figure}</span>
                        <span className="s-item__title">{link.label}</span>
                        <span className="s-item__desc">{link.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link className="s-menu__all" href="/services" onClick={closeMenu}>All services</Link>
          </details>
          {PAGES.map((page) => (
            <Link key={page.href} className="s-menu__row" href={page.href} aria-current={current(page.href)} onClick={closeMenu}>
              {page.label}
            </Link>
          ))}
        </nav>
        <div className="wt-mobile-nav__actions">
          <Link className="wt-button" data-variant="primary" data-size="lg" href="/contact" onClick={closeMenu}>Discuss your project</Link>
        </div>
      </dialog>
    </>
  );
}
