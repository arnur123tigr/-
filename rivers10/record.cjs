// node record.cjs out.mp4 [from] [to] -> silent 1080x1920 30 fps video (frames rendered one by one, piped to ffmpeg); writes out.cues.json
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const root = __dirname, out = path.resolve(process.argv[2]), fps = 30;
const MIME = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.ttf': 'font/ttf', '.jpg': 'image/jpeg', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 540, height: 960 } }); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto(`http://localhost:${srv.address().port}/scene.html`); await p.waitForFunction(() => window.ready, null, { timeout: 300000 });
  const end = await p.evaluate(() => window.END);
  if (process.env.CUES) fs.writeFileSync(out + '.cues.json', JSON.stringify(await p.evaluate(() => window.getCues())));
  const i0 = Math.round(+(process.argv[3] || 0) * fps), i1 = Math.round(Math.min(end, +(process.argv[4] || end)) * fps);
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = i0; i < i1; i++) {
    const url = await p.evaluate(async t => { await render(t); return document.getElementById('c').toDataURL('image/jpeg', 0.94); }, i / fps);
    if (!ff.stdin.write(Buffer.from(url.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    if ((i - i0) % 150 === 0) console.log(`frame ${i - i0}/${i1 - i0}  ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); srv.close(); console.log('done', out, ((Date.now() - t0) / 1000).toFixed(0) + ' s');
})();
