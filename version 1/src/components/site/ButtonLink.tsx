import Link from 'next/link';
import type { ReactNode } from 'react';
import type { ButtonVariant } from '@ds/components/actions/Button';
import '@ds/components/actions/actions.css';

/** The design system's button styling on next/link, so internal actions navigate client-side. */
export function ButtonLink({ href, variant = 'secondary', size = 'lg', children }: { href: string; variant?: ButtonVariant; size?: 'md' | 'lg'; children: ReactNode }) {
  return (
    <Link className="wt-button" data-variant={variant} data-size={size} href={href}>
      {children}
    </Link>
  );
}
