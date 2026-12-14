#!/usr/bin/env node
// audit.mjs — load a static site in headless Chrome at several widths, capture screenshots,
// and report console errors, failed requests, and basic content checks.
// usage: node scripts/audit.mjs [dir] [port]
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { writeFile, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const ROOT = resolve(process.argv[2] || '.');
const PORT = Number(process.argv[3] || 8123);
const CDP = 9500 + Math.floor(Math.random() * 300);
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const VIEWS = [
  { name: 'mobile', w: 390, h: 844 },
  { name: 'desktop', w: 1440, h: 900 },
];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let server, chrome, ws;
const report = { url: `http://127.0.0.1:${PORT}/`, views: {}, errors: [], failedRequests: [] };

const send = (method, params = {}) => new Promise((done, fail) => {
  const id = send.n = (send.n || 0) + 1;
  const on = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id !== id) return;
    ws.removeEventListener('message', on);
    m.error ? fail(new Error(method + ': ' + m.error.message)) : done(m.result);
  };
  ws.addEventListener('message', on);
  ws.send(JSON.stringify({ id, method, params }));
});

const evaluate = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
  return r.result.value;
};

try {
  server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
  for (let i = 0; i < 40; i++) { try { if ((await fetch(report.url)).ok) break; } catch {} await wait(150); }

  const profile = await mkdtemp(join(tmpdir(), 'audit-'));
  chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${CDP}`, `--user-data-dir=${profile}`,
    '--no-first-run', '--disable-gpu', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
  let list;
  for (let i = 0; i < 60; i++) { try { const r = await fetch(`http://127.0.0.1:${CDP}/json/list`); if (r.ok) { list = await r.json(); break; } } catch {} await wait(200); }
  const page = list.find((t) => t.type === 'page');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((ok, no) => { ws.addEventListener('open', ok); ws.addEventListener('error', no); });

  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.method === 'Runtime.exceptionThrown') report.errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') report.errors.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
    if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) report.failedRequests.push(`${m.params.response.status} ${m.params.response.url}`);
    if (m.method === 'Network.loadingFailed' && !m.params.canceled) report.failedRequests.push(`FAILED ${m.params.errorText}`);
  });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');
  mkdirSync(join(ROOT, 'shots'), { recursive: true });

  for (const v of VIEWS) {
    await send('Emulation.setDeviceMetricsOverride', { width: v.w, height: v.h, deviceScaleFactor: 2, mobile: v.w < 600 });
    await send('Page.navigate', { url: report.url });
    for (let i = 0; i < 60; i++) { if ((await evaluate('document.readyState')) === 'complete') break; await wait(150); }
    await wait(700);

    // scroll through so lazy reveals and the set-piece run
    const height = await evaluate('document.documentElement.scrollHeight');
    for (let y = 0; y < height; y += 600) { await evaluate(`window.scrollTo(0, ${y})`); await wait(120); }
    await evaluate('window.scrollTo(0, 0)');
    await wait(600);

    const info = await evaluate(`JSON.stringify({
      title: document.title,
      h1: Array.from(document.querySelectorAll('h1')).map(e => e.textContent.trim()),
      sections: document.querySelectorAll('section').length,
      headings: Array.from(document.querySelectorAll('h2')).map(e => e.textContent.trim()).slice(0, 8),
      height: document.documentElement.scrollHeight,
      overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      links: Array.from(document.querySelectorAll('a[href]')).length,
      placeholders: (document.body.innerText.match(/\\[/g) || []).length
    })`);
    const parsed = JSON.parse(info);
    report.views[v.name] = parsed;

    const shot = await send('Page.captureScreenshot', {
      format: 'png', captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: v.w, height: Math.min(parsed.height, 9000), scale: 1 },
    });
    await writeFile(join(ROOT, 'shots', `audit-${v.name}.png`), Buffer.from(shot.data, 'base64'));
  }

  report.ok = report.errors.length === 0 && report.failedRequests.length === 0;
  console.log(JSON.stringify(report, null, 2));
} catch (e) {
  console.log(JSON.stringify({ fatal: String(e), ...report }, null, 2));
  process.exitCode = 1;
} finally {
  try { ws?.close(); } catch {}
  chrome?.kill('SIGKILL');
  server?.kill('SIGKILL');
}
