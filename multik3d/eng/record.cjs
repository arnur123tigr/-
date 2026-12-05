// node record.cjs EP out.mp4 [t0] [t1] [step]  — renders frames and pipes PNGs... uses JPEG frames into ffmpeg
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path'); const { spawn } = require('child_process');
const root = __dirname; const [EP, OUT, T0 = '0', T1 = '', STILL = ''] = process.argv.slice(2);
const MIME = { '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.html': 'text/html' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
srv.listen(0, async () => {
  const port = srv.address().port;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => console.log('PAGEERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('ERR', m.text().slice(0, 300)); });
  await p.goto(`http://localhost:${port}/scene.html?ep=${EP}`); await p.waitForFunction('window.__ready', null, { timeout: 120000 });
  const total = await p.evaluate('window.TOTAL');
  if (STILL) { // comma list of times -> jpgs
    for (const t of STILL.split(',')) { const d = await p.evaluate(`renderAt(${t}).toDataURL('image/jpeg', .9)`); fs.writeFileSync(`${OUT}_${t}.jpg`, Buffer.from(d.split(',')[1], 'base64')); console.log('still', t); }
    await b.close(); srv.close(); return; }
  const t0 = +T0, t1 = T1 ? +T1 : total; const n = Math.round((t1 - t0) * 30);
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', OUT], { stdio: ['pipe', 'inherit', 'inherit'] });
  const st = Date.now();
  for (let i = 0; i < n; i++) { const t = t0 + i / 30; const d = await p.evaluate(`renderAt(${t}).toDataURL('image/jpeg', .93)`);
    if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 150 === 0) console.log(EP, t.toFixed(1), ((Date.now() - st) / 1000 / (i + 1)).toFixed(2), 's/f'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await b.close(); srv.close(); console.log('done', OUT);
});
