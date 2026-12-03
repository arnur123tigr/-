// 2026-12-03 batch 3 (Mexico, Borneo, Ring of Fire, Pacific): flat "grey sea / tan land" map like the refs + four new CTAs.
function flatMap(a, sea = '#7b868f', landc = '#c9a47e') {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = sea; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W / 2, H * .45, 100, W / 2, H * .45, H * .8); g.addColorStop(0, 'rgba(255,255,255,.06)'); g.addColorStop(1, 'rgba(0,0,0,.18)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  pathRings(SH.land); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8; ctx.fillStyle = landc; ctx.fill(); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(90,60,30,.35)'; ctx.stroke(); ctx.restore();
}
function solid(rings, col, a, o = {}) {   // flat fill with light rim (ref style), optional glow
  if (a <= 0 || !rings) return; ctx.save(); ctx.globalAlpha = a; pathRings(rings);
  ctx.shadowColor = o.glow || 'rgba(0,0,0,.45)'; ctx.shadowBlur = o.blur ?? 22; ctx.shadowOffsetY = o.glow ? 0 : 6; ctx.fillStyle = col; ctx.fill('evenodd');
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; ctx.lineWidth = o.lw || 3; ctx.strokeStyle = o.rim || 'rgba(255,255,255,.75)'; ctx.stroke(); ctx.restore();
}
function hatch(rings, col, a, t = 0) {   // diagonal stripes inside (disputed / changing land)
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; pathRings(rings); ctx.clip('evenodd'); ctx.strokeStyle = col; ctx.lineWidth = 8; const o = (t * 40) % 36;
  for (let x = -H; x < W + H; x += 36) { ctx.beginPath(); ctx.moveTo(x + o, 0); ctx.lineTo(x + o + H, H); ctx.stroke(); } ctx.restore();
}
function portrait(x, y, r, a, o = {}) {   // round medallion with simple bust (no real likeness)
  if (a <= 0) return; const p = back(clamp(a * 1.4)); ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y); ctx.scale(p, p);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fillStyle = o.bg || '#e9e2d0'; ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 20; ctx.fill(); ctx.shadowBlur = 0; ctx.save(); ctx.clip();
  ctx.fillStyle = o.coat || '#1d1d24'; ctx.beginPath(); ctx.ellipse(0, r * .95, r * .78, r * .55, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-r * .16, r * .42); ctx.lineTo(r * .16, r * .42); ctx.lineTo(0, r * .7); ctx.fill();
  ctx.fillStyle = o.skin || '#e7c3a0'; ctx.beginPath(); ctx.ellipse(0, -r * .05, r * .3, r * .38, 0, 0, 7); ctx.fill();
  ctx.fillStyle = o.hair || '#cfcfcf'; ctx.beginPath(); ctx.ellipse(0, -r * .33, r * .33, r * .16, 0, 0, 7); ctx.fill(); ctx.fillRect(-r * .33, -r * .33, r * .1, r * .32); ctx.fillRect(r * .23, -r * .33, r * .1, r * .32);
  ctx.restore(); ctx.lineWidth = 6; ctx.strokeStyle = o.ring || '#fff'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
  if (o.name) { ctx.restore(); pill(o.name, x, y + r + 40, o.ns || 34, a, { line: o.ring || '#fff' }); return; } ctx.restore();
}
function coins(x, y, n, a, t, s = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < n; i++) { const k = back(ap(a * 2, i * .15, .4)); if (k <= 0) continue; const yy = -i * 16 * k; ctx.beginPath(); ctx.ellipse(0, yy, 46, 16, 0, 0, 7); ctx.fillStyle = '#F5C542'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#9a7410'; ctx.stroke(); }
  ctx.restore();
}
function volcano(x, y, s, a, t, er = 0, seed = 1) {   // cone + lava glow + ash plume when er>0
  if (a <= 0) return; const p = back(clamp(a * 1.5)); ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y); ctx.scale(s * p, s * p);
  if (er > 0) { const r = rng(seed); for (let i = 0; i < 9; i++) { const ph = (t * .6 + r()) % 1, yy = -60 - ph * 260 * er, rr0 = 26 + ph * 70 * er; ctx.globalAlpha = clamp(a * 2) * (1 - ph) * .8; ctx.fillStyle = i % 3 ? '#4a4a4f' : '#6b6b70'; ctx.beginPath(); ctx.arc((r() - .5) * 40 + Math.sin(t * 2 + i) * 10, yy, rr0, 0, 7); ctx.fill(); } ctx.globalAlpha = clamp(a * 2); }
  ctx.beginPath(); ctx.moveTo(-80, 0); ctx.lineTo(-18, -62); ctx.lineTo(18, -62); ctx.lineTo(80, 0); ctx.closePath(); const g = ctx.createLinearGradient(0, -62, 0, 0); g.addColorStop(0, '#6d4a35'); g.addColorStop(1, '#3d2a20'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#1a1a1a'; ctx.stroke();
  if (er > 0) { ctx.fillStyle = '#ff6a1a'; ctx.shadowColor = '#ff5a00'; ctx.shadowBlur = 30 * er; ctx.beginPath(); ctx.moveTo(-18, -62); ctx.lineTo(18, -62); ctx.lineTo(10, -40); ctx.lineTo(4, -20); ctx.lineTo(-2, -44); ctx.lineTo(-12, -30); ctx.closePath(); ctx.fill();
    const r = rng(seed + 9); for (let i = 0; i < 6; i++) { const ph = (t * 1.3 + r()) % 1, ang = -Math.PI / 2 + (r() - .5) * 1.4; ctx.beginPath(); ctx.arc(Math.cos(ang) * ph * 120, -62 + Math.sin(ang) * ph * 140 + ph * ph * 90, 6 * (1 - ph) + 2, 0, 7); ctx.fill(); } }
  ctx.restore();
}
function heartPath(s) { ctx.beginPath(); ctx.moveTo(0, s * .35); ctx.bezierCurveTo(-s * 1.1, -s * .35, -s * .55, -s * 1.05, 0, -s * .5); ctx.bezierCurveTo(s * .55, -s * 1.05, s * 1.1, -s * .35, 0, s * .35); ctx.closePath(); }
function linkStage(t, tl, l1, l2) {   // shared second half: two lines + yellow pill + bobbing arrow
  const p2 = ap(t, tl + .2, .45); if (p2 <= 0) return; ctx.save(); ctx.globalAlpha = p2; ctx.translate(0, (1 - eout(p2)) * 40);
  txt(l1, W / 2, H * .34, Math.min(88, 88 * 900 / tw(l1, 88, 'MB')), '#fff', 'MB'); txt(l2, W / 2, H * .34 + 108, Math.min(84, 84 * 900 / tw(l2, 84, 'MB')), BR.acc, 'MB', { shadow: 'rgba(254,179,0,.5)', blur: 30, dy: 0 }); ctx.restore();
  linkPill(t, tl + .5, H * .58, 'в шапке профиля', H * .18);
}
// MEXICO: a big like-heart pops, bursts into small hearts, counter ticks up
function ctaLike(t) {
  const t0 = V('cta'); if (!dim(t, t0, .72)) return; const tl = V('link') - 1.1, out = fadeOut(t, tl);
  if (out > 0) { const p = back(ap(t, t0 + .1, .5)), pulse = 1 + .08 * Math.max(0, Math.sin((t - t0) * 7)) * (t - t0 < 1.4 ? 1 : 0), fill = ap(t, t0 + .45, .25);
    ctx.save(); ctx.globalAlpha = out; ctx.translate(W / 2, H * .3); ctx.scale(p * pulse, p * pulse); heartPath(150);
    ctx.lineWidth = 16; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.globalAlpha = out * fill; ctx.fillStyle = '#FF3B5C'; ctx.shadowColor = '#FF3B5C'; ctx.shadowBlur = 50; ctx.fill(); ctx.restore();
    const r = rng(5); for (let i = 0; i < 14; i++) { const ang = r() * 7, d = 160 + r() * 220, k = ap(t, t0 + .5, 1.1); if (k <= 0 || k >= 1) continue; ctx.save(); ctx.globalAlpha = out * (1 - k); ctx.translate(W / 2 + Math.cos(ang) * d * eout(k), H * .3 + Math.sin(ang) * d * eout(k) - 60 * k); heartPath(20 + r() * 22); ctx.fillStyle = i % 2 ? '#FF3B5C' : BR.acc; ctx.fill(); ctx.restore(); }
    const p1 = eout(ap(t, t0 + .3, .5)); ctx.save(); ctx.globalAlpha = p1 * out; ctx.translate(0, (1 - p1) * 40);
    txt('Поставь лайк', W / 2, H * .47, 112, '#fff', 'MB', { shadow: 'rgba(255,59,92,.6)', blur: 30, dy: 0 }); txt('если не знал этого', W / 2, H * .55, 62, '#FFB3C0', 'MX'); ctx.restore(); }
  linkStage(t, tl, 'Подготовка к ЕНТ', 'по всемирной истории');
}
// BORNEO: camera viewfinder over the final map, shutter flash, the shot shrinks into a tilted photo
function ctaShot(t) {
  const t0 = V('cta'), tl = V('link') - 1.1; if (t < t0) return; const out = fadeOut(t, tl), tf = t0 + 1.0;
  if (out > 0) { const a = ap(t, t0, .3) * out, m = 70 - 14 * Math.sin(Math.min(1, (t - t0)) * Math.PI); ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    const L = 110, x0 = m, y0 = H * .2, x1 = W - m, y1 = H * .64; for (const [x, y, dx, dy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) { ctx.beginPath(); ctx.moveTo(x + dx * L, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy * L); ctx.stroke(); }
    if (t < tf) { ctx.fillStyle = '#ff3b3b'; ctx.globalAlpha = a * (Math.sin(t * 10) > 0 ? 1 : .3); ctx.beginPath(); ctx.arc(x0 + 60, y0 + 60, 16, 0, 7); ctx.fill(); txt('REC', x0 + 130, y0 + 62, 38, '#fff', 'MB'); } ctx.restore();
    const fl = t > tf ? 1 - ap(t, tf, .35) : 0; if (fl > 0) { ctx.save(); ctx.globalAlpha = fl * out; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    if (t > tf + .2) { const k = eout(ap(t, tf + .2, .6)); ctx.save(); ctx.globalAlpha = out * k; ctx.fillStyle = 'rgba(3,8,20,.55)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      ctx.save(); ctx.globalAlpha = out; ctx.translate(W / 2, H * .3); ctx.rotate(-.06 * k); const s = lerp(1, .62, k); ctx.scale(s, s); ctx.lineWidth = 26; ctx.strokeStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 40; ctx.strokeRect(-W / 2 + m, -(y1 - y0) / 2 - 30, W - 2 * m, y1 - y0); ctx.restore();
      const p1 = eout(ap(t, tf + .5, .5)); ctx.save(); ctx.globalAlpha = p1 * out; ctx.translate(0, (1 - p1) * 40);
      txt('Сделай скриншот', W / 2, H * .5, 98, '#fff', 'MB', { shadow: 'rgba(254,179,0,.5)', blur: 30, dy: 0 }); txt('такое бывает на ЕНТ', W / 2, H * .5 + 90, 58, BR.acc, 'MB'); txt('по географии', W / 2, H * .5 + 160, 58, '#fff', 'MX'); ctx.restore(); } }
  if (t > tl) { dim(t, tl, .8); linkStage(t, tl, 'Больше разборов', 'к ЕНТ'); }
}
// RING OF FIRE: glowing question mark with orbiting what-if icons
function ctaWhatIf(t) {
  const t0 = V('cta'); if (!dim(t, t0, .78)) return; const tl = V('link') - 1.1, out = fadeOut(t, tl);
  if (out > 0) { const p = back(ap(t, t0, .55)); ctx.save(); ctx.globalAlpha = out; ctx.translate(W / 2, H * .3); ctx.scale(p, p);
    ctx.save(); ctx.globalAlpha = out * .25; ctx.strokeStyle = BR.acc; ctx.lineWidth = 3; ctx.setLineDash([10, 14]); ctx.beginPath(); ctx.ellipse(0, 0, 300, 110, 0, 0, 7); ctx.stroke(); ctx.restore();
    const ic = [['🌋'], ['🌊'], ['❄️'], ['🛰️']]; const items = ic.map((_, i) => { const ang = (t - t0) * 1.2 + i * Math.PI / 2; return [Math.cos(ang) * 300, Math.sin(ang) * 110, Math.sin(ang), i]; });
    const draw = ([x, y, z, i]) => { ctx.save(); ctx.translate(x, y); const s = .8 + .25 * z; ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 54, 0, 7); ctx.fillStyle = 'rgba(15,20,55,.95)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = BR.acc; ctx.stroke();
      if (i === 0) volcano(0, 30, .5, 1, t, 1, 3); else if (i === 1) { ctx.strokeStyle = '#5DA9FF'; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (let k = 0; k < 2; k++) { ctx.beginPath(); for (let xx = -32; xx <= 32; xx += 4) { const yy = -8 + k * 22 + Math.sin(xx / 9 + t * 4) * 7; xx === -32 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke(); } }
      else if (i === 2) { ctx.strokeStyle = '#bfe6ff'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let k = 0; k < 3; k++) { ctx.save(); ctx.rotate(k * Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, -32); ctx.lineTo(0, 32); ctx.moveTo(-10, -22); ctx.lineTo(0, -12); ctx.lineTo(10, -22); ctx.moveTo(-10, 22); ctx.lineTo(0, 12); ctx.lineTo(10, 22); ctx.stroke(); ctx.restore(); } }
      else { ctx.fillStyle = '#ddd'; ctx.fillRect(-12, -12, 24, 24); ctx.fillStyle = '#3b7bd6'; ctx.fillRect(-40, -8, 24, 16); ctx.fillRect(16, -8, 24, 16); ctx.strokeStyle = '#ff5a5a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-34, 30); ctx.lineTo(34, -30); ctx.stroke(); }
      ctx.restore(); };
    items.filter(o => o[2] < 0).forEach(draw);
    txt('?', 0, 20, 300, BR.acc, 'MB', { shadow: 'rgba(254,179,0,.8)', blur: 60 + 20 * Math.sin(t * 4), dy: 0, stroke: 14, sc: 'rgba(0,0,0,.4)' });
    items.filter(o => o[2] >= 0).forEach(draw); ctx.restore();
    const p1 = eout(ap(t, t0 + .3, .5)); ctx.save(); ctx.globalAlpha = p1 * out; ctx.translate(0, (1 - p1) * 40);
    txt('Хочешь больше', W / 2, H * .49, 92, '#fff', 'MB'); txt('сценариев «а что если»?', W / 2, H * .49 + 90, 60, BR.acc, 'MB'); ctx.restore(); }
  linkStage(t, tl, 'Подготовка к ЕНТ', 'и новые факты');
}
// PACIFIC: a yellow sticky note «Шпаргалка» slides in, lines get written and ticked
function ctaNote(t) {
  const t0 = V('cta'); if (!dim(t, t0, .7)) return; const tl = V('link') - 1.1, out = fadeOut(t, tl);
  if (out > 0) { const k = eout(ap(t, t0, .6)); ctx.save(); ctx.globalAlpha = out; ctx.translate(W / 2 + (1 - k) * W, H * .36); ctx.rotate(-.05 + (1 - k) * .3);
    const w = 820, h = 760; ctx.fillStyle = '#FFE066'; ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.save(); ctx.rotate(.08); ctx.fillRect(-110, -h / 2 - 30, 220, 60); ctx.restore();
    ctx.strokeStyle = 'rgba(80,110,200,.35)'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-w / 2 + 30, -h / 2 + 200 + i * 100); ctx.lineTo(w / 2 - 30, -h / 2 + 200 + i * 100); ctx.stroke(); }
    txt('ШПАРГАЛКА', 0, -h / 2 + 100, 84, '#1b2a6b', 'MB', { blur: 0, dy: 0 });
    const L = [['Тихий океан ≈ ½', 'Мирового океана'], ['⅓ поверхности', 'Земли'], ['Марианская впадина', '≈ 11 км']];
    L.forEach(([a1, a2], i) => { const p = ap(t, t0 + .6 + i * .5, .45); if (p <= 0) return; const y = -h / 2 + 250 + i * 190; ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, y - 80, w * p, 190); ctx.clip();
      txt(a1, 40, y - 10, 54, '#1b2a6b', 'MB', { blur: 0, dy: 0 }); txt(a2, 40, y + 60, 46, '#3a4a8a', 'MX', { blur: 0, dy: 0 }); ctx.restore();
      const c = ap(t, t0 + .9 + i * .5, .3); if (c > 0) { ctx.save(); ctx.strokeStyle = '#E0242B'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-w / 2 + 50, y + 10); ctx.lineTo(-w / 2 + 50 + 25 * Math.min(1, c * 2), y + 10 + 25 * Math.min(1, c * 2)); if (c > .5) ctx.lineTo(-w / 2 + 75 + 50 * (c - .5) * 2, y + 35 - 70 * (c - .5) * 2); ctx.stroke(); ctx.restore(); } });
    ctx.restore(); }
  linkStage(t, tl, 'Подготовка к ЕНТ', 'по географии');
}
// extra flags
FL.us = (w, h) => { F(w, h, '#fff'); ctx.fillStyle = '#B22234'; for (let i = 0; i < 7; i++) ctx.fillRect(-w / 2, -h / 2 + i * 2 * h / 13, w, h / 13); ctx.fillStyle = '#3C3B6E'; ctx.fillRect(-w / 2, -h / 2, w * .4, h * 7 / 13); ctx.fillStyle = '#fff'; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { ctx.beginPath(); ctx.arc(-w / 2 + w * .05 + c * w * .075, -h / 2 + h * .07 + r * h * .12, Math.max(1.5, h * .025), 0, 7); ctx.fill(); } };
FL.mx = (w, h) => { F(w, h, '#fff'); ctx.fillStyle = '#006847'; ctx.fillRect(-w / 2, -h / 2, w / 3, h); ctx.fillStyle = '#CE1126'; ctx.fillRect(w / 6, -h / 2, w / 3, h); ctx.fillStyle = '#8a5a2b'; ctx.beginPath(); ctx.ellipse(0, 0, w * .06, h * .13, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#2e7d32'; ctx.lineWidth = Math.max(1, h * .03); ctx.beginPath(); ctx.arc(0, h * .02, w * .08, .3, Math.PI - .3); ctx.stroke(); };
FL.tx = (w, h) => { F(w, h, '#fff'); ctx.fillStyle = '#BF0A30'; ctx.fillRect(-w / 6, 0, w * 2 / 3, h / 2); ctx.fillStyle = '#002868'; ctx.fillRect(-w / 2, -h / 2, w / 3, h); ctx.fillStyle = '#fff'; starP(-w / 3, 0, h * .2); ctx.fill(); };
FL.my = (w, h) => { F(w, h, '#fff'); ctx.fillStyle = '#CC0001'; for (let i = 0; i < 7; i++) ctx.fillRect(-w / 2, -h / 2 + i * 2 * h / 14, w, h / 14); ctx.fillStyle = '#010066'; ctx.fillRect(-w / 2, -h / 2, w / 2, h * 8 / 14); ctx.fillStyle = '#FC0'; ctx.beginPath(); ctx.arc(-w * .32, -h * .21, h * .2, 0, 7); ctx.fill(); ctx.fillStyle = '#010066'; ctx.beginPath(); ctx.arc(-w * .28, -h * .21, h * .17, 0, 7); ctx.fill(); ctx.fillStyle = '#FC0'; starP(-w * .14, -h * .21, h * .1); ctx.fill(); };
FL.bn = (w, h) => { F(w, h, '#F7E017'); ctx.save(); ctx.beginPath(); ctx.moveTo(-w / 2, -h * .22); ctx.lineTo(w / 2, h * .22); ctx.lineTo(w / 2, h * .42); ctx.lineTo(-w / 2, 0); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(w / 2, h * .42); ctx.lineTo(w / 2, h * .6); ctx.lineTo(-w / 2, h * .18); ctx.closePath(); ctx.fillStyle = '#000'; ctx.fill(); ctx.restore(); ctx.fillStyle = '#CF1126'; ctx.beginPath(); ctx.arc(0, 0, h * .2, 0, Math.PI); ctx.fill(); ctx.fillRect(-h * .03, -h * .28, h * .06, h * .28); };
FL.id = (w, h) => { F(w, h, '#fff'); ctx.fillStyle = '#CE1126'; ctx.fillRect(-w / 2, -h / 2, w, h / 2); };
