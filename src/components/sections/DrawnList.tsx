'use client';

import { useEffect, useRef, type ComponentProps } from 'react';

/**
 * An ordered list whose line draws from stage to stage when it comes into view, once. The words are always there. It stands
 * complete without scripts, with reduced motion, and when it is already on screen as the page opens.
 */
export function DrawnList(props: ComponentProps<'ol'>) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) list.dataset.draw ??= 'wait';
      else {
        if (list.dataset.draw) list.dataset.draw = 'go';
        observer.disconnect();
      }
    }, { rootMargin: '0px 0px -20% 0px' });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return <ol ref={ref} role="list" {...props} />;
}
