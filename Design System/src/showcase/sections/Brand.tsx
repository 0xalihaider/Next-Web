import { DsSection, DoDont, Specimen, Sub } from '../Specimen';
import { Logo } from '../../components';

const b = import.meta.env.BASE_URL + 'brand/';

export function BrandSection() {
  return (
    <DsSection id="brand" title="Brand identity" intro="The official logo is used exactly as supplied. Every variant below is cropped or recoloured from that file, never redrawn.">
      <Sub title="Logo variants" intro="The stacked lockup is the official composition. The horizontal lockup places the same two parts side by side for headers. The light-ground versions change only the colour of “tech”, from ivory to black.">
        <div className="ds-logo-grid">
          <div>
            <div className="ds-logo-tile" data-ground="black"><img src={b + 'woetech-lockup-on-dark.png'} alt="WOETECH stacked lockup on black" width={180} height={160} /></div>
            <p className="ds-logo-caption">Stacked lockup, on black. Hero, cover, splash.</p>
          </div>
          <div>
            <div className="ds-logo-tile" data-ground="ivory"><img src={b + 'woetech-lockup-on-light.png'} alt="WOETECH stacked lockup on ivory" width={180} height={160} /></div>
            <p className="ds-logo-caption">Stacked lockup, on ivory. “tech” set in black.</p>
          </div>
          <div>
            <div className="ds-logo-tile" data-ground="black"><Logo variant="horizontal" height={40} ground="dark" /></div>
            <p className="ds-logo-caption">Horizontal lockup. Headers, documents, email signatures.</p>
          </div>
          <div>
            <div className="ds-logo-tile" data-ground="ivory"><Logo variant="horizontal" height={40} ground="light" /></div>
            <p className="ds-logo-caption">Horizontal lockup on light grounds.</p>
          </div>
          <div>
            <div className="ds-logo-tile" data-ground="black"><Logo variant="monogram" height={64} /></div>
            <p className="ds-logo-caption">Monogram. When the space is under 120px wide, or the name is already present.</p>
          </div>
          <div>
            <div className="ds-logo-tile" data-ground="signal"><img src={b + 'woetech-monogram-black.png'} alt="WOETECH monogram in black on flat coral" width={92} height={61} /></div>
            <p className="ds-logo-caption">Single-colour monogram on coral. Merchandise and one-colour print only.</p>
          </div>
        </div>
      </Sub>
      <Sub title="Clear space and minimum size" intro="Keep clear space equal to the height of the wordmark’s “h” on every side (shown as the tinted band). Minimum sizes: horizontal lockup 20px tall (96px wide), stacked lockup 48px tall, monogram 16px.">
        <Specimen note="Clear space = height of “h” in the wordmark" inset>
          <span className="ds-clearspace"><Logo variant="horizontal" height={40} ground="dark" /></span>
          <span style={{ display: 'flex', gap: 'var(--wt-space-6)', alignItems: 'end' }}>
            <Logo variant="horizontal" height={20} />
            <Logo variant="monogram" height={16} />
          </span>
        </Specimen>
      </Sub>
      <Sub title="App icon and favicon" intro="The gradient monogram centred on brand black with 18% padding (28% for maskable icons). Favicons use 8% padding so the W stays legible at 16px.">
        <Specimen note="public/brand/icons" code="icon-512.png · icon-192.png · icon-180.png · favicon.ico">
          <img src={b + 'icons/icon-192.png'} alt="App icon, 192px" width={96} height={96} style={{ borderRadius: 22 }} />
          <img src={b + 'icons/icon-180.png'} alt="Apple touch icon" width={64} height={64} style={{ borderRadius: 14 }} />
          <img src={b + 'icons/favicon-32.png'} alt="Favicon, 32px" width={32} height={32} />
          <img src={b + 'icons/favicon-16.png'} alt="Favicon, 16px" width={16} height={16} />
        </Specimen>
      </Sub>
      <DoDont items={[
        { kind: 'do', title: 'use the supplied files', body: 'Pick the variant for the ground: on-dark for black and dark imagery, on-light for ivory and white.' },
        { kind: 'dont', title: 'redraw, stretch or rotate', body: 'No outlines, shadows, glows, new gradients, or a re-typed wordmark.' },
        { kind: 'dont', title: 'use the logo as texture', body: 'No tiled monograms, giant cropped W backgrounds, or the mark at low opacity behind text.' },
        { kind: 'do', title: 'give it room', body: 'Clear space on all sides; never place it on busy photography without a solid ground.' },
      ]} />
    </DsSection>
  );
}
