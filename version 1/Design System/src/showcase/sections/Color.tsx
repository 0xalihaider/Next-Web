import { DsSection, DoDont, Sub } from '../Specimen';
import { contrastPairs, primitiveColors, semanticTokens } from '../../tokens/tokens.generated';
import { Badge, DataTable } from '../../components';

const brand = [
  { name: 'Brand orange', hex: '#FF4810', token: '--wt-color-brand-orange', use: 'In the logo only.' },
  { name: 'Brand pink', hex: '#FF1F79', token: '--wt-color-brand-pink', use: 'In the logo only.' },
  { name: 'Black', hex: '#000000', token: '--wt-color-brand-black', use: 'In the logo on light grounds.' },
  { name: 'Warm ivory', hex: '#F7F6EB', token: '--wt-color-brand-ivory', use: 'In the logo on dark grounds.' },
];

const grounds = [
  { name: 'Paper', bg: 'var(--wt-color-neutral-50)', fg: 'var(--wt-color-neutral-950)', use: 'Default page ground' },
  { name: 'White', bg: 'var(--wt-color-neutral-0)', fg: 'var(--wt-color-neutral-950)', use: 'Working surfaces, forms' },
  { name: 'Quiet', bg: 'var(--wt-color-neutral-100)', fg: 'var(--wt-color-neutral-950)', use: 'A change of subject' },
  { name: 'Aubergine', bg: 'var(--wt-color-neutral-900)', fg: 'var(--wt-color-neutral-50)', use: 'One or two sections a page, and the footer' },
  { name: 'Coral', bg: 'var(--wt-color-signal-500)', fg: 'var(--wt-color-neutral-950)', use: 'Once a page: the closing invitation' },
];

// Ramp steps up to 500 carry dark labels, darker steps carry light ones.
const labelOn = (hue: string, step: string) => (Number(step) <= (hue === 'green' ? 600 : 500) ? 'var(--wt-color-neutral-1000)' : 'var(--wt-color-neutral-0)');


export function ColorSection() {
  const rows = semanticTokens.map((t) => ({ id: t.name, ...t }));
  const pairs = contrastPairs.filter((p) => ['bg.canvas', 'surface.default'].includes(p.bg) || p.note.startsWith('Signal') || p.note.includes('message'));
  return (
    <DsSection id="color" title="Color" intro="Ink is software doing its work. Coral is the moment a person decides. The primary button is coral because pressing it is the visitor’s decision; nothing is coral for decoration.">
      <Sub title="Brand palette" intro="The four colours inside the official logo. They stay there: the interface uses the ramps below.">
        <div className="ds-swatch-row">
          {brand.map((c) => (
            <div key={c.hex} className="ds-swatch">
              <div className="ds-swatch__chip" style={{ background: `var(${c.token})` }} />
              <span className="ds-swatch__name">{c.name}</span>
              <span className="ds-swatch__meta">{c.hex} · {c.token}</span>
              <span className="ds-note">{c.use}</span>
            </div>
          ))}
        </div>
      </Sub>
      <Sub title="Grounds" intro="Five grounds, changed in whole sections. Text on coral is always dark.">
        <div className="ds-ground">
          {grounds.map((g) => <div key={g.name} style={{ background: g.bg, color: g.fg }}><b>{g.name}</b><span>{g.use}</span></div>)}
        </div>
      </Sub>
      <Sub title="Ramps" intro="Generated in OKLCH so steps are perceptually even. Neutrals lean towards the logo’s pink (hue 345) at low chroma. Signal is the midpoint of the logo gradient. Green and red exist for status only.">
        <div>
          {Object.entries(primitiveColors).map(([hue, steps]) => {
            const entries = Object.entries(steps).filter(([k]) => hue !== 'neutral' || ['50','100','200','300','400','500','600','700','800','900','950'].includes(k));
            return (
              <div key={hue} className="ds-ramp">
                <span className="ds-ramp__name">{hue}</span>
                {entries.map(([k, v]) => {
                  return <div key={k} className="ds-ramp__step" style={{ background: v, color: labelOn(hue, k) }} title={`${hue}-${k} ${v}`}><span>{k}</span></div>;
                })}
              </div>
            );
          })}
        </div>
      </Sub>
      <Sub title="Semantic tokens" intro="Components read these, never the ramps. Switching theme swaps the values behind the same names.">
        <DataTable caption="Semantic colour tokens" hideCaption density="compact" rows={rows} columns={[
          { key: 'name', header: 'Token', rowHeader: true, cell: (r) => <code>{r.name}</code> },
          { key: 'light', header: 'Light', cell: (r) => <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><span style={{ width: 16, height: 16, borderRadius: 4, background: r.light, boxShadow: 'inset 0 0 0 1px var(--wt-border-default)' }} />{r.light.length > 24 ? r.light.slice(0, 24) + '…' : r.light}</span> },
          { key: 'dark', header: 'Dark', cell: (r) => <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><span style={{ width: 16, height: 16, borderRadius: 4, background: r.dark, boxShadow: 'inset 0 0 0 1px var(--wt-border-default)' }} />{r.dark.length > 24 ? r.dark.slice(0, 24) + '…' : r.dark}</span> },
        ]} />
      </Sub>
      <Sub title="Contrast, checked on every build" intro="These ratios are computed from tokens.json by the token build. A pair below its minimum fails the build.">
        <DataTable caption="Contrast pairs" hideCaption density="compact" rows={pairs.map((p, i) => ({ id: String(i), ...p }))} columns={[
          { key: 'theme', header: 'Theme' },
          { key: 'fg', header: 'Foreground', rowHeader: true, cell: (r) => <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><span style={{ width: 16, height: 16, borderRadius: 4, background: r.fgValue, boxShadow: 'inset 0 0 0 1px var(--wt-border-default)' }} />{r.fg}</span> },
          { key: 'bg', header: 'Background' },
          { key: 'ratio', header: 'Ratio', align: 'end', sortable: true, cell: (r) => r.ratio.toFixed(2) },
          { key: 'min', header: 'Result', cell: (r) => <Badge tone={r.ratio >= r.min ? 'success' : 'danger'}>{r.ratio >= r.min ? `Pass ≥ ${r.min}` : 'Fail'}</Badge> },
        ]} />
      </Sub>
      <DoDont items={[
        { kind: 'do', title: 'keep coral for decisions', body: 'The primary action, a step waiting for a person, and the closing invitation.' },
        { kind: 'dont', title: 'use the gradient', body: 'It belongs to the logo. No gradient buttons, text, lines or backgrounds.' },
        { kind: 'dont', title: 'put white on coral', body: 'White on coral fails AA for text. Labels on coral are always dark ink.' },
        { kind: 'do', title: 'pair status colour with text or an icon', body: 'Colour is never the only signal: a red dot always has the word “Failed” beside it.' },
      ]} />
    </DsSection>
  );
}
