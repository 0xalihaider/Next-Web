import type { SVGProps } from 'react';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** Pixels. The stylesheet of the place it stands in usually sets this instead. */
  size?: number;
}

export type IconComponent = (props: IconProps) => React.JSX.Element;

/**
 * One icon of the Forma family. The drawing is a mask over the text colour, so it follows `color` like a letter.
 * The host is an empty <svg> because every component already sizes, spaces and turns its icon through `svg`.
 */
export function icon(sheet: 'site' | 'system', at: number): IconComponent {
  return function Icon({ size = 24, className, style, ...rest }) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden={rest['aria-label'] ? undefined : true}
        {...rest}
        data-sheet={sheet}
        className={className ? `wt-icon ${className}` : 'wt-icon'}
        style={{ maskPosition: `${at}% 0`, ...style }}
      />
    );
  };
}
