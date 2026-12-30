'use client';

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { Pause, Play } from '@ds/icons';

/** How long a panel has the stage, and how long a pointer rests on another before the story goes there. */
const TURN = 4000;
const DWELL = 180;

/**
 * Runs the artwork inside it only while they are on screen. `story` repeats, so the visitor can stop it (WCAG 2.2.2), and a
 * pointer resting on a panel takes the story there. `once` plays a single piece, in under five seconds, and offers it again.
 */
export function Motion({ mode, children }: { mode: 'story' | 'once'; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const dwell = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [seen, setSeen] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [run, setRun] = useState(0);
  const running = seen && !stopped;

  useEffect(() => {
    // A single piece waits until enough of it can be seen; the sheet is taller than a phone, so any part of it will do.
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: mode === 'once' ? 0.5 : 0 });
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      clearTimeout(dwell.current);
    };
  }, [mode]);

  const follow = ({ pointerType, target }: PointerEvent) => {
    clearTimeout(dwell.current);
    const panel = target instanceof Element ? target.closest<HTMLElement>('li') : null;
    if (mode === 'once' || !running || pointerType !== 'mouse' || !panel) return;
    dwell.current = setTimeout(() => {
      const story = (ref.current?.getAnimations({ subtree: true }) ?? []).filter((a) => a instanceof CSSAnimation && a.animationName.startsWith('tg-'));
      const start = parseFloat(panel.style.getPropertyValue('--_turn')) * 1000;
      const length = Number(story[0]?.effect?.getComputedTiming().duration);
      const since = (Number(story[0]?.currentTime) - start) % length;
      if (since >= 0 && since < TURN) return;
      for (const part of story) part.currentTime = start;
    }, DWELL);
  };

  return (
    <div ref={ref} className="tg" data-mode={mode} data-running={running || undefined} onPointerOver={follow} onPointerLeave={() => clearTimeout(dwell.current)}>
      <div key={run} className="tg__stage">{children}</div>
      {mode === 'once' ? (
        <button type="button" className="tg__stop" onClick={() => setRun(run + 1)}><Play aria-hidden="true" />Play again</button>
      ) : (
        <button type="button" className="tg__stop" onClick={() => setStopped(!stopped)}>
          {stopped ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          {stopped ? 'Play the animation' : 'Pause the animation'}
        </button>
      )}
    </div>
  );
}
