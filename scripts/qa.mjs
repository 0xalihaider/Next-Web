// Browser QA against the production build. Run `npm run build` first, then `npm run qa`.
// Starts `next start` twice (contact form unconfigured, and pointed at a local mock of Resend),
// drives system Chrome, and writes reports/qa/results.json plus screenshots.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const nextCli = require.resolve('next/dist/bin/next');

const OUT = 'reports/qa';
// The two halves do not depend on each other: `QA_PART=sweep` and `QA_PART=use` can run at the same time. Without it, both run.
const PART = process.env.QA_PART;
const PORT = PART === 'use' ? 4110 : 4100;
const PLAIN = `http://localhost:${PORT}`;
const MOCKED = `http://localhost:${PORT + 1}`;
// QA_WIDTHS=390,1440 checks only those, for a quick second look.
const WIDTHS = process.env.QA_WIDTHS?.split(',').map(Number) ?? [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920];
const SHOTS = [390, 768, 1440];
const SERVICES = ['ai-agent-development', 'ai-automation', 'custom-software-development', 'web-application-development', 'business-process-automation', 'ai-integrations', 'saas-development', 'technical-consulting'];
const ROUTES = ['/', '/products', '/services', ...SERVICES.map((s) => `/services/${s}`), '/about', '/contact'];

const SERVICE_ORDER = 'problem what-we-build example how-it-works handover questions related cta-title';

mkdirSync(`${OUT}/shots`, { recursive: true });
const problems = [];
const passed = [];
const check = (name, ok, detail = '') => (ok ? passed.push(name) : problems.push(`${name}${detail ? `: ${detail}` : ''}`));

// Mock of the Resend endpoint. `mode` switches between accepting and rejecting.
let mode = 200;
const received = [];
const mock = createServer((req, res) => {
  let body = '';
  req.on('data', (c) => (body += c));
  req.on('end', () => {
    received.push(JSON.parse(body));
    setTimeout(() => res.writeHead(mode, { 'Content-Type': 'application/json' }).end('{}'), 700);
  });
}).listen(PORT + 2);

const clean = { ...process.env, RESEND_API_KEY: '', CONTACT_TO_EMAIL: '', CONTACT_FROM_EMAIL: '', RESEND_API_URL: '' };
const serve = (port, env) => spawn(process.execPath, [nextCli, 'start', '-p', String(port)], { env, stdio: 'ignore' });
const servers = [
  serve(PORT, clean),
  serve(PORT + 1, { ...clean, RESEND_API_KEY: 're_test', CONTACT_TO_EMAIL: 'info@woetech.com', CONTACT_FROM_EMAIL: 'site@example.com', RESEND_API_URL: `http://127.0.0.1:${PORT + 2}/emails` }),
];

async function ready(url) {
  for (let i = 0; i < 100; i++) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Server did not start: ${url}`);
}

let browser;
try {
  await Promise.all([ready(PLAIN), ready(MOCKED)]);
  browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome' });

  const open = async (width, options = {}) => {
    const context = await browser.newContext({ viewport: { width, height: width < 600 ? 800 : 900 }, ...options });
    const page = await context.newPage();
    const errors = [];
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errors.push(m.text()));
    // A crashed tab would otherwise leave the run waiting for ever.
    page.on('crash', () => {
      console.error(`The page at ${width}px crashed. Is the machine out of memory?`);
      servers.forEach((s) => s.kill());
      process.exit(1);
    });
    page.on('pageerror', (e) => errors.push(e.message));
    // Everything a page shows comes from us.
    page.on('request', (r) => /^https?:/.test(r.url()) && new URL(r.url()).hostname !== 'localhost' && errors.push(`Outside request: ${r.url()}`));
    return { context, page, errors };
  };

  const hrefs = new Set();
  const titles = new Map();

  // Each width has its own context, so three run at a time. The checks are the same as one after another.
  const queue = [...WIDTHS];
  const sweep = async () => {
    const width = queue.shift();
    if (!width) return;
    const { context, page, errors } = await open(width);
    for (const route of ROUTES) {
      const id = `${route} @${width}`;
      errors.length = 0;
      const response = await page.goto(PLAIN + route, { waitUntil: 'networkidle' });
      check(`${id} status`, response.status() === 200, String(response.status()));

      // Scroll through so lazy images load before they are judged.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 20));
        }
        window.scrollTo(0, 0);
      });
      // A fast scroll can pass a lazy image before the browser requests it: ask for each, then judge.
      await page.evaluate(() => Promise.all([...document.images].filter((i) => i.getClientRects().length).map((i) => ((i.loading = 'eager'), i.decode().catch(() => {})))));
      await page.waitForLoadState('networkidle');

      const facts = await page.evaluate(async () => {
        // An icon is a mask, so a missing sheet would leave a gap and no error.
        const shown = [...document.querySelectorAll('.wt-icon')].filter((el) => el.getClientRects().length);
        const sheets = [...new Set(shown.map((el) => getComputedStyle(el).maskImage))];
        const loaded = await Promise.all(sheets.map(async (s) => s.startsWith('url(') && (await fetch(s.slice(5, -2))).ok));
        const icons = {
          bad: shown.filter((el) => el.clientWidth < 12 || Math.abs(el.clientWidth - el.clientHeight) > 1 || getComputedStyle(el).backgroundColor === 'rgba(0, 0, 0, 0)').length + loaded.filter((ok) => !ok).length,
          sheets: sheets.length,
          foreign: [...document.querySelectorAll('svg.lucide')].length,
        };
        const overflow = document.documentElement.scrollWidth - window.innerWidth;
        const videos = [...document.querySelectorAll('video')].filter((v) => (!v.controls && !v.parentElement.querySelector('.md__play')) || !v.poster || !v.querySelector('track[kind="captions"]') || !v.getAttribute('aria-label')).map((v) => v.currentSrc);
        const images = [...document.images].filter((i) => i.getClientRects().length && (!i.complete || !i.naturalWidth)).map((i) => i.src);
        const levels = [...document.querySelectorAll('main h1, main h2, main h3, main h4')].map((h) => Number(h.tagName[1]));
        const skipped = levels.some((l, i) => i > 0 && l - levels[i - 1] > 1);
        const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
          try {
            JSON.parse(s.textContent);
            return true;
          } catch {
            return false;
          }
        });
        const smallTargets = [...document.querySelectorAll('a, button, summary, input, select, textarea')]
          .filter((el) => el.getClientRects().length && !el.closest('.s-form__trap, .wt-skip-link, p'))
          .map((el) => ({ el, r: el.getBoundingClientRect() }))
          .filter(({ el, r }) => r.height > 0 && r.height < 24 && getComputedStyle(el, '::after').position !== 'absolute')
          .map(({ el, r }) => `${el.tagName} "${el.textContent.trim().slice(0, 30)}" ${Math.round(r.height)}px`);
        // Frames hide their overflow, so content can be cut off without the page scrolling sideways.
        const clipped = [...document.querySelectorAll('.wt-frame')].flatMap((frame) => {
          const edge = frame.getBoundingClientRect().right + 1;
          return [...frame.querySelectorAll('p, li, td, th, dd, button, .wt-node')]
            .filter((el) => el.getClientRects().length && !el.closest('.wt-sr-only') && el.getBoundingClientRect().right > edge)
            .map((el) => el.textContent.trim().slice(0, 30));
        });
        const menuButton = document.querySelector('.wt-header__mobile');
        return {
          icons,
          overflow,
          clipped,
          menuShown: getComputedStyle(menuButton).display !== 'none',
          images,
          videos,
          h1: document.querySelectorAll('h1').length,
          skipped,
          title: document.title,
          description: document.querySelector('meta[name="description"]')?.content,
          canonical: document.querySelector('link[rel="canonical"]')?.href,
          ogTitle: document.querySelector('meta[property="og:title"]')?.content,
          ld,
          smallTargets,
          placeholders: document.querySelectorAll('.md__soon').length,
          closings: document.querySelectorAll('main .s-cta').length,
          // Where the content of every section begins: one page, one left edge.
          edges: [...new Set([...document.querySelectorAll('main .wt-container')].map((el) => Math.round(el.getBoundingClientRect().left + parseFloat(getComputedStyle(el).paddingLeft))))],
          headings: [...document.querySelectorAll('main h2')].map((h) => h.textContent),
          order: [...document.querySelectorAll('main section[id], main section > div > [id], main section[aria-labelledby="related-title"]')].map((el) => el.id || 'related').join(' '),
          links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
          fonts: document.fonts.check('16px ' + getComputedStyle(document.body).fontFamily.split(',')[0]),
        };
      });
      facts.links.forEach((h) => hrefs.add(new URL(h, PLAIN + route).href));
      check(`${id} no horizontal overflow`, facts.overflow <= 0, `${facts.overflow}px`);
      check(`${id} nothing clipped in frames`, facts.clipped.length === 0, [...new Set(facts.clipped)].slice(0, 4).join(' | '));
      check(`${id} menu button only below 1024px`, facts.menuShown === width < 1024);
      check(`${id} icons are drawn, from one sheet and one family`, facts.icons.bad === 0 && facts.icons.sheets <= 1 && facts.icons.foreign === 0, JSON.stringify(facts.icons));
      check(`${id} images load`, facts.images.length === 0, facts.images.join(', '));
      check(`${id} videos have controls, poster, captions and a name`, facts.videos.length === 0, facts.videos.join(', '));
      check(`${id} one h1`, facts.h1 === 1, String(facts.h1));
      check(`${id} heading order`, !facts.skipped);
      check(`${id} fonts loaded`, facts.fonts);
      check(`${id} canonical`, facts.canonical?.replace(/\/$/, '') === `https://woetech.com${route === '/' ? '' : route}`, facts.canonical);
      check(`${id} description and og tags`, Boolean(facts.description && facts.ogTitle));
      check(`${id} JSON-LD parses`, facts.ld.length > 0 && facts.ld.every(Boolean));
      check(`${id} target size`, facts.smallTargets.length === 0, [...new Set(facts.smallTargets)].slice(0, 4).join(' | '));
      titles.set(route, facts.title);
      check(`${id} no placeholder shown`, facts.placeholders === 0, String(facts.placeholders));
      check(`${id} one closing invitation`, facts.closings === (route === '/contact' ? 0 : 1), String(facts.closings));
      check(`${id} content starts on one line`, facts.edges.length === 1, facts.edges.join(', '));
      check(`${id} no section repeats a heading`, new Set(facts.headings).size === facts.headings.length, facts.headings.join(' | '));
      if (route.startsWith('/services/')) check(`${id} shared section order`, facts.order === SERVICE_ORDER, facts.order);

      if (width === 390 || width === 1440) {
        // Judge contrast once one-off entrances have finished.
        await page.waitForTimeout(2600);
        await page.addScriptTag({ content: axeSource });
        const violations = await page.evaluate(async () =>
          (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] })).violations.map(
            (v) => `${v.id} (${v.nodes.length}) ${v.nodes[0].target.join(' ')}`,
          ),
        );
        check(`${id} axe`, violations.length === 0, violations.join(' | '));
      }
      if (SHOTS.includes(width)) await page.screenshot({ path: `${OUT}/shots/${route.replaceAll('/', '_') || '_'}-${width}.png`, fullPage: true });
      check(`${id} console clean`, errors.length === 0, errors.slice(0, 3).join(' | '));
    }
    await context.close();
    console.log(`routes checked at ${width}px`);
    await sweep();
  };
  if (PART !== 'use') {
  await Promise.all([sweep(), sweep(), sweep()]);

  check('titles are unique', new Set(titles.values()).size === titles.size);

  // Every internal link resolves, including #anchors.
  const probe = await open(1280);
  for (const href of hrefs) {
    const url = new URL(href);
    if (url.origin !== PLAIN) continue;
    const res = await fetch(url);
    check(`link ${url.pathname}${url.hash}`, res.ok, String(res.status));
    if (url.hash && url.hash !== '#main') check(`anchor ${url.pathname}${url.hash}`, (await res.text()).includes(`id="${url.hash.slice(1)}"`));
  }
  for (const path of ['/sitemap.xml', '/robots.txt', '/manifest.webmanifest', '/images/og/home.png', '/images/og/ai-agent-development.png']) {
    check(`asset ${path}`, (await fetch(PLAIN + path)).ok);
  }
  const missing = await fetch(`${PLAIN}/services/nope`);
  check('unknown service returns 404', missing.status === 404, String(missing.status));
  await probe.context.close();
  }

  if (PART !== 'sweep') {

  // Keyboard: skip link, desktop menu, FAQ.
  {
    const { context, page, errors } = await open(1280);
    await page.goto(PLAIN + '/', { waitUntil: 'networkidle' });
    await page.keyboard.press('Tab');
    check('skip link is first focus stop', (await page.evaluate(() => document.activeElement.textContent)) === 'Skip to content');
    await page.keyboard.press('Enter');
    check('skip link moves focus to main', (await page.evaluate(() => document.activeElement.id)) === 'main');

    const trigger = page.getByRole('button', { name: 'Services', exact: true });
    await trigger.focus();
    await page.keyboard.press('Enter');
    const item = page.locator('.wt-nav-panel').getByRole('link', { name: /^AI agent development/ });
    await item.waitFor();
    await page.screenshot({ path: `${OUT}/shots/menu-desktop.png` });
    await page.keyboard.press('Escape');
    await item.waitFor({ state: 'hidden' });
    check('Escape closes the services menu', true);
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.waitForURL(/\/services\/ai-agent-development/);
    check('keyboard reaches a service from the menu', true);
    check('menu closes after navigating', !(await item.isVisible()) || (await trigger.getAttribute('aria-expanded')) === 'false');

    const summary = page.locator('.s-faq summary').first();
    await summary.focus();
    await page.keyboard.press('Enter');
    check('FAQ opens with the keyboard', await page.locator('.s-faq details').first().evaluate((d) => d.open));
    check('focus ring is visible', (await summary.evaluate((el) => getComputedStyle(el).outlineStyle)) === 'solid');

    // Client-side navigation keeps the document alive.
    await page.evaluate(() => (window.__alive = true));
    await page.getByRole('contentinfo').getByRole('link', { name: 'About' }).click();
    await page.waitForURL(/\/about/);
    check('internal links navigate without a full reload', await page.evaluate(() => window.__alive === true));
    check('current page is marked in the header', (await page.locator('.wt-header__nav [aria-current="page"]').textContent()) === 'About');
    check('interaction console clean (desktop)', errors.length === 0, errors.join(' | '));
    await context.close();
  }

  // Mobile menu.
  {
    const { context, page, errors } = await open(390, { hasTouch: true });
    await page.goto(PLAIN + '/', { waitUntil: 'networkidle' });
    const openButton = page.getByRole('button', { name: 'Open menu' });
    await openButton.click();
    const dialog = page.getByRole('dialog');
    await dialog.waitFor();
    await page.screenshot({ path: `${OUT}/shots/menu-mobile.png` });
    for (let i = 0; i < 20; i++) await page.keyboard.press('Tab');
    // A native modal dialog lets Tab reach the browser's own controls (reported as body), never the page behind.
    check('focus never reaches the page behind the menu', await page.evaluate(() => document.activeElement === document.body || Boolean(document.activeElement.closest('dialog'))));
    await page.locator('.s-menu__services > summary').click();
    check('mobile menu lists every service', (await page.locator('.s-menu__services .s-item').count()) === 8 && (await page.locator('.s-menu__services .s-item').first().isVisible()));
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'hidden' });
    check('Escape closes the mobile menu and returns focus', await openButton.evaluate((b) => b === document.activeElement));
    await openButton.click();
    await dialog.getByRole('link', { name: 'About' }).click();
    await page.waitForURL(/\/about/);
    check('mobile menu navigates and closes', (await page.getByRole('dialog').count()) === 0);
    await openButton.click();
    await dialog.getByRole('link', { name: 'Discuss your project' }).click();
    await page.waitForURL(/\/contact/);
    await page.waitForTimeout(500);
    check('menu call to action closes the menu', (await page.getByRole('dialog').count()) === 0);
    check('interaction console clean (mobile)', errors.length === 0, errors.join(' | '));
    await context.close();
  }

  // Contact form.
  const fill = async (page) => {
    await page.locator('input[name="name"]').fill('Ada Byron');
    await page.getByLabel('Work email').fill('ada@example.com');
    await page.locator('select[name="service"]').selectOption('ai-automation');
    await page.getByLabel('What do you want to improve?').fill('We retype every supplier invoice by hand.');
  };
  const send = (page) => page.getByRole('button', { name: /Send message/ }).click();
  const alert = (page, text) => page.getByRole('status').filter({ hasText: text });

  {
    const { context, page, errors } = await open(390);
    await page.goto(PLAIN + '/contact', { waitUntil: 'networkidle' });
    check('contact inbox is available by email', await page.getByRole('link', { name: 'info@woetech.com' }).getAttribute('href') === 'mailto:info@woetech.com');
    await send(page);
    await page.getByText('Enter your name.').waitFor();
    check('empty submit shows field errors', (await page.locator('[aria-invalid="true"]').count()) === 3);
    check('focus moves to the first invalid field', await page.locator('input[name="name"]').evaluate((el) => el === document.activeElement));
    await page.screenshot({ path: `${OUT}/shots/contact-invalid.png`, fullPage: true });
    await fill(page);
    await send(page);
    await alert(page, 'was not sent').waitFor();
    check('unconfigured form says nothing was sent', (await page.getByText('Message sent').count()) === 0);
    check('typed text survives a failed send', (await page.getByLabel('What do you want to improve?').inputValue()).includes('retype') && (await page.locator('select[name="service"]').inputValue()) === 'ai-automation');
    await page.screenshot({ path: `${OUT}/shots/contact-unconfigured.png`, fullPage: true });
    check('interaction console clean (form)', errors.length === 0, errors.join(' | '));
    await context.close();
  }
  {
    const { context, page } = await open(1280);
    await page.goto(MOCKED + '/contact', { waitUntil: 'networkidle' });
    await fill(page);
    mode = 422;
    await send(page);
    await page.locator('.wt-button[data-loading]').waitFor();
    check('loading state is shown and blocks resubmit', await page.locator('.wt-button[data-loading]').isDisabled());
    await alert(page, 'could not deliver').waitFor();
    check('provider rejection shows an error', (await page.getByText('Message sent').count()) === 0);
    mode = 200;
    received.length = 0;
    await send(page);
    await alert(page, 'Message sent').waitFor();
    check('success only after the provider accepts', received.length === 1 && received[0].to[0] === 'info@woetech.com' && received[0].reply_to === 'ada@example.com' && received[0].text.includes('AI automation'));
    await page.screenshot({ path: `${OUT}/shots/contact-sent.png` });
    await context.close();
  }
  {
    const { context, page } = await open(1280, { javaScriptEnabled: false });
    await page.goto(PLAIN + '/contact');
    await send(page);
    await page.getByText('Enter your name.').waitFor();
    check('form validates without JavaScript', true);
    await context.close();
  }

  // Home page sections and task chooser work by mouse and keyboard, with or without scripts.
  for (const javaScriptEnabled of [true, false]) {
    const { context, page } = await open(1280, { javaScriptEnabled });
    await page.goto(PLAIN + '/');
    for (const id of ['services', 'engineering', 'decisions', 'connected', 'applications', 'process']) check(`home shows ${id}`, await page.locator(`#${id} h2`).first().isVisible());
    check('home has its pictures and no placeholder', (await page.locator('main :is(.ph, .md) img').count()) === 6 && (await page.locator('.md__soon').count()) === 0);
    const offered = await page.locator('main a[href^="/services/"]').evaluateAll((all) => all.map((a) => a.getAttribute('href')));
    check('home links all eight services, each once', offered.length === 8 && new Set(offered).size === 8, offered.join(', '));
    await page.locator('.s-chooser label', { hasText: 'Release a $9,000 payment' }).click();
    check('chooser answers the picked task', await page.locator('.s-answer[data-task="pay"]').isVisible());
    await page.locator('#ask').fill('Retyping invoices');
    await page.locator('.s-ask button').click();
    await page.waitForURL(/\/contact/);
    if (javaScriptEnabled) {
      // The value arrives once the form has hydrated.
      const filled = await page.waitForFunction(() => document.querySelector('textarea[name="message"]')?.value === 'Retyping invoices', null, { timeout: 5000 }).then(() => true, () => false);
      check('closing field fills the contact form', filled);
    }
    await context.close();
  }

  // Service carousel: one build of card, moved by arrows, mouse, touch and keyboard, and never by itself.
  {
    const { context, page } = await open(1440);
    await page.goto(PLAIN + '/', { waitUntil: 'networkidle' });
    const row = page.locator('.car__list');
    const card = (n) => page.locator('.h-card').nth(n);
    const at = () => row.evaluate((el) => Math.round(el.scrollLeft));
    const step = () => row.evaluate((el) => el.children[1].offsetLeft - el.children[0].offsetLeft);
    const previous = page.getByRole('button', { name: 'Previous services' });
    const next = page.getByRole('button', { name: 'Next services' });
    const measured = await page.locator('.h-card').evaluateAll((all) => all.map((li) => {
      const top = li.getBoundingClientRect().top;
      return ['.h-card__picture', 'h3', 'p', '.wt-icon'].map((s) => Math.round(li.querySelector(s).getBoundingClientRect().top - top)).concat(li.querySelector('.h-card__picture').offsetHeight, li.offsetWidth, li.offsetHeight).join();
    }));
    check('four cards share one set of measurements', measured.length === 4 && new Set(measured).size === 1, measured.join(' | '));
    check('three cards show whole and the fourth in part', await page.locator('.h-card').evaluateAll((all) => { const r = all.map((el) => el.getBoundingClientRect()); return r[2].right <= innerWidth && r[3].left < innerWidth - 40 && r[3].right > innerWidth; }));
    await row.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    check('carousel never moves by itself', (await at()) === 0);
    check('at the start, only the next arrow is on', (await previous.getAttribute('aria-disabled')) === 'true' && (await next.getAttribute('aria-disabled')) === 'false');
    await next.click();
    await page.waitForTimeout(900);
    const moved = await at();
    check('next arrow moves the row', moved > 100, `${moved}`);
    for (let i = 0; i < 3 && (await next.getAttribute('aria-disabled')) === 'false'; i++) { await next.click(); await page.waitForTimeout(700); }
    check('at the end the last card is whole and the next arrow is off', (await next.getAttribute('aria-disabled')) === 'true' && (await card(3).evaluate((el) => el.getBoundingClientRect().right <= innerWidth)));
    for (let i = 0; i < 4 && (await previous.getAttribute('aria-disabled')) === 'false'; i++) { await previous.click(); await page.waitForTimeout(700); }
    check('previous arrow returns to the start', (await at()) === 0);

    const box = await card(1).boundingBox();
    await page.mouse.move(box.x + 200, box.y + 200);
    await page.mouse.down();
    await page.mouse.move(box.x + 20, box.y + 205, { steps: 8 });
    const dragged = await at();
    await page.mouse.up();
    await page.waitForTimeout(1000);
    check('mouse drags the row, which stops on a card and opens nothing', dragged > 150 && new URL(page.url()).pathname === '/' && Math.abs((await at()) - Math.min(await step(), await row.evaluate((el) => el.scrollWidth - el.clientWidth))) < 3, `${dragged}, then ${await at()}`);

    await card(0).locator('a').focus();
    await page.keyboard.press('ArrowRight');
    check('arrow keys go from card to card', await card(1).locator('a').evaluate((el) => el === document.activeElement));
    await page.keyboard.press('End');
    await page.waitForTimeout(900);
    check('focused card is brought into view and outlined', await card(3).evaluate((el) => el.contains(document.activeElement) && el.getBoundingClientRect().right <= innerWidth + 1 && getComputedStyle(el).outlineStyle === 'solid'));
    await page.keyboard.press('Home');
    await page.waitForTimeout(900);

    const zoomed = (yes) => page.waitForFunction((want) => { const m = new DOMMatrix(getComputedStyle(document.querySelectorAll('.h-card img')[1]).transform).a; return want ? m > 1.045 : m === 1; }, yes, { timeout: 4000 }).then(() => true, () => false);
    await page.mouse.move(2, 2);
    const rests = await zoomed(false);
    await card(1).hover();
    check('card picture comes forward on hover', rests && (await zoomed(true)));
    await card(1).click({ position: { x: 20, y: 20 } });
    await page.waitForURL(/\/services\/ai-automation/);
    check('whole card is the link', true);
    await context.close();

    for (const width of [390, 360]) {
      const touch = await open(width, { hasTouch: true, isMobile: true });
      await touch.page.goto(PLAIN + '/', { waitUntil: 'networkidle' });
      const list = touch.page.locator('.car__list');
      await list.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await touch.page.waitForTimeout(300);
      const { y } = await list.boundingBox();
      // Real touch input, so this is the browser's own scrolling and snapping.
      const cdp = await touch.context.newCDPSession(touch.page);
      const finger = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: Math.max(y, 0) + 200 }] });
      await finger('touchStart', 310);
      for (let x = 295; x >= 85; x -= 15) { await finger('touchMove', x); await touch.page.waitForTimeout(16); }
      await finger('touchEnd');
      await touch.page.waitForTimeout(900);
      const off = await list.evaluate((el) => { const gap = el.children[1].offsetLeft - el.children[0].offsetLeft; return [el.scrollLeft, Math.abs(el.scrollLeft - gap)]; });
      check(`swipe moves to the next card, and opens nothing, at ${width}`, off[0] > 100 && off[1] < 3 && new URL(touch.page.url()).pathname === '/', off.join());
      check(`swiping does not move the page sideways at ${width}`, await touch.page.evaluate(() => scrollX === 0 && document.documentElement.scrollWidth <= innerWidth));
      await touch.context.close();
    }
    const calm = await open(1280, { reducedMotion: 'reduce' });
    await calm.page.goto(PLAIN + '/', { waitUntil: 'networkidle' });
    await calm.page.getByRole('button', { name: 'Next services' }).click();
    check('reduced motion: the row changes at once and pictures hold still', (await calm.page.locator('.car__list').evaluate((el) => el.scrollLeft)) > 100 && (await calm.page.locator('.h-card').nth(1).hover().then(() => calm.page.locator('.h-card img').nth(1).evaluate((el) => getComputedStyle(el).transform))) === 'none');
    await calm.context.close();
  }

  // Technical grid: it moves only on screen, one panel at a time, and the visitor can stop it.
  {
    const { context, page } = await open(1440);
    await page.goto(PLAIN + '/', { waitUntil: 'networkidle' });
    const running = () => page.evaluate(() => document.querySelector('.tg').getAnimations({ subtree: true }).filter((a) => a.animationName?.startsWith('tg-') && a.playState === 'running').length);
    check('grid is still while off screen', (await running()) === 0);
    await page.locator('.tg').scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    check('grid runs on screen', (await running()) > 0);
    // Moved by hand to moments in the story: `turn` is the panel's, in seconds, and `ms` the time into it.
    const story = (turn, ms) => page.evaluate((time) => { for (const a of document.querySelector('.tg').getAnimations({ subtree: true })) if (a.animationName?.startsWith('tg-')) a.currentTime = time; }, turn * 1000 + ms);
    const panel = (n) => page.locator('.tg__sheet li').nth(n);
    const moved = (n, part) => panel(n).locator(part).first().evaluate((el) => !['none', 'matrix(1, 0, 0, 1, 0, 0)'].includes(getComputedStyle(el).transform));
    const drawn = (n) => panel(n).locator('.tg-draw').evaluateAll((all) => all.map((el) => (getComputedStyle(el).opacity > 0.9 && parseFloat(getComputedStyle(el).strokeDashoffset) < 1 ? 1 : 0)).join(''));
    const named = (n) => panel(n).locator('text[data-lit]').evaluateAll((all) => all.filter((el) => getComputedStyle(el.parentElement).opacity > 0.9).map((el) => el.textContent).join());
    await story(0, 1600);
    check('connected systems: the first line is drawn, nothing has received it', (await drawn(0)) === '100' && (await named(0)) === 'Website form', `${await drawn(0)} ${await named(0)}`);
    await story(0, 3300);
    check('connected systems: then both systems have it', (await drawn(0)) === '011' && (await named(0)) === 'Customers,Accounts', `${await drawn(0)} ${await named(0)}`);
    await story(5.2, 1900); // the middle of the second layer's turn, clear of the change-over
    check('clear architecture: one layer answers at a time', (await named(1)) === 'Rules');
    await story(10.4, 1300);
    check('intelligent automation: the light reads down the page, one field at a time', (await moved(2, '.tg-lift')) && (await named(2)) === 'Supplier', await named(2));
    await story(15.6, 1600);
    check('any screen: the screens rise in turn', (await moved(3, '.tg-lift')));
    await story(20.8, 2200);
    check('reusable parts: the part takes its place', await moved(4, '.tg-lift'));
    await story(26, 2000);
    check('supervised: work waits until the button is pressed', !(await moved(5, '.tg-work')));
    check('supervised: the gate is down until then', await panel(5).locator('.tg-gate').evaluate((el) => getComputedStyle(el).opacity === '1'));
    await story(26, 3200);
    check('supervised: then it goes on', await moved(5, '.tg-work'));
    await panel(2).hover();
    check('pointer takes the story to a panel', await page.waitForFunction(() => new DOMMatrix(getComputedStyle(document.querySelectorAll('.tg__sheet li')[2], '::before').transform).a > 0.02, null, { timeout: 3000 }).then(() => true, () => false));
    await page.getByRole('button', { name: 'Pause the animation' }).click();
    await page.waitForTimeout(100);
    check('grid can be paused', (await running()) === 0 && (await page.getByRole('button', { name: 'Play the animation' }).isVisible()));
    await context.close();
  }

  // Lines that draw from stage to stage, and the single drawing on a service page.
  {
    const { context, page } = await open(1440);
    await page.goto(PLAIN + '/services/ai-automation', { waitUntil: 'networkidle' });
    const steps = page.locator('.s-steps');
    // Set by the first look of an observer, which can come a moment after the network falls quiet.
    const waits = await page.waitForSelector('.s-steps[data-draw="wait"]', { timeout: 3000 }).then(() => true, () => false);
    check('stages wait for the reader', waits && (await steps.locator('h3').first().evaluate((el) => getComputedStyle(el).opacity === '1')));
    await steps.scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 500);
    await page.waitForTimeout(2600);
    check('stages draw once and stand complete', (await steps.getAttribute('data-draw')) === 'go' && (await steps.evaluate((el) => el.getAnimations({ subtree: true }).length === 0 && [...el.children].every((li) => ['::before', '::after'].every((p) => getComputedStyle(li, p).transform === 'none')))));
    const again = page.getByRole('button', { name: 'Play again' });
    await again.scrollIntoViewIfNeeded();
    await page.waitForTimeout(6000);
    const playing = () => page.locator('.tg').evaluate((el) => el.getAnimations({ subtree: true }).some((a) => a.playState === 'running' && a.currentTime < 5000));
    const still = () => page.locator('.tg :is(.tg-light, .tg-stay, .tg-draw)').evaluateAll((all) => all.every((el) => getComputedStyle(el).opacity === '0'));
    check('service drawing plays, then rests', !(await playing()) && (await still()));
    await again.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(700);
    check('service drawing replays from the keyboard', await playing());
    await context.close();
  }

  // Openings carried over from version 1.
  {
    const { context, page } = await open(1440);
    await page.goto(PLAIN + '/', { waitUntil: 'networkidle' });
    check('home opening has no comparison control', (await page.getByText('With a system').count()) === 0 && (await page.getByText('By hand').count()) === 0);
    await page.goto(PLAIN + '/about', { waitUntil: 'networkidle' });
    check('about opening has its drawing', (await page.locator('.s-intro .fig').isVisible()) && (await page.locator('.s-intro .fig-hold').count()) === 1);
    await context.close();
  }

  // High contrast: icons keep their shape and take the text colour.
  {
    const { context, page } = await open(1440, { forcedColors: 'active' });
    await page.goto(PLAIN + '/services', { waitUntil: 'networkidle' });
    const seen = await page.locator('.s-index h3 .wt-icon').evaluateAll((all) => all.map((el) => getComputedStyle(el).backgroundColor === getComputedStyle(el.closest('li')).color));
    check('icons show in high contrast', seen.length === 8 && seen.every(Boolean), JSON.stringify(seen));
    await context.close();
  }

  // Reduced motion: nothing keeps animating.
  {
    const { context, page } = await open(1440, { reducedMotion: 'reduce' });
    const asked = [];
    page.on('request', (r) => asked.push(r.url()));
    await page.goto(PLAIN + '/', { waitUntil: 'networkidle' });
    await page.locator('.tg').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
    check('reduced motion stops animation', running === 0, `${running} running`);
    check('no page film is loaded', !asked.some((u) => u.endsWith('.mp4')));
    check('reduced motion leaves the stages complete', (await page.locator('[data-draw]').count()) === 0);
    await context.close();
  }
  }
} finally {
  await browser?.close();
  servers.forEach((s) => s.kill());
  mock.close();
}

writeFileSync(`${OUT}/results${PART ? `-${PART}` : ''}.json`, JSON.stringify({ date: new Date().toISOString(), passed: passed.length, failed: problems.length, problems }, null, 2));
console.log(`\n${passed.length} passed, ${problems.length} failed`);
problems.forEach((p) => console.log('  FAIL', p));
process.exitCode = problems.length ? 1 : 0;
