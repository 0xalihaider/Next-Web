import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import './content.css';

export interface FeatureCardProps {
  icon?: ReactNode;
  title: ReactNode;
  children: ReactNode;
  /** Concrete deliverables. Short, factual, 2–4 items. */
  points?: string[];
  headingLevel?: 3 | 4;
}

/** Unboxed feature: icon tile, heading, one paragraph. Grids of these should not be wrapped in cards. */
export function FeatureCard({ icon, title, children, points, headingLevel = 3 }: FeatureCardProps) {
  const H = `h${headingLevel}` as const;
  return (
    <div className="wt-feature">
      {icon && <div className="wt-feature__icon" aria-hidden="true">{icon}</div>}
      <H className="wt-feature__title">{title}</H>
      <p className="wt-feature__body">{children}</p>
      {points && (
        <ul className="wt-feature__list" role="list">
          {points.map((p) => <li key={p}><Check aria-hidden="true" />{p}</li>)}
        </ul>
      )}
    </div>
  );
}
