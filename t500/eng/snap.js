// node snap.js EP LANG t1,t2,... outdir -> PNG frames (for checking)
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = __dirname, [ep, lang, ts, od] = process.argv.slice(2);
const MIME = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.ttf': 'font/ttf', '.jpg': 'image/jpeg', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 540, height: 960 } });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => console.log('LOG', m.text()));
  await p.goto(`http://localhost:${srv.address().port}/scene.html?ep=${ep}&lang=${lang}&style=${process.env.STYLE || ''}`); await p.waitForFunction(() => window.ready, null, { timeout: 120000 });
  fs.mkdirSync(od, { recursive: true });
  for (const t of ts.split(',').map(Number)) {
    const t0 = Date.now(); const url = await p.evaluate(async t => { await render(t); return document.getElementById('c').toDataURL('image/jpeg', .9); }, t);
    fs.writeFileSync(path.join(od, `f_${ep}_${lang}_${t.toFixed(1)}.jpg`), Buffer.from(url.split(',')[1], 'base64')); console.log(t, Date.now() - t0, 'ms');
  }
  await b.close(); srv.close();
})();
