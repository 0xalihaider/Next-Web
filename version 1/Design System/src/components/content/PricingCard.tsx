import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import './content.css';

export interface PricingCardProps {
  name: string;
  price: ReactNode;
  unit?: string;
  description: ReactNode;
  features: string[];
  cta: ReactNode;
  /** One recommended option per row. Shown with a stronger edge and the signal line, not a "Popular" sticker. */
  featured?: boolean;
}

export function PricingCard({ name, price, unit, description, features, cta, featured }: PricingCardProps) {
  return (
    <article className="wt-pricing" data-featured={featured || undefined} aria-label={name}>
      <div style={{ display: 'grid', gap: 'var(--wt-space-2)' }}>
        <h3 className="wt-pricing__name">{name}</h3>
        <p className="wt-pricing__desc">{description}</p>
      </div>
      <p className="wt-pricing__price">{price} {unit && <span className="wt-pricing__unit">{unit}</span>}</p>
      <ul className="wt-feature__list" role="list">
        {features.map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}
      </ul>
      <div className="wt-pricing__cta">{cta}</div>
    </article>
  );
}
