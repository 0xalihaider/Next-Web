// usage: node scripts/weigh.mjs [baseUrl] [route...]  (CHUNKS=1 lists every file) ; compressed bytes per script/style as transferred, plus page height at 390.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');
const [base = 'http://localhost:4100', ...rest] = process.argv.slice(2);
const routes = rest.length ? rest : ['/', '/products', '/services', '/services/ai-automation', '/about', '/contact'];
const b = await chromium.launch({ channel: 'chrome' });
for (const route of routes) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  const req = new Map(), done = [];
  cdp.on('Network.responseReceived', (e) => req.set(e.requestId, { url: e.response.url, type: e.type, mime: e.response.mimeType }));
  cdp.on('Network.loadingFinished', (e) => req.has(e.requestId) && done.push({ ...req.get(e.requestId), bytes: e.encodedDataLength }));
  await page.goto(base + route, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const inHtml = await page.evaluate(() => [...document.querySelectorAll('script[src]')].filter((s) => !s.noModule).map((s) => s.src));
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const js = done.filter((d) => /javascript/.test(d.mime)), css = done.filter((d) => /css/.test(d.mime));
  const kb = (l) => +(l.reduce((s, d) => s + d.bytes, 0) / 1024).toFixed(1);
  console.log(JSON.stringify({ route, jsAll: kb(js), jsInHtml: kb(js.filter((d) => inHtml.includes(d.url))), css: kb(css), font: kb(done.filter((d) => /font/.test(d.mime))), height }));
  if (process.env.CHUNKS) for (const d of [...js, ...css].sort((a, z) => z.bytes - a.bytes)) console.log('   ', (d.bytes / 1024).toFixed(1).padStart(6), inHtml.includes(d.url) ? 'html ' : 'later', d.url.split('/').pop());
  await ctx.close();
}
await b.close();
