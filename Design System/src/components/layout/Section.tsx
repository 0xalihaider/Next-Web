import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Container, type ContainerProps } from './Container';
import './layout.css';

export interface SectionProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title'> {
  tone?: 'default' | 'subtle' | 'inverse';
  density?: 'default' | 'compact';
  container?: ContainerProps['size'];
  /** Section heading. Rendered as h2 unless headingLevel says otherwise. */
  title?: ReactNode;
  headingLevel?: 2 | 3;
  description?: ReactNode;
}

/** A page band: vertical rhythm, optional tone, a contained body and an optional header. */
export function Section({ tone = 'default', density = 'default', container = 'default', title, headingLevel = 2, description, className, children, ...rest }: SectionProps) {
  const H = `h${headingLevel}` as const;
  const headingId = rest.id ? `${rest.id}-title` : undefined;
  return (
    <section className={cx('wt-section', className)} data-tone={tone} data-density={density} aria-labelledby={title ? headingId : undefined} {...rest}>
      <Container size={container}>
        {(title || description) && (
          <header className="wt-section__header">
            {title && <H id={headingId}>{title}</H>}
            {description && <p>{description}</p>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
