/**
 * Full-page screenshots of every route, against a running server, several pages at a time.
 *   BASE_URL=http://localhost:4300 node scripts/shots.mjs <out-dir> [widths=1440,390] [route,route]
 */
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';

const base = process.env.BASE_URL ?? 'http://localhost:3000';
const [out = 'reports/qa/shots', widths = '1440,390', only] = process.argv.slice(2);
const SERVICES = ['ai-agent-development', 'ai-automation', 'custom-software-development', 'web-application-development', 'business-process-automation', 'ai-integrations', 'saas-development', 'technical-consulting'];
const routes = only ? only.split(',') : ['/', '/products', '/services', ...SERVICES.map((s) => `/services/${s}`), '/about', '/contact', '/nope'];
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome' });
const jobs = widths.split(',').flatMap((w) => routes.map((route) => ({ width: Number(w), route })));

async function worker() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const { width, route } = job;
    const page = await browser.newPage({ viewport: { width, height: width < 600 ? 844 : 900 } });
    page.on('console', (m) => m.type() === 'error' && !route.includes('nope') && console.log(`${route} @${width}: ${m.text()}`));
    await page.goto(base + route, { waitUntil: 'load' });
    // Ask for every picture and wait for it, rather than for a fixed time. The scroll settles anything tied to it.
    await page.evaluate(async () => {
      await Promise.all([...document.images].filter((i) => i.getClientRects().length).map((i) => ((i.loading = 'eager'), i.decode().catch(() => {}))));
      for (let y = 0; y < document.body.scrollHeight; y += 900) { window.scrollTo(0, y); await new Promise((r) => requestAnimationFrame(r)); }
      window.scrollTo(0, 0);
      await document.fonts.ready;
    });
    await page.waitForTimeout(400);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (over > 0) console.log(`${route} @${width}: overflows by ${over}px`);
    await page.screenshot({ path: `${out}/${route.replaceAll('/', '_')}-${width}.png`, fullPage: true });
    await page.close();
  }
}
await Promise.all([worker(), worker(), worker()]);
await browser.close();
