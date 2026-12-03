// 2026-12-03 batch: safe-zone captions, centre JAS logo, a different CTA + end card per reel. Needs V('cta'), V('link'), V('vend').
function captions(t) {
  const vt = t - OFF; if (vt >= B.cta - .05) return; const c = CAPS.find(c => vt >= c[0] - .05 && vt < c[1] + .05); if (!c) return;
  const a = Math.min(ap(vt, c[0] - .05, .12), 1), s = c[2], size = Math.min(60, 60 * 800 / tw(s, 60, 'MB'));
  ctx.save(); ctx.globalAlpha = a; txt(s, W / 2 - 20, H * .69, size, '#fff', 'MB', { stroke: 10, sc: 'rgba(0,0,0,.85)', shadow: 'rgba(0,0,0,.6)', blur: 12, dy: 3 }); ctx.restore();
}
function logoCenter(a = .32) {
  const im = IM.logo; if (!im || a <= 0) return; const h = 150, w = im.width / im.height * h;
  ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 8; ctx.drawImage(im, W / 2 - w / 2, H * .5 - h / 2, w, h); ctx.restore();
}
function dim(t, t0, k = .7) { const a = ap(t, t0, .4); if (a <= 0) return 0; ctx.save(); ctx.globalAlpha = a * k; ctx.fillStyle = '#030814'; ctx.fillRect(0, 0, W, H); ctx.restore(); return a; }
function linkPill(t, t1, y, s = 'в шапке профиля', arrowY = H * .15) {
  const pk = back(ap(t, t1, .45)); if (pk <= 0) return;
  ctx.save(); ctx.translate(W / 2, y); ctx.scale(pk, pk); const w = tw(s, 72, 'MB') + 110;
  rr(-w / 2, -70, w, 140, 44); ctx.fillStyle = BR.acc; ctx.shadowColor = 'rgba(254,179,0,.6)'; ctx.shadowBlur = 40; ctx.fill(); txt(s, 0, 5, 72, BR.navy, 'MB', { blur: 0, dy: 0 }); ctx.restore();
  const bob = Math.sin(t * 6) * 12; ctx.save(); ctx.globalAlpha = clamp(pk); ctx.translate(W / 2, arrowY + bob); ctx.fillStyle = BR.acc; ctx.shadowColor = BR.acc; ctx.shadowBlur = 20;
  ctx.beginPath(); ctx.moveTo(0, -55); ctx.lineTo(46, 0); ctx.lineTo(16, 0); ctx.lineTo(16, 46); ctx.lineTo(-16, 46); ctx.lineTo(-16, 0); ctx.lineTo(-46, 0); ctx.closePath(); ctx.fill(); ctx.restore();
}
function fadeOut(t, t1) { return 1 - ap(t, t1, .3); }
// INDIA: «Сохрани» bookmark that drops in and fills, then the link
function ctaSave(t) {
  const t0 = V('cta'); if (!dim(t, t0)) return; const tl = V('link') - .4, out = fadeOut(t, tl);
  const p = back(ap(t, t0, .55)), fill = ease(ap(t, t0 + .5, .6));
  if (out > 0) { ctx.save(); ctx.globalAlpha = out; ctx.translate(W / 2, H * .3); ctx.scale(p, p); ctx.rotate(Math.sin(t * 3) * .04);
    const bw = 190, bh = 250; ctx.beginPath(); ctx.moveTo(-bw / 2, -bh / 2); ctx.lineTo(bw / 2, -bh / 2); ctx.lineTo(bw / 2, bh / 2); ctx.lineTo(0, bh / 2 - 70); ctx.lineTo(-bw / 2, bh / 2); ctx.closePath();
    ctx.lineWidth = 14; ctx.strokeStyle = '#fff'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.save(); ctx.clip(); ctx.fillStyle = BR.acc; ctx.fillRect(-bw, bh / 2 - bh * fill - 10, bw * 2, bh * 2); ctx.restore(); ctx.restore();
    const p1 = eout(ap(t, t0 + .2, .5)); ctx.save(); ctx.globalAlpha = p1 * out; ctx.translate(0, (1 - p1) * 40);
    txt('Сохрани', W / 2, H * .47, 120, '#fff', 'MB', { shadow: 'rgba(254,179,0,.5)', blur: 30, dy: 0 });
    txt('чтобы не забыть к ЕНТ', W / 2, H * .55, 58, BR.acc, 'MB'); txt('по географии', W / 2, H * .55 + 76, 58, '#fff', 'MX'); ctx.restore(); }
  const p2 = ap(t, tl + .2, .45); if (p2 > 0) { ctx.save(); ctx.globalAlpha = p2; txt('Больше разборов', W / 2, H * .36, 84, '#fff', 'MB'); txt('по ссылке', W / 2, H * .36 + 100, 64, BR.acc, 'MX'); ctx.restore(); linkPill(t, tl + .5, H * .55, 'в шапке профиля', H * .2); }
}
// PORTUGAL: exam ticket «ЕНТ · Всемирная история» with ticking lines, then «Готовься с нами»
function ctaExam(t) {
  const t0 = V('cta'); if (!dim(t, t0)) return; const tl = V('link') - 1.6, out = fadeOut(t, tl);
  const p = back(ap(t, t0, .55));
  if (out > 0) { ctx.save(); ctx.globalAlpha = out; ctx.translate(W / 2, H * .37); ctx.scale(p * 1.3, p * 1.3); ctx.rotate(-.05);
    rr(-330, -300, 660, 600, 30); ctx.fillStyle = '#fbf7ee'; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 40; ctx.fill(); ctx.shadowBlur = 0;
    rr(-330, -300, 660, 130, 30); ctx.fillStyle = BR.navy; ctx.fill(); ctx.fillRect(-330, -200, 660, 30);
    txt('ЕНТ', -170, -232, 76, BR.acc, 'MB', { blur: 0, dy: 0 }); txt('БИЛЕТ №7', 140, -232, 46, '#fff', 'MX', { blur: 0, dy: 0 });
    txt('Всемирная история', 0, -110, 50, BR.navy, 'MB', { blur: 0, dy: 0 });
    const Q = ['Почему Португалия', 'не вошла в Испанию?', 'Договор 1297 года', 'Союз с Англией 1373'];
    Q.forEach((q, i) => { const k = ap(t, t0 + .5 + i * .45, .3); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k;
      txt(q, 30, -10 + i * 78, 40, '#333', 'MS', { blur: 0, dy: 0 });
      ctx.translate(-270, -12 + i * 78); ctx.strokeStyle = '#1aa34a'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(-4, 14 * k); ctx.lineTo(18 * k, -16 * k); ctx.stroke(); ctx.restore(); });
    ctx.restore(); }
  const p2 = ap(t, tl + .2, .45); if (p2 > 0) { ctx.save(); ctx.globalAlpha = p2; ctx.translate(0, (1 - eout(p2)) * 40); txt('Готовься', W / 2, H * .34, 104, '#fff', 'MB'); txt('с нами', W / 2, H * .34 + 116, 104, BR.acc, 'MB', { shadow: 'rgba(254,179,0,.5)', blur: 30, dy: 0 }); ctx.restore(); linkPill(t, V('link') - .1, H * .58, 'ссылка в шапке', H * .18); }
}
// GUIANA: paper plane «Отправь другу» flying across with a dashed trail, then the link
function ctaShare(t) {
  const t0 = V('cta'); if (!dim(t, t0)) return; const tl = V('link') - 1.2, out = fadeOut(t, tl);
  if (out > 0) { const k = ease(ap(t, t0, 1.6)); const path = u => [W * (.08 + .84 * u), H * (.36 - .12 * Math.sin(u * Math.PI)) + 60 * Math.sin(u * 9)];
    ctx.save(); ctx.globalAlpha = out; ctx.setLineDash([18, 16]); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const u = k * i / 40, [x, y] = path(u); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
    const [px, py] = path(k), [qx, qy] = path(Math.max(0, k - .01)); ctx.translate(px, py); ctx.rotate(Math.atan2(py - qy, px - qx + 1e-6)); ctx.scale(1.3, 1.3);
    ctx.fillStyle = '#fff'; ctx.strokeStyle = BR.navy; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(70, 0); ctx.lineTo(-60, -42); ctx.lineTo(-30, 0); ctx.lineTo(-60, 42); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#cfd8ee'; ctx.beginPath(); ctx.moveTo(70, 0); ctx.lineTo(-30, 0); ctx.lineTo(-44, 26); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    const p1 = eout(ap(t, t0 + .3, .5)); ctx.save(); ctx.globalAlpha = p1 * out; ctx.translate(0, (1 - p1) * 40);
    txt('Отправь другу,', W / 2, H * .5, 92, '#fff', 'MB'); txt('который думает, что знает', W / 2, H * .5 + 90, 50, '#fff', 'MX');
    txt('все границы Франции', W / 2, H * .5 + 158, 60, BR.acc, 'MB', { shadow: 'rgba(254,179,0,.5)', blur: 24, dy: 0 }); ctx.restore(); }
  const p2 = ap(t, tl + .2, .45); if (p2 > 0) { ctx.save(); ctx.globalAlpha = p2; ctx.translate(0, (1 - eout(p2)) * 40); txt('Подготовка', W / 2, H * .34, 96, '#fff', 'MB'); txt('к ЕНТ', W / 2, H * .34 + 116, 120, BR.acc, 'MB', { shadow: 'rgba(254,179,0,.5)', blur: 30, dy: 0 }); ctx.restore(); linkPill(t, V('link') + .1, H * .6, 'по ссылке в шапке', H * .18); }
}
function endCard3(t, t0, l1, l2, bg = BR.navy) {
  const a = ap(t, t0, .45); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const im = IM.logo, s = .92 + .08 * eout(ap(t, t0, 1.2));
  if (im) { const h = 400 * s, w = im.width / im.height * h; ctx.drawImage(im, W / 2 - w / 2, H * .42 - h / 2, w, h); }
  txt(l1, W / 2, H * .62, 58, '#fff', 'MX', { blur: 0 }); txt(l2, W / 2, H * .62 + 90, 64, BR.acc, 'MB', { blur: 0 });
  ctx.restore();
}
// keep map pills inside the safe area: away from side edges and off the caption line
{ const _p0 = pill; pill = function (s, x, y, ...r) { const m = Math.min(W / 2, tw(s, r[0] || 40, 'MB') / 2 + 50); x = Math.max(m, Math.min(W - m, x)); if (Math.abs(y - H * .69) < 70) y = H * .69 - 90; return _p0(s, x, y, ...r); }; }
