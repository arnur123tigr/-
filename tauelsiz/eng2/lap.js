// Laptop renderer (Windows, GPU): node lap.js EP LANG  -> out/tauelsiz_EP_LANG.mp4 (video + audio/a_EP_LANG.m4a in one pass)
// needs: npm i playwright-core ; Chrome installed. CHROME env overrides browser path.
const { chromium } = require('playwright-core');
const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const root = __dirname, ep = process.argv[2], lang = process.argv[3], fps = 30;
const out = path.join(root, 'out', `tauelsiz_${ep}_${lang}.mp4`), tmp = out + '.part.mp4';
const MIME = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.ttf': 'font/ttf', '.jpg': 'image/jpeg', '.png': 'image/png', '.bin': 'application/octet-stream' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0);
(async () => {
  fs.mkdirSync(path.join(root, 'out'), { recursive: true });
  const exe = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const b = await chromium.launch({ executablePath: exe, headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-gpu-rasterization'] });
  const p = await b.newPage({ viewport: { width: 540, height: 960 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto(`http://localhost:${srv.address().port}/scene.html?ep=${ep}&lang=${lang}`); await p.waitForFunction(() => window.ready, null, { timeout: 300000 });
  console.log('GPU:', await p.evaluate(() => { const g = document.createElement('canvas').getContext('webgl'); const x = g && g.getExtension('WEBGL_debug_renderer_info'); return x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : '?'; }));
  const end = await p.evaluate(() => window.END), n = Math.round(end * fps);
  const ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-i', path.join(root, 'audio', `a_${ep}_${lang}.m4a`),
    '-map', '0:v', '-map', '1:a', '-vf', 'scale=in_color_matrix=bt601:out_color_matrix=bt709:in_range=tv:out_range=tv:flags=accurate_rnd+full_chroma_int',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-maxrate', '2200k', '-bufsize', '4400k', '-pix_fmt', 'yuv420p', '-g', '60',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv', '-c:a', 'copy', '-movflags', '+faststart', '-shortest', tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    const url = await p.evaluate(async t => { await render(t); return document.getElementById('c').toDataURL('image/jpeg', 0.95); }, i / fps);
    if (!ff.stdin.write(Buffer.from(url.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 300 === 0) console.log(`ep${ep} ${lang} frame ${i}/${n}  ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  }
  ff.stdin.end(); const code = await new Promise(r => ff.on('close', r));
  await b.close(); srv.close();
  if (code === 0) { fs.renameSync(tmp, out); console.log('DONE', out, ((Date.now() - t0) / 1000).toFixed(0) + ' s'); } else { console.log('FFMPEG FAIL', code); process.exit(1); }
})();
