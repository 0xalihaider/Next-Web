import { useState, type CSSProperties } from 'react';
import { DsSection, Specimen, Sub } from '../Specimen';
import { Button } from '../../components';

const space = [[1, 4], [2, 8], [3, 12], [4, 16], [6, 24], [8, 32], [12, 48], [16, 64], [24, 96], [32, 128]] as const;
const usage: Record<number, string> = { 4: 'icon gaps', 8: 'inline groups', 12: 'label to control', 16: 'form fields', 24: 'card padding', 32: 'card groups', 48: 'block spacing', 64: 'section header', 96: 'between a heading and its work', 128: 'sections (desktop)' };

export function SpacingSection() {
  return (
    <DsSection id="spacing" title="Spacing, layout and grid" intro="One 4px base, one scale. Small steps group related things; large steps separate groups. No values outside the scale.">
      <Sub title="Spacing scale" intro="Token --wt-space-n where n × 4 = pixels.">
        <Specimen stack>
          <div style={{ width: '100%' }}>
            {space.map(([n, px]) => (
              <div key={n} className="ds-space-row">
                <code>--wt-space-{n}</code>
                <span>{px}px</span>
                <span style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--wt-space-1) var(--wt-space-3)', alignItems: 'center' }}><span className="ds-space-bar" style={{ width: px }} /><span>{usage[px]}</span></span>
              </div>
            ))}
          </div>
        </Specimen>
      </Sub>
      <Sub title="Grid" intro="4 columns below 48rem, 6 to 64rem, 12 above. Gutters 16px then 24px. Page gutter scales from 16px to 56px. Content max width 1376px; reading width 672px.">
        <Specimen stack note="Resize the window: columns collapse at 48rem and 64rem" code="<Grid columns={12}>">
          <div className="ds-grid-demo" style={{ width: '100%' }} aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <span key={i} />)}</div>
        </Specimen>
      </Sub>
      <Sub title="Breakpoints" intro="Chosen where content breaks, not by device name. 30rem: single column is comfortable. 48rem: two columns fit. 64rem: a sidebar fits beside content. 80rem: the full 12-column grid has room. 96rem: large displays, content stops growing.">
        <Specimen>
          {[['sm', '30rem / 480px'], ['md', '48rem / 768px'], ['lg', '64rem / 1024px'], ['xl', '80rem / 1280px'], ['2xl', '96rem / 1536px']].map(([k, v]) => (
            <span key={k} style={{ display: 'grid', gap: 2, minWidth: 120 }}><b style={{ fontWeight: 500 }}>{k}</b><span className="ds-note">{v}</span></span>
          ))}
        </Specimen>
      </Sub>
    </DsSection>
  );
}

export function SurfacesSection() {
  return (
    <DsSection id="surfaces" title="Surfaces, borders and elevation" intro="Structure comes from space, whole changes of ground, and one ink rule at the head of a list. Boxes are drawn only round things that can be used. Shadows are for things that float.">
      <Sub title="Elevation" intro="A menu, popover, dialog or toast floats and has a shadow. Nothing else does.">
        <div className="ds-elev">
          <div style={{ background: 'var(--wt-bg-canvas)', boxShadow: 'inset 0 0 0 1px var(--wt-border-subtle)', borderRadius: 'var(--wt-radius-md)' }}>bg-canvas</div>
          <div style={{ background: 'var(--wt-bg-inset)', border: '1px solid var(--wt-border-subtle)', borderRadius: 'var(--wt-radius-md)' }}>bg-inset · wells, inputs</div>
          <div style={{ background: 'var(--wt-surface-default)', border: '1px solid var(--wt-border-default)', borderRadius: 'var(--wt-radius-md)' }}>surface-default · cards</div>
          <div style={{ background: 'var(--wt-surface-raised)', boxShadow: 'var(--wt-shadow-md)', borderRadius: 'var(--wt-radius-sm)' }}>shadow-md · menus</div>
          <div style={{ background: 'var(--wt-surface-raised)', boxShadow: 'var(--wt-shadow-lg)', borderRadius: 'var(--wt-radius-lg)' }}>shadow-lg · dialogs</div>
        </div>
      </Sub>
      <Sub title="Radius" intro="Corners are square, softened just enough to stay clean on screen. The slanted edge carries the character instead.">
        <Specimen>
          {[['xs', 2, 'badges, checkboxes'], ['sm', 2, 'buttons, inputs'], ['md', 3, 'cards, panels'], ['lg', 4, 'dialogs'], ['full', 9999, 'people, switches']].map(([k, r, u]) => (
            <span key={k} style={{ display: 'grid', gap: 'var(--wt-space-2)', justifyItems: 'start' }}>
              <span style={{ width: 72, height: 72, borderRadius: r as number, border: '1px solid var(--wt-border-strong)', background: 'var(--wt-surface-default)' }} />
              <span className="ds-note"><b style={{ color: 'var(--wt-text-primary)', fontWeight: 500 }}>{k}</b> · {u}</span>
            </span>
          ))}
        </Specimen>
      </Sub>
      <Sub title="Signatures" intro="Two marks belong to WOETECH. The hold: a coral bar where work is waiting for a person. The 60 degree cut: the angle of every diagonal in the monogram, on the primary button and in every drawing.">
        <Specimen>
          <div className="wt-signal-line" style={{ width: 240, padding: 'var(--wt-space-6)', border: '1px solid var(--wt-border-ink)', background: 'var(--wt-surface-default)', fontSize: 'var(--wt-font-size-14)' }}>The hold: waiting for you</div>
          <div className="wt-cut" style={{ width: 240, padding: 'var(--wt-space-6)', background: 'var(--wt-bg-inverse)', color: 'var(--wt-text-inverse)', fontSize: 'var(--wt-font-size-14)' }}>The 60 degree cut</div>
        </Specimen>
      </Sub>
    </DsSection>
  );
}

const durations = [['fast', 120, 'hover, press, toggles'], ['base', 180, 'menus, tooltips, tabs'], ['slow', 260, 'dialogs, drawers'], ['slower', 420, 'a line drawing itself']] as const;

export function MotionSection() {
  const [go, setGo] = useState(false);
  return (
    <DsSection id="motion" title="Motion" intro="Motion confirms an action or shows where something came from. It is fast, eases out, animates only transform and opacity, and rests completely under reduced motion.">
      <Sub title="Durations and easing" intro="Ease-out cubic-bezier(0.23, 1, 0.32, 1) for anything entering or responding. Ease-in-out for things already on screen moving. Ease-in only for exits. The command menu and keyboard shortcuts get no animation: they are used too often.">
        <Specimen stack note="Respects prefers-reduced-motion">
          <Button size="sm" onClick={() => setGo(!go)}>{go ? 'Reset' : 'Play durations'}</Button>
          {durations.map(([k, ms, use]) => (
            <div key={k} style={{ display: 'grid', gap: 'var(--wt-space-2)', width: '100%' }}>
              <span className="ds-note"><b style={{ color: 'var(--wt-text-primary)', fontWeight: 500 }}>--wt-duration-{k}</b> · {ms}ms · {use}</span>
              <div className="ds-motion-track" data-go={go || undefined} style={{ '--_track': '100%' } as CSSProperties}>
                <span className="ds-motion-dot" style={{ transition: `transform ${ms}ms var(--wt-easing-out)`, transform: go ? 'translateX(calc(min(560px, 70vw)))' : undefined }} />
              </div>
            </div>
          ))}
        </Specimen>
      </Sub>
    </DsSection>
  );
}
