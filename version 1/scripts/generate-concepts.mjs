// Renders the concept screens in public/images/work/ from HTML in the brand palette, with fictional data.
// These are illustrations, not client work, and nothing here is AI-generated or stock.
//   node scripts/generate-concepts.mjs
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { color, coral, fonts, ink, paper, ROOT } from './brand.mjs';

const OUT = join(ROOT, 'public/images/work');
const rule = color('neutral', 200);
const soft = color('neutral', 700);

const css = `${fonts}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1600px;height:1000px;overflow:hidden;background:${paper};color:${ink};font:24px/1.35 Text;font-variant-numeric:tabular-nums}
header{display:flex;justify-content:space-between;align-items:center;height:92px;padding:0 40px;border-bottom:2px solid ${ink};font:500 32px Display}
header span{font:20px Text;color:${soft}}
main{display:grid;gap:24px;padding:32px 40px;height:908px}
.p{background:#fff;padding:28px;overflow:hidden}
.ask{background:${color('signal', 100)};border-top:12px solid ${coral}}
.h{font:500 28px Display;margin-bottom:18px}
.m{color:${soft};font-size:21px}
.row{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:17px 0;border-top:1px solid ${rule}}
.ask .row{border-color:${color('signal', 300)}}
.tag{font-size:21px;white-space:nowrap}
.ok{color:${color('green', 700)}}.wait{color:${color('signal', 700)};font-weight:600}.live{font-weight:600}
.big{font:500 68px Display;letter-spacing:-.02em}
.btn{display:inline-block;padding:14px 28px;border:1.5px solid ${ink};margin-right:12px}
.btn.on{background:${coral};border-color:${coral};font-weight:500}
`;
const row = (a, b, tag, tone = '') => `<div class="row"><div>${a}<div class="m">${b}</div></div><span class="tag ${tone}">${tag}</span></div>`;
const fact = (k, v) => `<div class="row"><span class="m">${k}</span><span>${v}</span></div>`;

const screens = {
  'invoice-desk': ['Invoice desk', `<main style="grid-template-columns:1fr 1.05fr">
    <div class="p"><div class="h">Today’s invoices</div>
      ${row('Brightline Freight', 'BF-2291 · $7,420.00', 'Needs approval', 'wait')}
      ${row('Northgate Supply', 'NS-771 · $2,480.00', 'Check total', 'wait')}
      ${row('Harbor Print', 'HP-108 · $312.40', 'Posted', 'ok')}
      ${row('Brightline Freight', 'BF-2290 · $980.00', 'Posted', 'ok')}
      ${row('Ridge Electrical', 'RE-55 · $1,140.00', 'Reading', 'live')}
      ${row('Oakfield Water', 'OW-19 · $86.20', 'Posted', 'ok')}
      ${row('Kestrel Tools', 'KT-402 · $455.00', 'Posted', 'ok')}
    </div>
    <div class="p ask"><div class="m">Brightline Freight · BF-2291</div><div class="big" style="margin:6px 0 22px">$7,420.00</div>
      ${fact('Purchase order', 'PO-1184')}${fact('Order match', 'Amounts agree')}${fact('Rule', 'Over $5,000 needs a person')}${fact('Prepared by', 'Invoice agent, 10:42')}
      <div style="margin-top:36px"><span class="btn on">Approve and post</span><span class="btn">Reject</span></div>
      <div style="margin-top:40px;line-height:1.9;color:${soft}">10:41:58 invoice read<br>10:41:59 order PO-1184 matched<br>10:42:07 approval requested</div>
    </div></main>`],
  'support-desk': ['Support console', `<main style="grid-template-columns:1fr;grid-template-rows:auto 1fr">
    <div class="p"><div class="m">Customer · ticket 4182</div><div style="font-size:34px;margin-top:8px">I was charged twice for order 20931. Can you refund one?</div></div>
    <div class="p"><div class="h">Agent steps</div>
      ${row('Order system', 'Two charges of $84.00 found', 'Read', 'ok')}
      ${row('Help article', 'Duplicate charges are refunded in full', 'Read', 'ok')}
      ${row('Refund $84.00', 'Needs a person’s approval', 'Waiting', 'wait')}
      <div style="margin-top:22px;padding:24px;background:${paper};"><div class="m">Draft reply, not sent</div>You were charged twice. Once approved, $84.00 goes back to the same card.</div>
      <div style="margin-top:28px"><span class="btn on">Approve refund</span><span class="btn">Edit reply</span></div>
    </div></main>`],
  'field-jobs': ['Job planner', `<main style="grid-template-columns:1fr"><div class="p"><div class="h">This week</div>
    <div style="display:grid;grid-template-columns:170px repeat(4,1fr);gap:12px">
    ${['', 'Mon', 'Tue', 'Wed', 'Thu'].map((d) => `<div class="m">${d}</div>`).join('')}
    ${[['R. Okafor', ['Boiler service|live', 'Pump repair|ok', '', 'Valve check|']], ['M. Silva', ['Lift inspection|wait', '', 'Meter fitting|', 'Boiler service|']], ['A. Chen', ['', 'Meter fitting|ok', 'Panel upgrade|', '']], ['J. Park', ['Safety audit|ok', 'Lift inspection|', '', 'Pump repair|wait']], ['S. Amari', ['', 'Valve check|', 'Boiler service|ok', 'Meter fitting|']]]
      .map(([who, days]) => `<div style="padding-top:34px">${who}</div>` + days.map((d) => { const [t, tone] = d.split('|'); return t ? `<div style="height:118px;padding:16px;background:${paper};border-left:4px solid ${tone === 'wait' ? coral : ink}">${t}<div style="margin-top:10px"><span class="tag ${tone}">${tone === 'live' ? 'On site' : tone === 'ok' ? 'Done' : tone === 'wait' ? 'Needs part' : 'Booked'}</span></div></div>` : '<div style="height:118px;border-top:1px solid ${rule};"></div>'; }).join('')).join('')}
    </div></div></main>`],
  'saas-admin': ['Admin · your product', `<main style="grid-template-columns:1.6fr 1fr;grid-template-rows:auto 1fr">
    <div class="p"><div class="h">Usage, last 12 weeks</div><div style="display:flex;align-items:flex-end;gap:16px;height:170px">${[34, 52, 41, 63, 58, 72, 49, 80, 68, 90, 76, 96].map((h, i) => `<div style="flex:1;height:${h}%;background:${i === 11 ? ink : color('neutral', 300)}"></div>`).join('')}</div></div>
    <div class="p"><div class="h">Plan</div><div class="big">$290 <span class="m">per month</span></div>${fact('Seats', '12 of 15')}${fact('Renews', '1 January')}</div>
    <div class="p" style="grid-column:1/-1"><div class="h">Customer accounts</div>
      ${row('Acme Fitness', '12 users · isolated data', 'Active', 'ok')}${row('Blue Harbor', '4 users · isolated data', 'Active', 'ok')}${row('Corvid Labs', '7 users · isolated data', 'Trial', 'wait')}</div></main>`],
};

const jobs = [['R. Okafor', 'Boiler service', 'On site', 'live'], ['M. Silva', 'Lift inspection', 'Needs part', 'wait'], ['A. Chen', 'Meter fitting', 'Done', 'ok'], ['J. Park', 'Safety audit', 'Done', 'ok'], ['S. Amari', 'Valve check', 'Booked', ''], ['R. Okafor', 'Pump repair', 'Done', 'ok']];
const actions = (a, b) => `<div style="margin-top:26px"><span class="btn on">${a}</span><span class="btn">${b}</span></div>`;

const PAIRED = ['invoice-desk', 'support-desk'];
const PAIR_HEIGHT = 1100;
const phone = {
  'invoice-desk': ['Invoice desk', `<main>
    <div class="p ask"><div class="m">Brightline Freight · BF-2291</div><div class="big">$7,420.00</div>
      ${fact('Order match', 'Amounts agree')}${fact('Rule', 'Over $5,000 needs a person')}${actions('Approve and post', 'Reject')}</div>
    <div class="p"><div class="h">Today’s invoices</div>
      ${row('Northgate Supply', 'NS-771 · $2,480.00', 'Check total', 'wait')}${row('Harbor Print', 'HP-108 · $312.40', 'Posted', 'ok')}${row('Ridge Electrical', 'RE-55 · $1,140.00', 'Reading', 'live')}</div></main>`],
  'support-desk': ['Support console', `<main>
    <div class="p"><div class="m">Customer · ticket 4182</div><div style="margin-top:8px">I was charged twice for order 20931. Can you refund one?</div></div>
    <div class="p"><div class="h">Agent steps</div>
      ${row('Order system', 'Two charges found', 'Read', 'ok')}${row('Help article', 'Duplicates are refunded', 'Read', 'ok')}${row('Refund $84.00', 'Needs approval', 'Waiting', 'wait')}
      ${actions('Approve refund', 'Edit reply')}</div></main>`],
  'field-jobs': ['Job planner', `<main><div class="p"><div class="h">This week</div>${jobs.map(([who, job, tag, tone]) => row(job, who, tag, tone)).join('')}</div></main>`],
  'saas-admin': ['Admin · your product', `<main>
    <div class="p"><div class="h">Usage, last 12 weeks</div><div style="display:flex;align-items:flex-end;gap:12px;height:220px">${[34, 52, 41, 63, 58, 72, 49, 80, 68, 90, 76, 96].map((h, i) => `<div style="flex:1;height:${h}%;background:${i === 11 ? ink : color('neutral', 300)}"></div>`).join('')}</div></div>
    <div class="p"><div class="h">Customer accounts</div>${row('Acme Fitness', '12 users', 'Active', 'ok')}${row('Blue Harbor', '4 users', 'Active', 'ok')}${row('Corvid Labs', '7 users', 'Trial', 'wait')}</div></main>`],
};
const phoneCss = `body{width:800px;height:100vh;font-size:30px}header{height:100px;padding:0 32px;font-size:34px}header span{font-size:20px}
main{display:flex;flex-direction:column;gap:20px;padding:24px;height:calc(100vh - 100px)}.p{padding:28px;flex:none}.p:last-child{flex:1 0 auto}.h{font-size:32px;margin-bottom:12px}.m{font-size:26px}.row{padding:18px 0}.tag{font-size:23px}.big{font-size:76px}`;

/** Nothing may be cut off: every element must sit inside its panel and inside the picture. */
const cut = () => page.evaluate(() => [...document.querySelectorAll('body *')].filter((el) => {
  const r = el.getBoundingClientRect(); const box = (el.parentElement.closest('.p') ?? document.body).getBoundingClientRect();
  return r.width && (r.right > box.right + 1 || r.bottom > box.bottom + 1 || el.scrollHeight > el.clientHeight + 2 && el.classList.contains('p'));
}).map((el) => el.textContent.trim().slice(0, 30)));

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome' });
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
let written = 0;
for (const [set, extra, width, height, suffix] of [[screens, '', 1600, 1000, ''], [phone, phoneCss, 800, 1100, '-phone']]) {
  await page.setViewportSize({ width, height });
  for (const [slug, [title, body]] of Object.entries(set)) {
    await page.setContent(`<!doctype html><style>${css}${extra}</style><header>${title}<span>Concept · fictional data</span></header>${body}`);
    await page.evaluate(() => document.fonts.ready);
    if (suffix) {
      // As tall as the content needs, so nothing is cut and no empty space is left. Pairs share a height.
      await page.setViewportSize({ width, height: 600 });
      const need = await page.evaluate(() => 148 + [...document.querySelectorAll('.p')].reduce((sum, p) => sum + p.scrollHeight + 22, -20));
      await page.setViewportSize({ width, height: Math.max(need, PAIRED.includes(slug) ? PAIR_HEIGHT : 0) });
    }
    const overflow = await cut();
    if (overflow.length) throw new Error(`${slug}${suffix} is cut off: ${overflow.join(' | ')}`);
    await sharp(await page.screenshot({ type: 'png' })).webp({ quality: 84, effort: 6 }).toFile(join(OUT, `${slug}${suffix}.webp`));
    written++;
    if (suffix) console.log(`  ${slug}-phone is ${page.viewportSize().height}px tall`);
  }
}
await browser.close();
console.log(`Wrote ${written} concept screens to public/images/work`);
