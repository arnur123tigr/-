// sprites (Gemini chibi figures, keyed PNGs), photo scenes and UI pieces for the 2026-12-03 Joan remake
function solid(rings, col, a) {   // opaque flat fill like the reference (red/blue countries) with a light edge
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a * .9; pathRings(rings); ctx.fillStyle = col; ctx.fill('evenodd');
  ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
}
function sprite(k, x, y, h, a, o = {}) {   // bottom-centre anchored; pops in with a back-ease, gentle bob
  const im = IM[k]; if (!im || a <= 0) return;
  const t = o.t || 0, p = back(clamp(a * 1.25)), bob = o.nobob ? 0 : Math.sin(t * 3 + (o.ph || x * .01)) * 6 * (o.bob || 1);
  const talk = o.talk ? 1 + .025 * Math.sin(t * 22) : 1;
  const w = im.width / im.height * h;
  ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y + bob); ctx.scale(p * (o.flip ? -1 : 1), p * talk);
  ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
  ctx.drawImage(im, -w / 2, -h, w, h); ctx.restore();
}
function glow(x, y, r, a, col = '#fff') {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col); g.addColorStop(.4, col + '88'); g.addColorStop(1, col + '00'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
}
function clashFx(x, y, a, t) {
  if (a <= 0) return; const k = (t * 3) % 1; ctx.save(); ctx.globalAlpha = a * (1 - k); ctx.translate(x, y); ctx.strokeStyle = '#fff6c0'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.shadowColor = '#ffd23a'; ctx.shadowBlur = 20; for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4 + .3; ctx.beginPath(); ctx.moveTo(Math.cos(an) * (20 + k * 30), Math.sin(an) * (20 + k * 30)); ctx.lineTo(Math.cos(an) * (50 + k * 60), Math.sin(an) * (50 + k * 60)); ctx.stroke(); } ctx.restore();
}
function bigCount(t, t0, n, y, a, sub) {   // counter rolling up to n «лет»
  if (a <= 0) return; const k = eout(ap(t, t0, 1.8)); const v = Math.round(lerp(1, n, k));
  bigNum(`${v} лет`, y, 150, a * ap(t, t0 - .1, .3), v === n ? BR.acc : '#fff', k > .95 ? sub : null);
}
function photo(k, a, t, t0, o = {}) {   // full-frame photo background with slow push-in (cover)
  const im = IM[k]; if (!im || a <= 0) return; const z = 1 + (o.zoom || .05) * clamp((t - t0) / 8);
  const s = Math.max(W / im.width, H / im.height) * z, w = im.width * s, h = im.height * s;
  ctx.save(); ctx.globalAlpha = clamp(a); ctx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
  const g = ctx.createLinearGradient(0, 0, 0, H * .3); g.addColorStop(0, 'rgba(0,0,0,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * .3);
  ctx.restore();
}
function arrowsFx(t, a, x0, y0, x1, y1) {
  if (a <= 0) return;
  for (let k = 0; k < 12; k++) { const ph = (t * 1.4 + k / 12) % 1; const xa = x0 + (k % 3) * 30, ya = y0 + (k % 4) * 40, xb = x1 + (k % 4) * 70, yb = y1 + (k % 3) * 60;
    const x = lerp(xa, xb, ph), y = lerp(ya, yb, ph) - Math.sin(ph * Math.PI) * 300; const dx = xb - xa, dy = (yb - ya) - Math.cos(ph * Math.PI) * 300 * Math.PI; const an = Math.atan2(dy, dx);
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(an); ctx.strokeStyle = '#3b2a1a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(12, 0); ctx.stroke();
    ctx.fillStyle = '#e8e8e8'; ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(10, -7); ctx.lineTo(10, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-46, -5, 12, 10); ctx.restore(); }
}
function banners(t, a) {   // English war banners planted on occupied France
  if (a <= 0) return; const pts = [[-1.2, 48.6], [0.3, 49.3], [1.8, 49.9], [3.2, 49.6], [-0.4, 47.6], [-0.9, 45.2], [0.3, 44.4], [2.2, 48.8]];
  pts.forEach(([lo, la], i) => { const [x, y] = P(lo, la); const k = ap(a, i * .08, .25); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.translate(x, y); ctx.scale(back(k), back(k));
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -90); ctx.stroke();
    const wv = Math.sin(t * 4 + i) * 4; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#222'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -90); ctx.lineTo(56, -86 + wv); ctx.lineTo(56, -48 + wv); ctx.lineTo(0, -52); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d42a2a'; ctx.fillRect(22, -88 + wv / 2, 10, 38); ctx.fillRect(4, -74 + wv / 2, 48, 10); ctx.restore(); });
}
function gameUI(t, a, health) {   // strategy-game overlay: resource bar, France "health" bar, bottom menu
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  rr(24, 150, W - 48, 64, 14); ctx.fillStyle = 'rgba(20,16,12,.88)'; ctx.fill(); ctx.strokeStyle = '#b08a4a'; ctx.lineWidth = 3; ctx.stroke();
  const res = [['💰', '750'], ['⚔', '3181'], ['🛡', '751'], ['🐎', '282'], ['👑', '9091']];
  res.forEach(([ic, v], i) => { const x = 60 + i * 190; txt(ic, x, 183, 30, '#fff', 'MX', { blur: 0 }); txt(v, x + 64, 183, 30, '#f2e3c0', 'MX', { blur: 0 }); });
  const [fx, fy] = P(0.5, 49.6); rr(fx - 140, fy - 20, 280, 26, 13); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fill();
  rr(fx - 136, fy - 16, 272 * health, 18, 9); ctx.fillStyle = health > .6 ? '#3fd25a' : health > .3 ? '#f4c430' : '#e23b2e'; ctx.fill(); txt('Франция', fx, fy - 50, 32, '#fff', 'MB', { stroke: 6, sc: 'rgba(0,0,0,.7)' });
  rr(24, H - 470, W - 48, 96, 14); ctx.fillStyle = 'rgba(20,16,12,.88)'; ctx.fill(); ctx.strokeStyle = '#b08a4a'; ctx.stroke();
  ['ДИПЛОМАТИЯ', 'АРМИЯ', 'ЭКОНОМИКА'].forEach((s, i) => txt(s, 190 + i * 320, H - 422, 30, '#e8d6a8', 'MX', { blur: 0 }));
  ctx.restore();
}
function chat(t, a) {   // in-game chat that ends with «GG»
  if (a <= 0) return; const x = 70, y = H * .33, w = 760, h = 470;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - eout(clamp(a))) * 40);
  rr(x, y, w, h, 22); ctx.fillStyle = 'rgba(16,14,12,.97)'; ctx.fill(); ctx.strokeStyle = '#b08a4a'; ctx.lineWidth = 3; ctx.stroke();
  const L = [['Англия:', ' бро, твоя мама играет лучше', ENC], ['Англия:', ' давлю на север', ENC], ['Франция:', ' перемирие?', '#4f7bff'], ['Англия:', ' лол нет', ENC]];
  L.forEach(([n, s, c], i) => { const k = clamp(a * 4 - i * .7); if (k <= 0) return; ctx.globalAlpha = a * k; ctx.font = '40px MB'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = c; ctx.fillText(n, x + 34, y + 62 + i * 72); const nw = ctx.measureText(n).width; ctx.font = '38px MX'; ctx.fillStyle = '#f1f1f1'; ctx.fillText(s, x + 34 + nw, y + 62 + i * 72); });
  ctx.globalAlpha = a; rr(x + 30, y + h - 110, w - 250, 80, 14); ctx.fillStyle = '#2a2622'; ctx.fill(); ctx.strokeStyle = '#6d5a3a'; ctx.stroke();
  txt('GG ☹', x + 70, y + h - 70, 46, '#fff', 'MB', { align: 'left', blur: 0 }); rr(x + w - 200, y + h - 110, 170, 80, 14); ctx.fillStyle = '#7a1c1c'; ctx.fill(); txt('ОТПР.', x + w - 115, y + h - 68, 36, '#f6d38a', 'MB', { blur: 0 });
  ctx.restore();
}
function statCard(t, x, y, a, ks) {   // RPG card: Жанна д'Арк — знатность 0, армия 0, уверенность 100
  if (a <= 0) return; const p = back(clamp(a * 1.3)); ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y); ctx.scale(p, p);
  rr(-260, -70, 520, 120, 18); ctx.fillStyle = '#f3e3bf'; ctx.fill(); ctx.strokeStyle = '#7a5520'; ctx.lineWidth = 6; ctx.stroke();
  txt('Жанна д’Арк', 0, -10, 64, '#3a2410', 'MB', { blur: 0 });
  const st = [['👑', 'знатность', '0', '#e23b2e'], ['⚔', 'армия', '0', '#e23b2e'], ['✊', 'уверенность', '100', '#2fb64a']];
  st.forEach(([ic, l, v, c], i) => { const k = ks[i] || 0; if (k <= 0) return; const xx = -200 + i * 200, s = back(clamp(k * 1.3));
    ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(xx, 140); ctx.scale(s, s); txt(ic, 0, 0, 74, '#fff', 'MX', { blur: 8 });
    rr(-58, 50, 116, 50, 25); ctx.fillStyle = c; ctx.fill(); txt(v, 0, 76, 36, '#fff', 'MB', { blur: 0 }); txt(l, 0, 130, 28, '#fff', 'MX', { stroke: 6, sc: 'rgba(0,0,0,.7)' }); ctx.restore(); });
  ctx.restore();
}
function plusOne(x, y, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; txt('+1', x, y - (1 - a) * 20, 44, '#4dff7a', 'MB', { stroke: 7, sc: 'rgba(0,0,0,.6)', shadow: '#2bd65a', blur: 18 }); ctx.restore(); }
function siegeRing(x, y, a, t) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = ENC; ctx.lineWidth = 10; ctx.setLineDash([24, 16]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.arc(x, y, 110, 0, 7); ctx.stroke(); ctx.restore();
}
function crown(x, y, s, a) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s * back(clamp(a)), s * back(clamp(a))); ctx.beginPath(); ctx.moveTo(-34, 14); ctx.lineTo(-38, -16); ctx.lineTo(-17, 0); ctx.lineTo(0, -24); ctx.lineTo(17, 0); ctx.lineTo(38, -16); ctx.lineTo(34, 14); ctx.closePath();
  ctx.fillStyle = BR.acc; ctx.shadowColor = BR.acc; ctx.shadowBlur = 24; ctx.fill(); ctx.restore();
}
function likeIcon(x, y, a, t) {   // crossed-out «like» thumb
  if (a <= 0) return; const p = back(clamp(a * 1.3)); ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y); ctx.scale(p, p);
  rr(-120, -46, 240, 92, 46); ctx.fillStyle = 'rgba(19,11,84,.9)'; ctx.fill(); ctx.strokeStyle = ENC; ctx.lineWidth = 3; ctx.stroke();
  txt('👍', -50, 2, 56, '#fff', 'MX', { blur: 0 }); txt('лайк', 40, 2, 40, '#fff', 'MB', { blur: 0 });
  ctx.strokeStyle = ENC; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-100, 34); ctx.lineTo(100, -34); ctx.stroke(); ctx.restore();
}
function fire(x, y, a, t) {
  if (a <= 0) return; const r = rng(5); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 70; i++) { const sp = .6 + r() * .8, ph = (t * sp + r()) % 1, dx = (r() - .5) * 260 * (1 - ph * .5), sz = (60 + r() * 70) * (1 - ph);
    const g = ctx.createRadialGradient(x + dx, y - ph * 380, 0, x + dx, y - ph * 380, sz); g.addColorStop(0, `rgba(255,${200 - ph * 120 | 0},60,${.55 * a})`); g.addColorStop(1, 'rgba(255,60,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x + dx - sz, y - ph * 380 - sz, sz * 2, sz * 2); }
  ctx.restore(); embers(t, a * .8, x, y);
}
function embers(t, a, cx, cy) {
  if (a <= 0) return; const r = rng(11); ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < 60; i++) { const sp = 40 + r() * 90, x0 = cx !== undefined ? cx + (r() - .5) * 400 : r() * W, y0 = cy !== undefined ? cy : H + 20;
    const y = y0 - ((t * sp + r() * 900) % 900), x = x0 + Math.sin(t * 1.5 + i) * 30, s = 2 + r() * 5;
    ctx.fillStyle = `rgba(255,${150 + (r() * 80 | 0)},40,${.5 + r() * .5})`; ctx.shadowColor = '#ff8a1a'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); }
  ctx.restore();
}
function flagsDrop(t, a) {   // French lilies flags popping over liberated land
  if (a <= 0) return; [[0.2, 48.4], [2.3, 48.9], [-0.6, 45.6], [1.8, 46.5], [3.6, 47.7], [-1.4, 47.6]].forEach(([lo, la], i) => {
    const [x, y] = P(lo, la); const k = ap(a, i * .1, .3); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.translate(x, y); const s = back(k); ctx.scale(s, s);
    rr(-40, -28, 80, 56, 6); ctx.fillStyle = '#1F3FE0'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke(); txt('⚜', 0, 2, 40, BR.acc, 'MX', { blur: 0 }); ctx.restore(); });
}
// captions inside the Reels/TikTok safe zone: above the bottom caption area, clear of the right-hand buttons
function captions(t) {
  const vt = t - OFF; if (vt >= B.cta - .05) return; const c = CAPS.find(c => vt >= c[0] - .05 && vt < c[1] + .05); if (!c) return;
  const a = Math.min(ap(vt, c[0] - .05, .12), 1), s = c[2], size = Math.min(60, 60 * 800 / tw(s, 60, 'MB'));
  ctx.save(); ctx.globalAlpha = a; txt(s, W / 2 - 20, H * .69, size, '#fff', 'MB', { stroke: 10, sc: 'rgba(0,0,0,.85)', shadow: 'rgba(0,0,0,.6)', blur: 12, dy: 3 }); ctx.restore();
}
function logoCenter(a = .32) {   // JAS logo in the central part of the frame (watermark)
  const im = IM.logo; if (!im) return; const h = 150, w = im.width / im.height * h;
  ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 8; ctx.drawImage(im, W / 2 - w / 2, H * .5 - h / 2, w, h); ctx.restore();
}
function ctaEnt2(t) {
  const t0 = V('cta'), a = ap(t, t0, .4); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a * .7; ctx.fillStyle = '#030814'; ctx.fillRect(0, 0, W, H); ctx.restore();
  const p1 = eout(ap(t, t0, .5));
  ctx.save(); ctx.globalAlpha = p1; ctx.translate(0, (1 - p1) * 40);
  txt('Больше истории', W / 2, H * .27, 78, '#fff', 'MB'); txt('к ЕНТ', W / 2, H * .27 + 110, 120, BR.acc, 'MB', { shadow: 'rgba(254,179,0,.5)', blur: 30, dy: 0 }); ctx.restore();
  const p2 = ap(t, V('link') - .3, .45);
  if (p2 > 0) { ctx.save(); ctx.globalAlpha = p2; txt('по ссылке', W / 2, H * .6, 60, '#fff', 'MX'); ctx.restore();
    const pk = back(ap(t, V('link') + .2, .45));
    if (pk > 0) { ctx.save(); ctx.translate(W / 2, H * .68); ctx.scale(pk, pk); const s = 'в шапке профиля', w = tw(s, 72, 'MB') + 110;
      rr(-w / 2, -70, w, 140, 44); ctx.fillStyle = BR.acc; ctx.shadowColor = 'rgba(254,179,0,.6)'; ctx.shadowBlur = 40; ctx.fill(); txt(s, 0, 5, 72, BR.navy, 'MB', { blur: 0, dy: 0 }); ctx.restore();
      const bob = Math.sin(t * 6) * 12; ctx.save(); ctx.globalAlpha = clamp(pk); ctx.translate(W / 2, H * .15 + bob); ctx.fillStyle = BR.acc; ctx.shadowColor = BR.acc; ctx.shadowBlur = 20;
      ctx.beginPath(); ctx.moveTo(0, -55); ctx.lineTo(46, 0); ctx.lineTo(16, 0); ctx.lineTo(16, 46); ctx.lineTo(-16, 46); ctx.lineTo(-16, 0); ctx.lineTo(-46, 0); ctx.closePath(); ctx.fill(); ctx.restore(); } }
}
function endCard2(t, t0) {
  const a = ap(t, t0, .45); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = BR.navy; ctx.fillRect(0, 0, W, H);
  const im = IM.logo, s = .92 + .08 * eout(ap(t, t0, 1.2));
  if (im) { const h = 400 * s, w = im.width / im.height * h; ctx.drawImage(im, W / 2 - w / 2, H * .42 - h / 2, w, h); }
  txt('Подготовка к ЕНТ —', W / 2, H * .62, 58, '#fff', 'MX', { blur: 0 }); txt('ссылка в шапке профиля', W / 2, H * .62 + 90, 64, BR.acc, 'MB', { blur: 0 });
  ctx.restore();
}
function tail2(t) { captions(t); logoCenter(t < V('cta') ? .32 : 0); ctaEnt2(t); endCard2(t, V('vend') + .4); }
