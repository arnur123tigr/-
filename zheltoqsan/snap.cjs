// node snap.cjs t1 t2 ... -> /tmp/zsnap/f_<t>.jpg (half size)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const root = __dirname; const MIME = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.ttf': 'font/ttf', '.jpg': 'image/jpeg', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 540, height: 960 } }); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => console.log('LOG', m.text()));
  await p.goto(`http://localhost:${srv.address().port}/scene.html`); await p.waitForFunction(() => window.ready || window.__err, null, { timeout: 120000 }).catch(e => console.log('timeout'));
  fs.mkdirSync('/tmp/zsnap', { recursive: true });
  for (const t of process.argv.slice(2)) { const u = await p.evaluate(async t => { await render(t); return document.getElementById('c').toDataURL('image/jpeg', .85); }, +t); fs.writeFileSync(`/tmp/zsnap/f_${t}.jpg`, Buffer.from(u.split(',')[1], 'base64')); }
  await b.close(); srv.close(); })();
