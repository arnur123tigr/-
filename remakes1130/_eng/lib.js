// Extra drawing helpers for the 30.11 remakes: speech bubbles, chibi pawn characters, ships, flags, eyes on regions.
// Needs engine.js + helpers.js. Every function is pure in t (deterministic).
const FL = {   // simple flag painters (w x h box centred at 0,0)
  dk: (w, h) => { F(w, h, '#C8102E'); ctx.fillStyle = '#fff'; ctx.fillRect(-w / 2 + w * .3, -h / 2, w * .12, h); ctx.fillRect(-w / 2, -h * .06, w, h * .12); },
  no: (w, h) => { F(w, h, '#BA0C2F'); ctx.fillStyle = '#fff'; ctx.fillRect(-w / 2 + w * .27, -h / 2, w * .18, h); ctx.fillRect(-w / 2, -h * .11, w, h * .22); ctx.fillStyle = '#00205B'; ctx.fillRect(-w / 2 + w * .31, -h / 2, w * .1, h); ctx.fillRect(-w / 2, -h * .055, w, h * .11); },
  se: (w, h) => { F(w, h, '#006AA7'); ctx.fillStyle = '#FECC00'; ctx.fillRect(-w / 2 + w * .3, -h / 2, w * .13, h); ctx.fillRect(-w / 2, -h * .08, w, h * .16); },
  is: (w, h) => { F(w, h, '#02529C'); ctx.fillStyle = '#fff'; ctx.fillRect(-w / 2 + w * .27, -h / 2, w * .18, h); ctx.fillRect(-w / 2, -h * .11, w, h * .22); ctx.fillStyle = '#DC1E35'; ctx.fillRect(-w / 2 + w * .31, -h / 2, w * .1, h); ctx.fillRect(-w / 2, -h * .055, w, h * .11); },
  fr: (w, h) => { F(w, h, '#fff'); ctx.fillStyle = '#002395'; ctx.fillRect(-w / 2, -h / 2, w / 3, h); ctx.fillStyle = '#ED2939'; ctx.fillRect(w / 6, -h / 2, w / 3, h); },
  es: (w, h) => { F(w, h, '#AA151B'); ctx.fillStyle = '#F1BF00'; ctx.fillRect(-w / 2, -h / 4, w, h / 2); },
  pt: (w, h) => { F(w, h, '#FF0000'); ctx.fillStyle = '#006600'; ctx.fillRect(-w / 2, -h / 2, w * .4, h); ctx.beginPath(); ctx.arc(-w * .1, 0, h * .22, 0, 7); ctx.fillStyle = '#FFE900'; ctx.fill(); },
  nl: (w, h) => { F(w, h, '#fff'); ctx.fillStyle = '#AE1C28'; ctx.fillRect(-w / 2, -h / 2, w, h / 3); ctx.fillStyle = '#21468B'; ctx.fillRect(-w / 2, h / 6, w, h / 3); },
  en: (w, h) => { F(w, h, '#fff'); ctx.fillStyle = '#CE1124'; ctx.fillRect(-w * .07, -h / 2, w * .14, h); ctx.fillRect(-w / 2, -h * .1, w, h * .2); },
  uk: (w, h) => { F(w, h, '#012169'); ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.clip(); ctx.strokeStyle = '#fff'; ctx.lineWidth = h * .2; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, h / 2); ctx.moveTo(w / 2, -h / 2); ctx.lineTo(-w / 2, h / 2); ctx.stroke();
    ctx.strokeStyle = '#C8102E'; ctx.lineWidth = h * .07; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(-w * .1, -h / 2, w * .2, h); ctx.fillRect(-w / 2, -h * .17, w, h * .34); ctx.fillStyle = '#C8102E'; ctx.fillRect(-w * .06, -h / 2, w * .12, h); ctx.fillRect(-w / 2, -h * .1, w, h * .2); ctx.restore(); },
  tr: (w, h) => { F(w, h, '#E30A17'); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-w * .1, 0, h * .25, 0, 7); ctx.fill(); ctx.fillStyle = '#E30A17'; ctx.beginPath(); ctx.arc(-w * .05, 0, h * .2, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; starP(w * .12, 0, h * .1); },
  gr: (w, h) => { F(w, h, '#0D5EAF'); ctx.fillStyle = '#fff'; for (let i = 1; i < 9; i += 2) ctx.fillRect(-w / 2, -h / 2 + i * h / 9, w, h / 9); ctx.fillStyle = '#0D5EAF'; ctx.fillRect(-w / 2, -h / 2, w * .37, h * 5 / 9); ctx.fillStyle = '#fff'; ctx.fillRect(-w / 2 + w * .15, -h / 2, w * .07, h * 5 / 9); ctx.fillRect(-w / 2, -h / 2 + h * .22, w * .37, h * .11); },
  cy: (w, h) => { F(w, h, '#fff'); ctx.fillStyle = '#D57800'; ctx.beginPath(); ctx.ellipse(0, -h * .05, w * .25, h * .15, -.15, 0, 7); ctx.fill(); ctx.strokeStyle = '#4E5B31'; ctx.lineWidth = h * .05; ctx.beginPath(); ctx.arc(0, h * .1, w * .14, .3, Math.PI - .3); ctx.stroke(); },
  un: (w, h) => { F(w, h, '#4B92DB'); ctx.strokeStyle = '#fff'; ctx.lineWidth = h * .04; ctx.beginPath(); ctx.arc(0, 0, h * .25, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-h * .25, 0); ctx.lineTo(h * .25, 0); ctx.moveTo(0, -h * .25); ctx.lineTo(0, h * .25); ctx.stroke(); },
  eu: (w, h) => { F(w, h, '#003399'); ctx.fillStyle = '#FFCC00'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; starP(Math.cos(a) * h * .3, Math.sin(a) * h * .3, h * .055); } },
  fl: (w, h) => { F(w, h, '#1d3fa8'); ctx.fillStyle = '#F5D76E'; for (const [x, y] of [[-.25, -.2], [.25, -.2], [0, .2]]) { ctx.font = `${h * .38}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('⚜', x * w, y * h); } },
};
function F(w, h, c) { ctx.fillStyle = c; ctx.fillRect(-w / 2, -h / 2, w, h); }
function starP(x, y, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const rr_ = i % 2 ? r * .45 : r, an = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(x + Math.cos(an) * rr_, y + Math.sin(an) * rr_); } ctx.closePath(); ctx.fill(); }
function flag(k, x, y, w, a = 1, wave = 0, t = 0) {   // waving flag with white rim and shadow
  if (a <= 0 || !FL[k]) return; const h = w * .66; const s = back(clamp(a * 1.3));
  ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y); ctx.scale(s, s);
  if (wave) ctx.transform(1, Math.sin(t * 3) * .05, 0, 1, 0, 0);
  ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 14; ctx.fillStyle = '#fff'; rr(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8, 6); ctx.fill(); ctx.shadowBlur = 0;
  ctx.save(); rr(-w / 2, -h / 2, w, h, 4); ctx.clip(); FL[k](w, h); ctx.restore(); ctx.restore();
}
function flagPole(k, x, y, w, a, t) {   // flag on a pole planted at (x,y)
  if (a <= 0) return; const p = back(clamp(a * 1.3)); ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y); ctx.scale(p, p);
  ctx.strokeStyle = '#3b2a1a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -w * 1.25); ctx.stroke(); ctx.restore();
  flag(k, x + w * .5 * p, y - w * 1.0 * p, w * p, clamp(a * 2), 1, t);
}

// ---------- speech bubble ----------
function bubble(s, x, y, a, o = {}) {   // tail points to (x,y); bubble above-right by default
  if (a <= 0) return; const size = o.size || 46, lines = s.split('\n');
  const w = Math.max(...lines.map(l => tw(l, size, 'MX'))) + size * 1.2, h = lines.length * size * 1.2 + size * .9;
  const dx = o.dx ?? 40, dy = o.dy ?? -110; let bx = x + dx - (o.left ? w : 0), by = y + dy - h;
  bx = clamp(bx, 30, W - 30 - w);
  const p = back(clamp(a * 1.6)); ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y); ctx.scale(p, p); ctx.translate(-x, -y);
  ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 18; rr(bx, by, w, h, h * .3 > 40 ? 40 : h * .3); ctx.fill();
  const tx = clamp(x + dx * .3, bx + 30, bx + w - 30); ctx.beginPath(); ctx.moveTo(tx - 22, by + h - 2); ctx.lineTo(x, y); ctx.lineTo(tx + 22, by + h - 2); ctx.fill();
  ctx.shadowBlur = 0; ctx.strokeStyle = '#111'; ctx.lineWidth = 3; rr(bx, by, w, h, h * .3 > 40 ? 40 : h * .3); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.fillRect(tx - 19, by + h - 4, 38, 8);
  lines.forEach((l, i) => txt(l, bx + w / 2, by + size * .45 + size * .6 + i * size * 1.2, size, '#111', 'MX', { blur: 0, dy: 0, shadow: 'transparent' }));
  ctx.restore();
}
// ---------- eyes / face on a region ----------
function eyes(x, y, s, a, t, o = {}) {   // big cartoon eyes; o.look: [dx,dy], o.brow: -1 angry, 1 worried, o.mouth: 'o'|'smile'|'flat'|'sad'
  if (a <= 0) return; const p = back(clamp(a * 1.4)); ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y); ctx.scale(s * p, s * p);
  const blink = (t * 1.0) % 3.3 < .12 ? .12 : 1, [lx, ly] = o.look || [0, 0];
  for (const sx of [-1, 1]) {
    ctx.save(); ctx.translate(sx * 34, 0); ctx.scale(1, blink);
    ctx.beginPath(); ctx.ellipse(0, 0, 28, 34, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 8; ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 4; ctx.strokeStyle = '#111'; ctx.stroke();
    ctx.beginPath(); ctx.arc(lx * 10, ly * 10 + 4, 13, 0, 7); ctx.fillStyle = '#111'; ctx.fill(); ctx.beginPath(); ctx.arc(lx * 10 + 4, ly * 10, 4, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore();
    if (o.brow) { ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx * 14, -44 - (o.brow > 0 ? 8 : -6) * 1); ctx.lineTo(sx * 54, -44 + (o.brow > 0 ? 8 : -6)); ctx.stroke(); ctx.restore(); }
  }
  if (o.mouth) { ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
    if (o.mouth === 'o') { ctx.ellipse(0, 62, 11, 15, 0, 0, 7); ctx.fillStyle = '#3a0d0d'; ctx.fill(); ctx.stroke(); }
    else if (o.mouth === 'smile') { ctx.arc(0, 44, 24, .3, Math.PI - .3); ctx.stroke(); }
    else if (o.mouth === 'sad') { ctx.arc(0, 80, 22, Math.PI + .4, -.4); ctx.stroke(); }
    else { ctx.moveTo(-18, 60); ctx.lineTo(18, 60); ctx.stroke(); } }
  ctx.restore();
}
// ---------- chibi pawn character ----------
// kind: 'viking' | 'king' | 'knight' | 'peasant' | 'joan' | 'archer' | 'judge' | 'explorer' | 'person' ; o.col body colour, o.flag shield flag key, o.talk (mouth anim), o.face 'happy'|'sad'|'angry'
function pawn(x, y, s, a, t, kind = 'person', o = {}) {
  if (a <= 0) return; const p = back(clamp(a * 1.4)); const bob = Math.sin(t * 4 + x * .01) * 3;
  ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y + bob); ctx.scale(s * p * (o.flip ? -1 : 1), s * p);
  // shadow
  ctx.save(); ctx.globalAlpha *= .35; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(0, 4, 56, 14, 0, 0, 7); ctx.fill(); ctx.restore();
  const col = o.col || ({ viking: '#6b4a2b', king: '#7a1f2b', knight: '#9aa4b1', peasant: '#8a6a45', joan: '#9aa4b1', archer: '#c9c2b0', judge: '#2b2233', explorer: '#3b3a5a', person: '#3b6ea5' })[kind];
  // body (bell)
  ctx.beginPath(); ctx.moveTo(-50, 0); ctx.quadraticCurveTo(-48, -70, -26, -96); ctx.lineTo(26, -96); ctx.quadraticCurveTo(48, -70, 50, 0); ctx.closePath();
  const g = ctx.createLinearGradient(-50, 0, 50, 0); g.addColorStop(0, shade(col, -30)); g.addColorStop(.5, col); g.addColorStop(1, shade(col, -45)); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = '#1a1a1a'; ctx.stroke();
  if (kind === 'king' || kind === 'judge') { ctx.fillStyle = kind === 'king' ? '#f2efe6' : '#e9e2d0'; ctx.fillRect(-8, -95, 16, 95); }   // ermine / band
  if (kind === 'knight' || kind === 'joan') { ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-46 + i * 3, -i * 22); ctx.lineTo(46 - i * 3, -i * 22); ctx.stroke(); } }
  if (kind === 'peasant') { ctx.strokeStyle = '#5a4026'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-42, -40); ctx.lineTo(42, -40); ctx.stroke(); }
  // head
  const skin = '#f2c9a0'; ctx.beginPath(); ctx.arc(0, -134, 44, 0, 7); ctx.fillStyle = skin; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = '#1a1a1a'; ctx.stroke();
  // hair / beard
  if (kind === 'viking' || kind === 'king' || kind === 'judge') { ctx.fillStyle = kind === 'viking' ? '#b5562a' : (kind === 'judge' ? '#888' : '#6b4226'); ctx.beginPath(); ctx.moveTo(-40, -126); ctx.quadraticCurveTo(-38, -78, 0, -74); ctx.quadraticCurveTo(38, -78, 40, -126); ctx.quadraticCurveTo(20, -108, 0, -110); ctx.quadraticCurveTo(-20, -108, -40, -126); ctx.fill(); ctx.stroke(); }
  // face
  const talk = o.talk ? Math.abs(Math.sin(t * 14)) : 0;
  ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.ellipse(-15, -140, 5, 7, 0, 0, 7); ctx.ellipse(15, -140, 5, 7, 0, 0, 7); ctx.fill();
  if (o.face === 'angry') { ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-26, -158); ctx.lineTo(-6, -150); ctx.moveTo(26, -158); ctx.lineTo(6, -150); ctx.stroke(); }
  if (o.face === 'sad') { ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-26, -150); ctx.lineTo(-6, -158); ctx.moveTo(26, -150); ctx.lineTo(6, -158); ctx.stroke(); }
  ctx.lineWidth = 3.5; ctx.beginPath();
  if (talk > .05) { ctx.ellipse(0, -118, 8, 3 + talk * 7, 0, 0, 7); ctx.fillStyle = '#4a1010'; ctx.fill(); ctx.stroke(); }
  else if (o.face === 'sad') { ctx.arc(0, -108, 10, Math.PI + .5, -.5); ctx.stroke(); } else { ctx.arc(0, -124, 10, .4, Math.PI - .4); ctx.stroke(); }
  // headgear
  ctx.lineWidth = 3.5; ctx.strokeStyle = '#1a1a1a';
  if (kind === 'viking') { ctx.beginPath(); ctx.arc(0, -150, 42, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#8c9299'; ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6d5a3a'; ctx.fillRect(-44, -156, 88, 10); ctx.strokeRect(-44, -156, 88, 10); ctx.fillStyle = '#8c9299'; ctx.fillRect(-4, -150, 8, 22); ctx.strokeRect(-4, -150, 8, 22); }
  if (kind === 'king') { ctx.beginPath(); ctx.moveTo(-34, -164); ctx.lineTo(-38, -200); ctx.lineTo(-18, -182); ctx.lineTo(0, -206); ctx.lineTo(18, -182); ctx.lineTo(38, -200); ctx.lineTo(34, -164); ctx.closePath(); ctx.fillStyle = '#FEB300'; ctx.fill(); ctx.stroke(); ctx.fillStyle = '#c0182b'; ctx.beginPath(); ctx.arc(0, -176, 5, 0, 7); ctx.fill(); }
  if (kind === 'knight' || kind === 'archer') { ctx.beginPath(); ctx.arc(0, -140, 47, Math.PI * .95, Math.PI * .05); ctx.lineTo(47, -128); ctx.lineTo(-47, -128); ctx.closePath(); ctx.fillStyle = kind === 'knight' ? '#b8c0ca' : '#9b9b9b'; ctx.fill(); ctx.stroke();
    if (kind === 'knight') { ctx.fillStyle = '#1a1a1a'; ctx.fillRect(-30, -146, 60, 7); for (let i = -2; i <= 2; i++) ctx.fillRect(i * 10 - 2, -138, 4, 14); } }
  if (kind === 'joan') { ctx.beginPath(); ctx.arc(0, -146, 46, Math.PI, 0); ctx.lineTo(46, -140); ctx.lineTo(-46, -140); ctx.closePath(); ctx.fillStyle = '#c3cad3'; ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6b4226'; ctx.beginPath(); ctx.ellipse(-38, -118, 10, 22, .2, 0, 7); ctx.ellipse(38, -118, 10, 22, -.2, 0, 7); ctx.fill(); }
  if (kind === 'peasant') { ctx.beginPath(); ctx.arc(0, -142, 47, Math.PI * 1.02, Math.PI * -.02); ctx.quadraticCurveTo(52, -110, 40, -100); ctx.lineTo(-40, -100); ctx.quadraticCurveTo(-52, -110, -47, -144); ctx.fillStyle = '#d9cdb0'; ctx.fill(); ctx.stroke(); ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(0, -128, 32, 32, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.ellipse(-12, -134, 4.5, 6.5, 0, 0, 7); ctx.ellipse(12, -134, 4.5, 6.5, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.lineWidth = 3; ctx.arc(0, -120, 7, .4, Math.PI - .4); ctx.stroke(); }
  if (kind === 'judge') { ctx.beginPath(); ctx.moveTo(-30, -170); ctx.lineTo(0, -214); ctx.lineTo(30, -170); ctx.closePath(); ctx.fillStyle = '#c0182b'; ctx.fill(); ctx.stroke(); }
  if (kind === 'explorer') { ctx.beginPath(); ctx.ellipse(0, -168, 58, 12, 0, 0, 7); ctx.fillStyle = '#222'; ctx.fill(); ctx.beginPath(); ctx.moveTo(-30, -170); ctx.quadraticCurveTo(0, -214, 30, -170); ctx.fill(); }
  // props
  if (o.flag) { ctx.save(); ctx.translate(30, -46); ctx.beginPath(); ctx.moveTo(-26, -30); ctx.lineTo(26, -30); ctx.lineTo(26, 6); ctx.quadraticCurveTo(26, 30, 0, 40); ctx.quadraticCurveTo(-26, 30, -26, 6); ctx.closePath(); ctx.save(); ctx.clip(); FL[o.flag](56, 72); ctx.restore(); ctx.lineWidth = 4; ctx.strokeStyle = '#1a1a1a'; ctx.stroke(); ctx.restore(); }
  if (o.sword) { ctx.save(); ctx.translate(-50, -60); ctx.rotate(-.25 + (o.swing ? Math.sin(t * 8) * .4 : 0)); ctx.fillStyle = '#dfe5ea'; ctx.fillRect(-4, -110, 8, 100); ctx.strokeRect(-4, -110, 8, 100); ctx.fillStyle = '#7a5a2a'; ctx.fillRect(-16, -12, 32, 8); ctx.fillRect(-3, -4, 6, 18); ctx.restore(); }
  if (o.bow) { ctx.save(); ctx.translate(-52, -70); ctx.strokeStyle = '#6b4226'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 60, -1.2, 1.2); ctx.stroke(); ctx.strokeStyle = '#ddd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(Math.cos(-1.2) * 60, Math.sin(-1.2) * 60); ctx.lineTo(Math.cos(1.2) * 60, Math.sin(1.2) * 60); ctx.stroke(); ctx.restore(); }
  if (o.banner) { ctx.save(); ctx.translate(-56, 0); ctx.strokeStyle = '#4a3420'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -270); ctx.stroke();
    const wv = Math.sin(t * 3) * 8; ctx.beginPath(); ctx.moveTo(0, -266); ctx.quadraticCurveTo(50, -280 + wv, 110, -262); ctx.lineTo(96, -226); ctx.lineTo(110, -192); ctx.quadraticCurveTo(50, -206 - wv, 0, -196); ctx.closePath(); ctx.fillStyle = '#f3ecd6'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#1a1a1a'; ctx.stroke();
    ctx.fillStyle = '#c9a227'; ctx.font = '30px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('⚜', 48, -232); ctx.restore(); }
  if (o.fire) { for (let i = 0; i < 9; i++) { const ph = (t * 2.2 + i / 9) % 1, fx = (i - 4) * 14 + Math.sin(t * 7 + i) * 6; ctx.save(); ctx.globalAlpha *= (1 - ph); ctx.fillStyle = i % 2 ? '#FF7A1A' : '#FFC93C'; ctx.beginPath(); ctx.ellipse(fx, -ph * 140, 16 * (1 - ph * .6), 30 * (1 - ph * .5), 0, 0, 7); ctx.fill(); ctx.restore(); } }
  ctx.restore();
}
function shade(hex, d) { const n = parseInt(hex.slice(1), 16); const c = k => Math.max(0, Math.min(255, ((n >> k) & 255) + d)); return `rgb(${c(16)},${c(8)},${c(0)})`; }
// ---------- ships ----------
function ship(x, y, s, a, t, o = {}) {   // o.sail colour, o.kind 'viking'|'carrack', o.flip
  if (a <= 0) return; const p = back(clamp(a * 1.4)); ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y + Math.sin(t * 3 + x) * 3); ctx.rotate(Math.sin(t * 2.5 + x) * .04); ctx.scale(s * p * (o.flip ? -1 : 1), s * p);
  ctx.lineWidth = 3.5; ctx.strokeStyle = '#1a1a1a';
  if (o.kind === 'carrack') {
    ctx.beginPath(); ctx.moveTo(-80, -30); ctx.lineTo(90, -34); ctx.lineTo(66, 10); ctx.lineTo(-62, 10); ctx.closePath(); ctx.fillStyle = '#7a4b25'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#5a3418'; ctx.fillRect(-80, -50, 40, 22); ctx.strokeRect(-80, -50, 40, 22);
    for (const [mx, hh] of [[-20, 150], [36, 120]]) { ctx.beginPath(); ctx.moveTo(mx, -30); ctx.lineTo(mx, -30 - hh); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(mx - 40, -40 - hh * .85); ctx.quadraticCurveTo(mx + 10, -30 - hh * .55, mx - 40, -40 - hh * .2); ctx.lineTo(mx + 40, -40 - hh * .2); ctx.quadraticCurveTo(mx + 60, -30 - hh * .55, mx + 40, -40 - hh * .85); ctx.closePath(); ctx.fillStyle = o.sail || '#f4ecd8'; ctx.fill(); ctx.stroke(); }
    if (o.flag) { ctx.save(); ctx.translate(-8, -196); FL[o.flag](40, 26); ctx.restore(); }
  } else {
    ctx.beginPath(); ctx.moveTo(-90, -40); ctx.quadraticCurveTo(-70, 12, 0, 12); ctx.quadraticCurveTo(70, 12, 90, -40); ctx.quadraticCurveTo(60, -20, 0, -20); ctx.quadraticCurveTo(-60, -20, -90, -40); ctx.fillStyle = '#7a4b25'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(90, -40); ctx.quadraticCurveTo(104, -70, 92, -84); ctx.stroke();
    for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.arc(i * 20, -18, 8, 0, 7); ctx.fillStyle = i % 2 ? '#c0182b' : '#e9d9a8'; ctx.fill(); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(0, -150); ctx.stroke();
    ctx.beginPath(); ctx.rect(-50, -140, 100, 90); ctx.fillStyle = '#e9e2cf'; ctx.fill(); ctx.stroke(); ctx.fillStyle = '#c0182b'; for (let i = 0; i < 3; i++) ctx.fillRect(-50 + i * 40, -140, 20, 90); ctx.strokeRect(-50, -140, 100, 90);
  }
  ctx.restore();
}
function yearTag(s, x, y, a, size = 120, col = '#fff') {   // big year with accent underline
  if (a <= 0) return; const p = back(clamp(a * 1.4)); ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y); ctx.scale(p, p);
  txt(s, 0, 0, size, col, 'MB', { stroke: size * .1, sc: 'rgba(0,0,0,.6)', blur: 20 }); const w = tw(s, size, 'MB');
  ctx.fillStyle = BR.acc; rr(-w / 2, size * .5, w * clamp(a * 1.5), 12, 6); ctx.fill(); ctx.restore();
}
function moveAlong(pts, k) {   // point along lon/lat polyline at fraction k (screen space)
  const S = pts.map(c => P(c[0], c[1])); let L = 0; const d = [0]; for (let i = 1; i < S.length; i++) { L += Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]); d.push(L); }
  const lim = L * clamp(k); for (let i = 1; i < S.length; i++) if (d[i] >= lim) { const f = (lim - d[i - 1]) / (d[i] - d[i - 1] || 1); return [lerp(S[i - 1][0], S[i][0], f), lerp(S[i - 1][1], S[i][1], f), S[i][0] < S[i - 1][0]]; }
  return [...S[S.length - 1], false];
}
function dashedPath(pts, p, a, col = '#fff', lw = 6) {
  if (a <= 0 || p <= 0) return; ctx.save(); ctx.setLineDash([18, 14]); polyPartial(pts, p, { col, lw, glow: 'rgba(0,0,0,.6)', blur: 8, a }); ctx.restore();
}
function region(rings, col, a, o) { glowFill(rings, col, a, Object.assign({ fill: .55, lw: 4, blur: 22 }, o || {})); }
function centerOf(rings) { let sx = 0, sy = 0, n = 0; for (const r of rings) for (const c of r) { sx += c[0]; sy += c[1]; n++; } return [sx / n, sy / n]; }
function borders(SHB, a = .55) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1.6; for (const r of SHB) { pathRings([r]); ctx.stroke(); } ctx.restore(); }
// a clipped texture piece (for drifting continents): draws image IM[k] (bounds l0..b1) inside rings, translated by (dlon,dlat) and rotated rot (deg) around pivot
function texPiece(T, rings, dlon, dlat, rot, pivot, a = 1) {
  if (a <= 0) return; const im = IM[T.k]; if (!im) return;
  const [px, py] = P(...pivot), [qx, qy] = P(pivot[0] + dlon, pivot[1] + dlat);
  ctx.save(); ctx.globalAlpha = a; ctx.translate(qx, qy); ctx.rotate(rot * Math.PI / 180); ctx.translate(-px, -py);
  pathRings(rings); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 30; ctx.fillStyle = '#4a5a3a'; ctx.fill(); ctx.restore(); ctx.clip();
  const [x0, y0] = P(T.l0, T.b1), [x1, y1] = P(T.l1, T.b0); ctx.drawImage(im, x0, y0, x1 - x0, y1 - y0);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = a * .9; ctx.translate(qx, qy); ctx.rotate(rot * Math.PI / 180); ctx.translate(-px, -py); pathRings(rings); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}
function hole(rings, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; pathRings(rings); ctx.fillStyle = '#25596b'; ctx.fill(); ctx.restore(); }
// override: no blueprint panel above the poles, just a dark sea/space fade
function drawMap(dark = 0) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05080d'); g.addColorStop(1, '#0d2230'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (const T of TEX) if (CAM.ppd >= (T.minppd || 0)) drawTex(T);
  const [, yN] = P(0, 90); if (yN > 0) { const gg = ctx.createLinearGradient(0, yN - 120, 0, yN + 60); gg.addColorStop(0, 'rgba(5,8,13,1)'); gg.addColorStop(1, 'rgba(5,8,13,0)'); ctx.fillStyle = gg; ctx.fillRect(0, 0, W, yN + 60); }
  if (dark > 0) { ctx.fillStyle = `rgba(4,10,20,${dark})`; ctx.fillRect(0, 0, W, H); }
}
// standard tail of every render(): captions, CTA, logo, end card
function tail(t) { captions(t); ctaLink(t); logo(.9); endCardLink(t, V('vend') + .5); }
// standard boot
async function boot(texs, extra = []) {
  await Promise.all([loadFont('MB', 'fonts/Montserrat-Black.ttf'), loadFont('MX', 'fonts/Montserrat-ExtraBold.ttf'), loadFont('MS', 'fonts/Montserrat-SemiBold.ttf')]);
  SH = await (await fetch('shapes.json')).json(); CAPS = await (await fetch('caps_ru.json')).json(); B = (await (await fetch('beats.json')).json()).ru; B['0'] = -OFF;
  END = V('vend') + 3.2; if (window.buildCam) buildCam();
  await Promise.all([...texs.map(k => loadImg(k, `tex/${k}.jpg`)), loadImg('logo', 'brand/logo_white_transparent.png'), ...extra.map(([k, s]) => loadImg(k, s))]);
  window.END = END; render(0); return true;
}
function snow(t, a, n = 120) { if (a <= 0) return; const r = rng(7); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#fff'; for (let i = 0; i < n; i++) { const x0 = r() * W, sp = 60 + r() * 120, sz = 2 + r() * 5; const y = (r() * H + t * sp) % H, x = x0 + Math.sin(t + i) * 20; ctx.beginPath(); ctx.arc(x, y, sz, 0, 7); ctx.fill(); } ctx.restore(); }
function signpost(s, x, y, sc, a, col = '#3DDC84') {   // wooden sign with text
  if (a <= 0) return; const p = back(clamp(a * 1.3)); ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y); ctx.scale(sc * p, sc * p);
  ctx.fillStyle = '#6b4a2b'; ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 4; ctx.fillRect(-10, -150, 20, 150); ctx.strokeRect(-10, -150, 20, 150);
  const w = tw(s, 54, 'MB') + 60; rr(-w / 2, -230, w, 90, 14); ctx.fillStyle = '#8a5f36'; ctx.fill(); ctx.stroke(); txt(s, 0, -184, 54, col, 'MB', { stroke: 6, sc: 'rgba(0,0,0,.6)' }); ctx.restore();
}
// CTA without ЕНТ: «Хочешь больше таких фактов? Переходи по ссылке в шапке профиля!» + JAS end card. Needs V('cta'), V('link').
function ctaLink(t) {
  const t0 = V('cta'), a = ap(t, t0, .4); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a * .66; ctx.fillStyle = '#030814'; ctx.fillRect(0, 0, W, H); ctx.restore();
  const p1 = eout(ap(t, t0, .5));
  ctx.save(); ctx.globalAlpha = p1; ctx.translate(0, (1 - p1) * 40);
  txt('Хочешь больше', W / 2, H * .3, 78, '#fff', 'MB'); txt('таких фактов?', W / 2, H * .3 + 100, 78, BR.acc, 'MB'); ctx.restore();
  const p2 = ap(t, V('link') - .1, .45);
  if (p2 > 0) {
    ctx.save(); ctx.globalAlpha = p2; txt('Переходи по ссылке', W / 2, H * .56, 60, '#fff', 'MX'); ctx.restore();
    const pk = back(ap(t, V('link') + .4, .45));
    if (pk > 0) { ctx.save(); ctx.translate(W / 2, H * .65); ctx.scale(pk, pk); const s = 'в шапке профиля', w = tw(s, 74, 'MB') + 110;
      rr(-w / 2, -70, w, 140, 44); ctx.fillStyle = BR.acc; ctx.shadowColor = 'rgba(254,179,0,.6)'; ctx.shadowBlur = 40; ctx.fill(); txt(s, 0, 5, 74, BR.navy, 'MB', { blur: 0, dy: 0 }); ctx.restore();
      const bob = Math.sin(t * 6) * 12; ctx.save(); ctx.globalAlpha = clamp(pk); ctx.translate(W / 2, H * .145 + bob); ctx.fillStyle = BR.acc; ctx.shadowColor = BR.acc; ctx.shadowBlur = 20;
      ctx.beginPath(); ctx.moveTo(0, -55); ctx.lineTo(46, 0); ctx.lineTo(16, 0); ctx.lineTo(16, 46); ctx.lineTo(-16, 46); ctx.lineTo(-16, 0); ctx.lineTo(-46, 0); ctx.closePath(); ctx.fill(); ctx.restore(); }
  }
}
function endCardLink(t, t0) {
  const a = ap(t, t0, .45); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = BR.navy; ctx.fillRect(0, 0, W, H);
  const im = IM.logo, s = .92 + .08 * eout(ap(t, t0, 1.2));
  if (im) { const h = 420 * s, w = im.width / im.height * h; ctx.drawImage(im, W / 2 - w / 2, H * .4 - h / 2, w, h); }
  txt('Больше фактов —', W / 2, H * .62, 60, '#fff', 'MX', { blur: 0 }); txt('ссылка в шапке профиля', W / 2, H * .62 + 92, 66, BR.acc, 'MB', { blur: 0 });
  ctx.restore();
}
// sun icon (disc + rays or half-sun over waves)
function sunIcon(x, y, r, a, kind = 'rise') {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y);
  const col = kind === 'rise' ? '#FFC93C' : '#FF7A3D';
  ctx.save(); ctx.beginPath(); ctx.rect(-r * 2, -r * 2, r * 4, r * 2); ctx.clip();
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 30; ctx.fill(); ctx.restore();
  ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = r * .14;
  if (kind === 'rise') for (let i = 0; i < 7; i++) { const an = Math.PI + i * Math.PI / 6; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r * 1.3, Math.sin(an) * r * 1.3); ctx.lineTo(Math.cos(an) * r * 1.7, Math.sin(an) * r * 1.7); ctx.stroke(); }
  ctx.strokeStyle = kind === 'rise' ? '#5EC8E5' : '#FF9B6B'; ctx.lineWidth = r * .16;
  for (let k = 0; k < 3; k++) { ctx.beginPath(); const yy = r * .3 + k * r * .38, ww = r * (1.5 - k * .3); for (let i = 0; i <= 20; i++) { const xx = -ww + 2 * ww * i / 20; const y2 = yy + Math.sin(i / 20 * Math.PI * 4) * r * .06; i ? ctx.lineTo(xx, y2) : ctx.moveTo(xx, y2); } ctx.stroke(); }
  ctx.restore();
}

function straightArrow(x0, y0, x1, y1, p, a, col = '#fff', lw = 14) {
  if (a <= 0 || p <= 0) return; const ex = lerp(x0, x1, p), ey = lerp(y0, y1, p), an = Math.atan2(y1 - y0, x1 - x0);
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(ex + Math.cos(an) * 30, ey + Math.sin(an) * 30); ctx.lineTo(ex + Math.cos(an + 2.4) * 36, ey + Math.sin(an + 2.4) * 36); ctx.lineTo(ex + Math.cos(an - 2.4) * 36, ey + Math.sin(an - 2.4) * 36); ctx.fill(); ctx.restore();
}
let CAMK = [];
// fill rings with a flag painted over their bounding box (country "wearing" its flag)
function flagFill(rings, k, a = 1, o = {}) {
  if (a <= 0) return; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const r of rings) for (const c of r) { const [x, y] = P(c[0], c[1]); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  ctx.save(); ctx.globalAlpha = a; pathRings(rings); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 24; ctx.fillStyle = '#fff'; ctx.fill('evenodd'); ctx.restore(); ctx.clip('evenodd');
  ctx.translate((x0 + x1) / 2, (y0 + y1) / 2); FL[k](x1 - x0, y1 - y0);
  const g = ctx.createLinearGradient(-(x1 - x0) / 2, 0, (x1 - x0) / 2, 0); for (let i = 0; i <= 6; i++) g.addColorStop(i / 6, `rgba(0,0,0,${i % 2 ? .16 : 0})`); ctx.fillStyle = g; ctx.fillRect(-(x1 - x0) / 2, -(y1 - y0) / 2, x1 - x0, y1 - y0);
  ctx.restore(); ctx.save(); ctx.globalAlpha = a; pathRings(rings); ctx.strokeStyle = '#fff'; ctx.lineWidth = o.lw || 3; ctx.stroke(); ctx.restore();
}
function stamp(s, x, y, a, rot = -.2, col = '#E0242B') {
  if (a <= 0) return; const p = 1 + 1.5 * (1 - eout(clamp(a * 1.5))); ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(p, p);
  const w = tw(s, 110, 'MB') + 80; ctx.strokeStyle = col; ctx.lineWidth = 12; rr(-w / 2, -95, w, 190, 24); ctx.stroke(); ctx.lineWidth = 4; rr(-w / 2 + 16, -79, w - 32, 158, 16); ctx.stroke();
  txt(s, 0, 6, 110, col, 'MB', { blur: 0, dy: 0, shadow: 'transparent' }); ctx.restore();
}
