'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { ArrowRight } from '@ds/icons';
import { IconButton } from '@ds/components/actions/IconButton';
import './carousel.css';

/** How far a mouse moves before a press is a drag and no longer a click. */
const SLOP = 6;
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * A row of cards that scrolls sideways and stops on a card. It is an ordinary scrolling list, so touch, trackpad and a page
 * without scripts need nothing from here. This adds the two arrows, dragging with a mouse, and the arrow keys between links.
 */
export function Carousel({ label, children }: { label: string; children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const drag = useRef({ from: 0, scroll: 0, on: false, moved: false });
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const look = () => setEnds((was) => {
      const now = { start: el.scrollLeft < 2, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 2 };
      return was.start === now.start && was.end === now.end ? was : now;
    });
    const size = new ResizeObserver(look);
    size.observe(el);
    el.addEventListener('scroll', look, { passive: true });
    return () => {
      size.disconnect();
      el.removeEventListener('scroll', look);
    };
  }, []);

  /** Goes to a whole card. `place` turns the position, counted in cards, into the one to stop on. */
  const go = (place: (position: number) => number) => {
    const el = list.current;
    const [first, second] = el?.children ?? [];
    if (!el || !(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return;
    const step = second.offsetLeft - first.offsetLeft;
    el.scrollTo({ left: place(el.scrollLeft / step) * step, behavior: calm() ? 'instant' : 'smooth' });
  };

  const press = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !list.current) return;
    drag.current = { from: event.clientX, scroll: list.current.scrollLeft, on: true, moved: false };
  };
  const move = (event: PointerEvent) => {
    const el = list.current;
    const now = drag.current;
    if (!el || !now.on) return;
    const by = event.clientX - now.from;
    if (!now.moved) {
      if (Math.abs(by) < SLOP) return;
      now.moved = true;
      el.setPointerCapture(event.pointerId);
      el.dataset.drag = '';
    }
    el.scrollLeft = now.scroll - by;
  };
  const release = () => {
    const el = list.current;
    const now = drag.current;
    if (!el || !now.on) return;
    now.on = false;
    if (!now.moved) return;
    // A short pull is enough to reach the next card. Snapping comes back once the row has arrived, so it never jumps.
    const forward = el.scrollLeft > now.scroll;
    const settle = () => delete el.dataset.drag;
    el.addEventListener('scrollend', settle, { once: true });
    setTimeout(settle, 700);
    go((position) => (forward ? Math.ceil(position - 0.15) : Math.floor(position + 0.15)));
  };
  const click = (event: MouseEvent) => {
    if (!drag.current.moved) return;
    drag.current.moved = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const keys = (event: KeyboardEvent) => {
    const links = [...(list.current?.querySelectorAll('a') ?? [])];
    const at = links.findIndex((link) => link === document.activeElement);
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: links.length - 1 }[event.key];
    if (at < 0 || to === undefined || !links[to]) return;
    event.preventDefault();
    links[to].focus({ preventScroll: true });
    links[to].closest('li')?.scrollIntoView({ inline: 'start', block: 'nearest', behavior: calm() ? 'instant' : 'smooth' });
  };

  return (
    <div className="car" role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="car__go" data-idle={(ends.start && ends.end) || undefined}>
        <IconButton label="Previous services" variant="secondary" icon={<ArrowRight aria-hidden="true" />} aria-disabled={ends.start} onClick={() => go((position) => Math.ceil(position - 0.05) - 1)} />
        <IconButton label="Next services" variant="secondary" icon={<ArrowRight aria-hidden="true" />} aria-disabled={ends.end} onClick={() => go((position) => Math.floor(position + 0.05) + 1)} />
      </div>
      {/* The links inside are the controls. These add dragging and arrow keys to them. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
      <ul ref={list} className="car__list" role="list" onPointerDown={press} onPointerMove={move} onPointerUp={release} onPointerCancel={release} onClickCapture={click} onKeyDown={keys} onDragStart={(event) => event.preventDefault()}>
        {children}
      </ul>
    </div>
  );
}
