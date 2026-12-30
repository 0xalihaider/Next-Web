import { useEffect, useState } from 'react';
import { BookOpen, Box, Bot, Brush, LayoutDashboard, Layers, MousePointerClick, Palette, Ruler, Sparkles, Type, Bell, PanelTop, Megaphone, FormInput, Navigation as NavIcon } from 'lucide-react';
import { Button, Container, Footer, Header, Logo, Sidebar, ThemeToggle, ToastProvider, TooltipProvider } from '../components';
import { semanticTokens } from '../tokens/tokens.generated';
import { BrandSection } from './sections/Brand';
import { ColorSection } from './sections/Color';
import { TypographySection } from './sections/Typography';
import { MotionSection, SpacingSection, SurfacesSection } from './sections/Foundations';
import { ActionsSection, ContentSection, FeedbackSection, FormsSection, NavigationSection, OverlaysSection } from './sections/Components';
import { DashboardSection } from './sections/Product';
import { AISection } from './sections/AI';
import { PatternsSection } from './sections/Patterns';
import './showcase.css';

const SECTIONS = [
  { group: 'Foundations', items: [['brand', 'Brand identity', Brush], ['color', 'Color', Palette], ['typography', 'Typography', Type], ['spacing', 'Spacing and grid', Ruler], ['surfaces', 'Surfaces', Layers], ['motion', 'Motion', Sparkles]] },
  { group: 'Components', items: [['actions', 'Buttons and links', MousePointerClick], ['forms', 'Forms', FormInput], ['navigation', 'Navigation', NavIcon], ['feedback', 'Feedback', Bell], ['overlays', 'Overlays', PanelTop], ['content', 'Content', Box]] },
  { group: 'Product', items: [['dashboard', 'Dashboard', LayoutDashboard], ['ai', 'AI and automation', Bot], ['patterns', 'Marketing patterns', Megaphone]] },
] as const;

const COMPONENT_COUNT = 94;

function useActiveSection() {
  const [active, setActive] = useState('brand');
  useEffect(() => {
    const els = SECTIONS.flatMap((g) => g.items.map(([id]) => document.getElementById(id))).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: '-80px 0px -70% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function App() {
  const active = useActiveSection();
  return (
    <TooltipProvider>
      <ToastProvider>
        <Header
          homeHref="#top"
          items={[
            { label: 'Foundations', children: [
              { label: 'Brand identity', href: '#brand', description: 'Logo, clear space, icons' },
              { label: 'Color', href: '#color', description: 'Palette, tokens, contrast' },
              { label: 'Typography', href: '#typography', description: 'Funnel Display and Funnel Sans roles' },
              { label: 'Spacing and grid', href: '#spacing', description: '4px scale, columns, breakpoints' },
            ] },
            { label: 'Components', href: '#actions' },
            { label: 'AI patterns', href: '#ai' },
            { label: 'Dashboard', href: '#dashboard' },
          ]}
          utilities={<ThemeToggle />}
          actions={<Button variant="signal" size="sm" href="#patterns">See it in use</Button>}
          mobileActions={<Button variant="signal" fullWidth href="#patterns">See it in use</Button>}
        />
        <Container as="div" className="ds-layout">
          <aside className="ds-nav">
            <Sidebar label="Design system sections" groups={SECTIONS.map((g) => ({ heading: g.group, links: g.items.map(([id, label, Icon]) => ({ label, href: `#${id}`, icon: <Icon aria-hidden />, current: active === id })) }))} />
          </aside>
          <main id="main" className="ds-main" tabIndex={-1}>
            <section className="ds-hero" id="top" aria-labelledby="top-h">
              <div className="ds-hero__copy">
                <h1 id="top-h" className="wt-type-display-xl">The WOETECH design system</h1>
                <p className="ds-hero__lede">Tokens, components and interface patterns for every WOETECH website, dashboard and AI product. Everything on this page is the real implementation, rendered live from the same code teams ship.</p>
                <div style={{ display: 'flex', gap: 'var(--wt-space-3)', flexWrap: 'wrap' }}>
                  <Button variant="primary" href="#color" leadingIcon={<Palette aria-hidden />}>Start with color</Button>
                  <Button variant="secondary" href="#ai" leadingIcon={<BookOpen aria-hidden />}>AI patterns</Button>
                </div>
                <dl className="ds-hero__facts">
                  <div><dt>Semantic tokens</dt><dd>{semanticTokens.length}</dd></div>
                  <div><dt>Components</dt><dd>{COMPONENT_COUNT}</dd></div>
                  <div><dt>Themes</dt><dd>2</dd></div>
                </dl>
              </div>
              <div className="ds-hero__mark wt-cut">
                <img src={`${import.meta.env.BASE_URL}brand/woetech-lockup-on-light.png`} alt="WOETECH official logo" width={600} height={533} fetchPriority="high" />
              </div>
            </section>
            <BrandSection />
            <ColorSection />
            <TypographySection />
            <SpacingSection />
            <SurfacesSection />
            <MotionSection />
            <ActionsSection />
            <FormsSection />
            <NavigationSection />
            <FeedbackSection />
            <OverlaysSection />
            <ContentSection />
            <DashboardSection />
            <AISection />
            <PatternsSection />
          </main>
        </Container>
        <Footer
          statement="WOETECH builds AI agents, automation and custom software for operations teams."
          columns={[
            { heading: 'Foundations', links: [{ label: 'Color', href: '#color' }, { label: 'Typography', href: '#typography' }, { label: 'Spacing', href: '#spacing' }] },
            { heading: 'Components', links: [{ label: 'Actions', href: '#actions' }, { label: 'Forms', href: '#forms' }, { label: 'Overlays', href: '#overlays' }] },
            { heading: 'Product', links: [{ label: 'Dashboard', href: '#dashboard' }, { label: 'AI patterns', href: '#ai' }, { label: 'Marketing', href: '#patterns' }] },
          ]}
          legal={<><span>WOETECH Design System v2.0 · Source of truth: tokens/tokens.json</span><span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><Logo variant="monogram" height={16} /> Internal reference</span></>}
        />
      </ToastProvider>
    </TooltipProvider>
  );
}
