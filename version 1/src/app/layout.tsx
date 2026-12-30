// Must be first: it declares the CSS layer order every component stylesheet relies on.
import '@ds/styles/globals.css';
import './site.css';
// Loaded with the shared styles: as a page stylesheet it is preloaded by every link to the home page and left unused.
import './home.css';
// The same applies to diagrams and interface scenes: the home page links to the pages that use them.
import '@/components/diagrams/diagram.css';
import '@/components/scenes/scenes.css';
// Only the contact form and the product scenes use these. Loading them with the shared styles avoids a stylesheet that is
// preloaded on every page by the link prefetch and then never used.
import '@ds/components/feedback/alert.css';
import '@ds/components/feedback/status.css';
import '@ds/components/feedback/spinner.css';

import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Figure } from '@/components/figure/Figure';
import { JsonLd } from '@/components/site/JsonLd';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteHeader } from '@/components/site/SiteHeader';
import { getService } from '@/content/services';
import { site } from '@/content/site';
import { systemKinds } from '@/content/systems';
import { organizationSchema } from '@/lib/seo';

// Only what the menu shows crosses to the client; the drawings are rendered here.
const navGroups = systemKinds.map((kind) => ({
  title: kind.name,
  links: kind.lead.flatMap((slug) => {
    const service = getService(slug);
    return service ? [{ label: service.name, href: `/services/${slug}`, description: service.summary, figure: <Figure name={slug} /> }] : [];
  }),
}));

const display = localFont({
  src: '../../node_modules/@fontsource-variable/funnel-display/files/funnel-display-latin-wght-normal.woff2',
  weight: '300 800',
  variable: '--font-display',
  display: 'swap',
});
const sans = localFont({
  src: '../../node_modules/@fontsource-variable/funnel-sans/files/funnel-sans-latin-wght-normal.woff2',
  weight: '300 800',
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
};

export const viewport: Viewport = { themeColor: '#F7F3F5', colorScheme: 'light' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${display.variable} ${sans.variable}`}>
      <body>
        <SiteHeader groups={navGroups} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <JsonLd data={organizationSchema()} />
      </body>
    </html>
  );
}
