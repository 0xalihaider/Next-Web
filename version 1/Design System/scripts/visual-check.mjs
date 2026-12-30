#!/usr/bin/env node
/**
 * Visual, responsive and accessibility check of the built showcase.
 *   npm run build && npm run check:visual
 * - Serves dist/ with `vite preview`
 * - For each viewport: full-page screenshot (both themes at 1440 and 390), horizontal-overflow check,
 *   console errors, and an axe-core WCAG 2.2 AA scan.
 * Writes reports/visual/*.png and reports/visual/report.json. Exits 1 on overflow, console errors or axe violations.
 * Needs a local Chrome/Chromium: set CHROME_PATH, defaults to `google-chrome`.
 */
import { spawn, execSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const out = 'reports/visual';
mkdirSync(out, { recursive: true });
const widths = [320, 375, 390, 768, 1024, 1280, 1440, 1920];
const port = 4179;
const server = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { stdio: 'ignore', detached: true });
const url = `http://127.0.0.1:${port}/`;
const wait = async () => { for (let i = 0; i < 50; i++) { try { await fetch(url); return; } catch { await new Promise((r) => setTimeout(r, 200)); } } throw new Error('preview did not start'); };

const executablePath = process.env.CHROME_PATH || execSync('command -v google-chrome || command -v chromium || command -v chromium-browser').toString().trim();
const report = { generatedAt: new Date().toISOString(), viewports: [] };
let failed = false;
try {
  await wait();
  const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] });
  for (const width of widths) {
    for (const theme of width === 1440 || width === 390 ? ['light', 'dark'] : ['light']) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
      await ctx.addInitScript((t) => localStorage.setItem('wt-theme', t), theme);
      const page = await ctx.newPage();
      const errors = [];
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
      page.on('pageerror', (e) => errors.push(String(e)));
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const offenders = [];
        for (const el of document.querySelectorAll('body *')) {
          const r = el.getBoundingClientRect();
          if (r.width && r.right > vw + 1 && !el.closest('.wt-table-wrap, .wt-flow, .wt-code pre, .wt-tabs__list, .wt-log__lines, .ds-motion-track, [data-radix-popper-content-wrapper]')) offenders.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} → ${Math.round(r.right)}px`);
        }
        return { scrollWidth: document.documentElement.scrollWidth, vw, offenders: offenders.filter((o, i, a) => !a.slice(0, i).some((p) => o.startsWith(p.split(' ')[0]))).slice(0, 25) };
      });
      await page.addScriptTag({ content: axeSource });
      const axe = await page.evaluate(async () => {
        const r = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } });
        return r.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 5).map((n) => n.target.join(' ')) }));
      });
      const file = `${out}/${width}-${theme}.png`;
      await page.screenshot({ path: file, fullPage: true });
      const horizontalScroll = overflow.scrollWidth > overflow.vw;
      const entry = { width, theme, horizontalScroll, overflow: overflow.offenders, consoleErrors: errors, axeViolations: axe, screenshot: file };
      report.viewports.push(entry);
      if (horizontalScroll || errors.length || axe.length) failed = true;
      console.log(`${String(width).padStart(4)} ${theme.padEnd(5)} scroll-x:${horizontalScroll ? 'YES' : 'no'} console:${errors.length} axe:${axe.length}${axe.length ? ' ' + axe.map((a) => a.id).join(',') : ''}`);
      await ctx.close();
    }
  }
  await browser.close();
} finally {
  try { process.kill(-server.pid, 'SIGTERM'); } catch { server.kill(); }
}
writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 2));
process.exit(failed ? 1 : 0);
