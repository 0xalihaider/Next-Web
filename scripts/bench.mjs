// usage: node scripts/bench.mjs <urlA> [urlB]   (RUNS=5 to change the run count)
// Lighthouse, mobile preset. Runs alternate between A and B so background load hits both.
import { execFileSync } from 'node:child_process';
import { loadavg, cpus } from 'node:os';

const urls = process.argv.slice(2);
if (!urls.length) throw new Error('usage: node scripts/bench.mjs <urlA> [urlB]');
const runs = Math.max(3, Number(process.env.RUNS) || 5);
const metrics = {
  'first-contentful-paint': 'FCP ms',
  'largest-contentful-paint': 'LCP ms',
  'total-blocking-time': 'TBT ms',
  'cumulative-layout-shift': 'CLS',
};
const results = urls.map(() => []);
const loads = [];

for (let run = 0; run < runs; run++) {
  for (const [i, url] of urls.entries()) {
    loads.push(loadavg()[0]);
    const out = execFileSync(
      'npx',
      ['-y', 'lighthouse@13.8', url, '--only-categories=performance', '--output=json', '--quiet', '--chrome-flags=--headless=new'],
      { maxBuffer: 64 * 1024 * 1024 },
    );
    const report = JSON.parse(out);
    results[i].push(Object.fromEntries(Object.keys(metrics).map((k) => [k, report.audits[k].numericValue])));
    console.error(`run ${run + 1} ${url} done`);
  }
}

const median = (v) => [...v].sort((a, b) => a - b)[Math.floor(v.length / 2)];
const show = (k, v) => (k === 'cumulative-layout-shift' ? v.toFixed(3) : Math.round(v));
for (const [i, url] of urls.entries()) {
  console.log(`\n${url}  (${runs} runs, median [min to max])`);
  for (const [k, label] of Object.entries(metrics)) {
    const v = results[i].map((r) => r[k]);
    console.log(`  ${label.padEnd(7)} ${show(k, median(v))}  [${show(k, Math.min(...v))} to ${show(k, Math.max(...v))}]`);
  }
}
console.log(`\n1-minute load average ${Math.min(...loads).toFixed(1)} to ${Math.max(...loads).toFixed(1)} on ${cpus().length} CPUs`);
