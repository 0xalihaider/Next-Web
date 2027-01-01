import type { ReactNode } from 'react';
import { Avatar } from './Avatar';
import './content.css';

export interface TestimonialProps {
  quote: ReactNode;
  name: string;
  role: string;
  avatarSrc?: string;
}

/**
 * Verified quotes only: a real person, a real role, written permission on file.
 * Never ship invented testimonials, including in prototypes that might go live.
 */
export function Testimonial({ quote, name, role, avatarSrc }: TestimonialProps) {
  return (
    <figure className="wt-quote">
      <blockquote>{quote}</blockquote>
      <figcaption>
        <Avatar name={name} src={avatarSrc} size="lg" />
        <span>
          <span className="wt-quote__name">{name}</span>
          <br />
          <span className="wt-quote__role">{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
