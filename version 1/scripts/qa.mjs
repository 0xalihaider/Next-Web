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

const OUT = 'reports/qa';
const PLAIN = 'http://localhost:4100';
const MOCKED = 'http://localhost:4101';
const WIDTHS = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920];
const SHOTS = [390, 768, 1440];
const SERVICES = ['ai-agent-development', 'ai-automation', 'custom-software-development', 'web-application-development', 'business-process-automation', 'ai-integrations', 'saas-development', 'technical-consulting'];
const ROUTES = ['/', '/products', '/services', ...SERVICES.map((s) => `/services/${s}`), '/about', '/contact'];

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
}).listen(4102);

const clean = { ...process.env, RESEND_API_KEY: '', CONTACT_TO_EMAIL: '', CONTACT_FROM_EMAIL: '', RESEND_API_URL: '' };
const serve = (port, env) => spawn('node_modules/.bin/next', ['start', '-p', String(port)], { env, stdio: 'ignore' });
const servers = [
  serve(4100, clean),
  serve(4101, { ...clean, RESEND_API_KEY: 're_test', CONTACT_TO_EMAIL: 'team@example.com', CONTACT_FROM_EMAIL: 'site@example.com', RESEND_API_URL: 'http://127.0.0.1:4102/emails' }),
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
    page.on('pageerror', (e) => errors.push(e.message));
    return { context, page, errors };
  };

  const hrefs = new Set();
  const titles = new Map();

  for (const width of WIDTHS) {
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

      const facts = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth - window.innerWidth;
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
          overflow,
          clipped,
          menuShown: getComputedStyle(menuButton).display !== 'none',
          images,
          h1: document.querySelectorAll('h1').length,
          skipped,
          title: document.title,
          description: document.querySelector('meta[name="description"]')?.content,
          canonical: document.querySelector('link[rel="canonical"]')?.href,
          ogTitle: document.querySelector('meta[property="og:title"]')?.content,
          ld,
          smallTargets,
          links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
          fonts: document.fonts.check('16px ' + getComputedStyle(document.body).fontFamily.split(',')[0]),
        };
      });
      facts.links.forEach((h) => hrefs.add(new URL(h, PLAIN + route).href));
      check(`${id} no horizontal overflow`, facts.overflow <= 0, `${facts.overflow}px`);
      check(`${id} nothing clipped in frames`, facts.clipped.length === 0, [...new Set(facts.clipped)].slice(0, 4).join(' | '));
      check(`${id} menu button only below 1024px`, facts.menuShown === width < 1024);
      check(`${id} images load`, facts.images.length === 0, facts.images.join(', '));
      check(`${id} one h1`, facts.h1 === 1, String(facts.h1));
      check(`${id} heading order`, !facts.skipped);
      check(`${id} fonts loaded`, facts.fonts);
      check(`${id} canonical`, facts.canonical?.replace(/\/$/, '') === `https://woetech.com${route === '/' ? '' : route}`, facts.canonical);
      check(`${id} description and og tags`, Boolean(facts.description && facts.ogTitle));
      check(`${id} JSON-LD parses`, facts.ld.length > 0 && facts.ld.every(Boolean));
      check(`${id} target size`, facts.smallTargets.length === 0, [...new Set(facts.smallTargets)].slice(0, 4).join(' | '));
      titles.set(route, facts.title);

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
  }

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

  // Keyboard: skip link, desktop menu, FAQ.
  {
    const { context, page, errors } = await open(1280);
    await page.goto(PLAIN + '/', { waitUntil: 'networkidle' });
    await page.keyboard.press('Tab');
    check('skip link is first focus stop', (await page.evaluate(() => document.activeElement.textContent)) === 'Skip to content');
    await page.keyboard.press('Enter');
    check('skip link moves focus to main', (await page.evaluate(() => document.activeElement.id)) === 'main');

    const trigger = page.getByRole('button', { name: 'Services' });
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

  // Hero example: approve, rerun, reject. Also the signal edge actually paints.
  {
    const { context, page, errors } = await open(1440);
    await page.goto(PLAIN + '/', { waitUntil: 'networkidle' });
    const summary = page.locator('.run__summary');
    check('example starts paused', (await summary.textContent()).includes('paused'));
    await page.locator('.run').screenshot({ path: `${OUT}/shots/run-waiting.png` });
    await page.getByRole('button', { name: 'Approve and continue' }).click();
    check('approval starts the next step', (await summary.textContent()).includes('being posted'));
    await page.locator('.run').screenshot({ path: `${OUT}/shots/run-posting.png` });
    await page.waitForFunction(() => document.querySelector('.run__summary').textContent.startsWith('Posted'));
    check('run completes', true);
    await page.getByRole('button', { name: 'Run the example again' }).click();
    check('example resets', (await summary.textContent()).includes('paused'));
    await page.getByRole('button', { name: 'Reject', exact: true }).click();
    await page.getByLabel('Why are you rejecting this?').fill('Wrong supplier');
    await page.getByRole('button', { name: 'Reject step' }).click();
    check('rejection stops the run', (await summary.textContent()).includes('Nothing was paid'));
    check('interaction console clean (example)', errors.length === 0, errors.join(' | '));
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
    check('success only after the provider accepts', received.length === 1 && received[0].reply_to === 'ada@example.com' && received[0].text.includes('AI automation'));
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
    for (const id of ['ai-agents', 'automation', 'web-applications', 'custom-software']) check(`home shows ${id}`, await page.locator(`#${id} h2`).isVisible() && await page.locator(`#${id} .dm`).isVisible());
    check('home links all eight services', (await page.locator('.h-build a').count()) === 8);
    // Every demo answers to its own controls.
    const shows = (sel) => page.locator(sel).isVisible();
    const pick = (demo, label) => page.locator(`[data-demo="${demo}"] label`, { hasText: label }).click();
    check('agent demo starts paused', await shows('[data-demo="agent"] [data-when="wait"]'));
    await pick('agent', 'Approve refund');
    check('agent demo completes on approval', await shows('[data-demo="agent"] [data-when="yes"]'));
    await pick('agent', 'Start again');
    await page.locator('input[name="agent-decision"][value="no"]').focus();
    await page.keyboard.press('Space');
    check('agent demo declines by keyboard', await shows('[data-demo="agent"] [data-when="no"]'));
    await pick('flow', '$7,420');
    check('automation demo routes to the approver', await shows('[data-demo="flow"] [data-when="ask"]'));
    await pick('app', 'Jobs');
    check('app demo changes view', await shows('[data-demo="app"] [data-view="jobs"]') && !(await shows('[data-demo="app"] [data-view="overview"]')));
    const wide = (await page.locator('.ap__app').boundingBox()).width;
    await pick('app', 'Phone');
    check('app demo becomes a phone screen', (await page.locator('.ap__app').boundingBox()).width < wide);
    await pick('arch', 'Take a payment');
    check('system map follows the request', await shows('[data-demo="arch"] [data-when="pay"]'));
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

  // Reduced motion: nothing keeps animating.
  {
    const { context, page } = await open(1440, { reducedMotion: 'reduce' });
    await page.goto(PLAIN + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
    check('reduced motion stops animation', running === 0, `${running} running`);
    await context.close();
  }
} finally {
  await browser?.close();
  servers.forEach((s) => s.kill());
  mock.close();
}

writeFileSync(`${OUT}/results.json`, JSON.stringify({ date: new Date().toISOString(), passed: passed.length, failed: problems.length, problems }, null, 2));
console.log(`\n${passed.length} passed, ${problems.length} failed`);
problems.forEach((p) => console.log('  FAIL', p));
process.exitCode = problems.length ? 1 : 0;
