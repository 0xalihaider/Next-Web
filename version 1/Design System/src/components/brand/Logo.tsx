import { cx } from '../../lib/cx';
import './brand.css';

// Vite defines import.meta.env; other bundlers (Next.js) don't, so assets resolve from the site root.
const base: string = import.meta.env?.BASE_URL ?? '/';

export interface LogoProps {
  /**
   * horizontal – monogram + wordmark side by side. Default for headers.
   * lockup     – the official stacked logo. Hero, cover, splash.
   * monogram   – W only. Favicons, avatars, tight spaces under 120px wide.
   * wordmark   – "woetech" only. Footers and legal lines where the W already appears.
   */
  variant?: 'horizontal' | 'lockup' | 'monogram' | 'wordmark';
  /** Rendered height in px. Minimums are enforced: monogram 16, horizontal 20, lockup 48, wordmark 14. */
  height?: number;
  /** Force a ground. By default the variant follows the active theme. */
  ground?: 'auto' | 'dark' | 'light';
  className?: string;
}

const MIN = { horizontal: 20, lockup: 48, monogram: 16, wordmark: 14 } as const;
const FILES = {
  horizontal: ['woetech-horizontal-on-dark.png', 'woetech-horizontal-on-light.png', 1200 / 273],
  lockup: ['woetech-lockup-on-dark.png', 'woetech-lockup-on-light.png', 1200 / 1066],
  monogram: ['woetech-monogram.png', 'woetech-monogram.png', 800 / 529],
  wordmark: ['woetech-wordmark-on-dark.png', 'woetech-wordmark-on-light.png', 1000 / 190],
} as const;

/**
 * The official WOETECH identity, served from the derived PNG set (never redrawn).
 * Light-ground variants only recolour "tech" from ivory to black.
 */
export function Logo({ variant = 'horizontal', height = 28, ground = 'auto', className }: LogoProps) {
  const h = Math.max(height, MIN[variant]);
  const [dark, light, ratio] = FILES[variant];
  const w = Math.round(h * ratio);
  return (
    <span className={cx('wt-logo', className)} data-ground={ground} style={{ ['--_h' as string]: `${h}px` }} role="img" aria-label="WOETECH">
      {light === dark ? (
        <img src={`${base}brand/${dark}`} alt="" width={w} height={h} decoding="async" />
      ) : (
        <>
          <img className="wt-logo__on-dark" loading="lazy" src={`${base}brand/${dark}`} alt="" width={w} height={h} decoding="async" />
          <img className="wt-logo__on-light" loading="lazy" src={`${base}brand/${light}`} alt="" width={w} height={h} decoding="async" />
        </>
      )}
    </span>
  );
}
