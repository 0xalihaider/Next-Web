import type { CSSProperties, ComponentPropsWithoutRef, ElementType } from 'react';
import { cx } from '../../lib/cx';
import './layout.css';

/** Spacing steps allowed by the 4px grid. Maps to --wt-space-<n>. */
export type SpaceStep = 0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16 | 24 | 32;
const space = (n: SpaceStep) => `var(--wt-space-${n})`;

export interface StackProps extends ComponentPropsWithoutRef<'div'> {
  gap?: SpaceStep;
  as?: ElementType;
  align?: CSSProperties['alignItems'];
}

/** Vertical rhythm. Children are separated by one token gap; never add margins to children. */
export function Stack({ gap = 4, as: Tag = 'div', align, className, style, ...rest }: StackProps) {
  return <Tag className={cx('wt-stack', className)} style={{ '--_stack-gap': space(gap), alignItems: align, ...style } as CSSProperties} {...rest} />;
}

export interface InlineProps extends StackProps {
  justify?: CSSProperties['justifyContent'];
  nowrap?: boolean;
}

/** Horizontal group that wraps. For button rows, tag lists, metadata. */
export function Inline({ gap = 2, as: Tag = 'div', align, justify, nowrap, className, style, ...rest }: InlineProps) {
  return (
    <Tag
      className={cx('wt-inline', className)}
      data-nowrap={nowrap || undefined}
      style={{ '--_inline-gap': space(gap), alignItems: align, justifyContent: justify, ...style } as CSSProperties}
      {...rest}
    />
  );
}
