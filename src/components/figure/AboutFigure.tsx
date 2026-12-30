/**
 * The drawing behind the About opening, exactly as in version 1 (`about` in its figures.json): two lines of work meet at
 * one coral hold, where a person decides, and go on. Decorative. Lines that reach the edge of the drawing carry on to the
 * edge of the window; the section clips them.
 */
const RUN = ['M-2400 14H30L56.6 60', 'M128 60L154.6 106H2400', 'M-2400 106H70L96.6 60', 'M128 60L154.6 14H2400'];

export function AboutFigure() {
  return (
    <svg className="fig" data-size="lg" viewBox="-4 0 248 120" aria-hidden="true">
      {RUN.map((d) => <path key={d} className="fig-run" d={d} />)}
      <path className="fig-hold" d="M56.6 60H128" />
    </svg>
  );
}
