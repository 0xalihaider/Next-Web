import { DsSection, DoDont, Sub } from '../Specimen';
import { Button } from '../../components';

export function PatternsSection() {
  return (
    <DsSection id="patterns" title="Marketing patterns" intro="Marketing pages use the same parts with more air: one idea per section, something that works instead of a picture of it, one coral action per screen.">
      <Sub title="Opening section" intro="A plain statement at full size, one supporting line, two actions at most, then the work itself drawn to the edges. No badge, no centred stack, no decoration.">
        <div className="ds-mkt">
          <div className="ds-mkt__inner">
            <h3 className="wt-type-display-xl">Intelligent systems, built to run.</h3>
            <div className="ds-mkt__foot">
              <p className="wt-type-body-lg" style={{ maxWidth: '34ch' }}>Software moves the work. Your people keep the decisions.</p>
              <div style={{ display: 'flex', gap: 'var(--wt-space-3)', flexWrap: 'wrap' }}>
                <Button variant="signal" size="lg">Discuss your project</Button>
                <Button variant="secondary" size="lg">See our services</Button>
              </div>
            </div>
            <svg viewBox="0 0 640 96" preserveAspectRatio="xMinYMid slice" role="img" aria-label="Lines of work cross the page; one stops for a person, then carries on.">
              {[0, 90, 180, 420].map((x) => <path key={x} d={`M${x} 0L${x + 55.4} 96`} />)}
              <path d="M270 0L297.7 48M390 48L417.7 96" /><path data-hold d="M297.7 48H390" />
            </svg>
          </div>
        </div>
      </Sub>
      <DoDont items={[
        { kind: 'do', title: 'show the system', body: 'Workflow diagrams, real product UI built in HTML, annotated screenshots of delivered work.' },
        { kind: 'dont', title: 'use AI clichés', body: 'No purple gradients, glowing orbs, robot illustrations, floating glass cards or fake dashboards.' },
        { kind: 'do', title: 'vary composition', body: 'Change the ground, the split and the scale between neighbours. Do not repeat one grid down a page.' },
        { kind: 'dont', title: 'invent proof', body: 'No made-up metrics, logos or testimonials. Leave the slot out until the proof is real.' },
      ]} />
    </DsSection>
  );
}
