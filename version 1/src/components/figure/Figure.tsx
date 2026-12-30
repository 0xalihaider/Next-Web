import figures from '@/content/figures.json';
import './figure.css';

export type FigureName = keyof typeof figures;
export const hasFigure = (name: string): name is FigureName => name in figures;

/**
 * One drawing per service and section, in the running chart's language: ink runs, one coral hold,
 * diagonals at the monogram's 60 degrees. Decorative: the words beside it carry the meaning.
 */
export function Figure({ name, size = 'sm', bleed }: { name: string; size?: 'sm' | 'lg'; bleed?: 'right' | 'both' }) {
  if (!hasFigure(name)) return null;
  const { run, hold } = figures[name];
  // Lines that reach the edge of the drawing carry on to the edge of the window; the section clips them.
  const reach = (d: string) => {
    const right = bleed ? d.replace(/H240$/, 'H2400') : d;
    return bleed === 'both' ? right.replace(/^M0 /, 'M-2400 ') : right;
  };
  return (
    <svg className="fig" data-size={size} viewBox="-4 0 248 120" aria-hidden="true">
      {run.map((d) => <path key={d} className="fig-run" d={reach(d)} />)}
      <path className="fig-hold" d={hold} />
    </svg>
  );
}
