/**
 * Header state at every width, against a running server. Run it against `next dev` too:
 * development orders stylesheets differently from production.
 *   BASE_URL=http://localhost:3000 node scripts/nav-check.mjs
 */
import { chromium } from 'playwright-core';

const base = process.env.BASE_URL ?? 'http://localhost:3000';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome' });
let failed = 0;
const check = (name, ok, detail = '') => { if (!ok) { failed++; console.log(`FAIL ${name} ${detail}`); } };

for (const width of [360, 390, 430, 768, 1023, 1024, 1280, 1440, 1920]) {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  await page.goto(base, { waitUntil: 'networkidle', timeout: 90_000 });
  const desktop = width >= 1024;
  check(`${width} menu button ${desktop ? 'hidden' : 'shown'}`, (await page.getByRole('button', { name: 'Open menu' }).isVisible()) !== desktop);
  check(`${width} desktop links ${desktop ? 'shown' : 'hidden'}`, (await page.locator('.wt-header__nav').isVisible()) === desktop);
  check(`${width} menu closed on load`, (await page.getByRole('dialog').count()) === 0);
  if (!desktop) {
    await page.getByRole('button', { name: 'Open menu' }).click();
    const dialog = page.getByRole('dialog');
    check(`${width} menu opens`, await dialog.isVisible());
    check(`${width} page scroll locked`, await page.evaluate(() => getComputedStyle(document.documentElement).overflow === 'hidden'));
    check(`${width} focus moves into the menu`, await page.evaluate(() => Boolean(document.activeElement.closest('dialog'))));
    check(`${width} trigger reports expanded`, (await page.locator('.wt-header__mobile').getAttribute('aria-expanded')) === 'true');
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'hidden' });
    check(`${width} focus returns to the trigger`, await page.locator('.wt-header__mobile').evaluate((b) => b === document.activeElement));
    check(`${width} page scroll restored`, await page.evaluate(() => getComputedStyle(document.documentElement).overflow !== 'hidden'));
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.getByRole('button', { name: 'Close menu' }).click();
    await dialog.waitFor({ state: 'hidden' });
    await page.getByRole('button', { name: 'Open menu' }).click();
    await dialog.getByRole('link', { name: 'About' }).click();
    await page.waitForURL(/\/about/, { timeout: 90_000 });
    check(`${width} menu closes after choosing a page`, (await page.getByRole('dialog').count()) === 0);
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(400);
    check(`${width} open menu closes when the window becomes wide`, (await page.getByRole('dialog').count()) === 0);
  }
  if (desktop) {
    check(`${width} menu and backdrop not rendered`, !(await page.locator('.s-menu-dialog').isVisible()));
    const trigger = page.getByRole('button', { name: 'Services' });
    await trigger.click();
    const item = page.locator('.wt-nav-panel').getByRole('link', { name: /^AI agent development/ });
    check(`${width} services panel opens`, await item.isVisible());
    await page.keyboard.press('Escape');
    check(`${width} services panel closes on Escape`, !(await item.isVisible()));
    await trigger.click();
    await item.click();
    await page.waitForURL(/ai-agent-development/, { timeout: 90_000 });
    check(`${width} panel closes after choosing a service`, !(await item.isVisible()));
  }
  await page.close();
}
const page = await browser.newPage();
await page.goto(base, { waitUntil: 'networkidle' });
const order = await page.evaluate(() => {
  const seen = [];
  for (const sheet of document.styleSheets) for (const rule of sheet.cssRules) {
    const names = rule.constructor.name === 'CSSLayerStatementRule' ? [...rule.nameList] : rule.constructor.name === 'CSSLayerBlockRule' ? [rule.name] : [];
    for (const n of names) if (!seen.includes(n)) seen.push(n);
  }
  return seen.join(',');
});
check('cascade layer order', order === 'reset,tokens,base,components,utilities', order);
await browser.close();
console.log(failed ? `${failed} failed` : 'header checks passed');
process.exit(failed ? 1 : 0);
