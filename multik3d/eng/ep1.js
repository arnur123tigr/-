// Reel 1 «Бір сөз»: scenes, locations, characters
import { THREE, scene, cam, setLight, toon, flatM, glowM, T, box, cyl, plane, noInk, Actor, card, ctex, rep, srand, rnd, clamp, ss, lerp, lerp3, easeOut,
  blinkAt, talkAt, FX, og, proj, POST, W, H, PLUM, ellipse2d as ell, fillStroke as fs, setSky } from './engine.js';

export const LEAD = 0.2;
export const TOTAL = 71.2;
export const END_AT = 66.55; // end card start
export const CTA = 'Профиль шапкасындағы\nсілтемеге өтіңіз';

// ======================= CHARACTERS =======================
const bagHold = (g, hands) => { const [x1, y1] = hands[0], [x2, y2] = hands[1]; const x = (x1 + x2) / 2, y = Math.max(y1, y2) + 10;
  g.beginPath(); g.roundRect(x - 85, y, 170, 120, 24); g.fillStyle = '#5a3a2a'; g.fill(); g.strokeStyle = PLUM; g.lineWidth = 6; g.stroke();
  g.beginPath(); g.moveTo(x - 50, y + 4); g.quadraticCurveTo(x, y - 60, x + 50, y + 4); g.stroke(); ell(g, x, y + 30, 10, 10); fs(g, '#c9a43a', PLUM, 3); };
const ballotHold = (side = 1) => (g, hands) => { const [x, y] = hands[side]; g.save(); g.translate(x, y - 40); g.rotate(-.15); g.fillStyle = '#fbf8ef'; g.fillRect(-55, -75, 110, 150); g.strokeStyle = PLUM; g.lineWidth = 5; g.strokeRect(-55, -75, 110, 150);
  g.fillStyle = '#8a8a8a'; for (let i = 0; i < 5; i++) g.fillRect(-40, -55 + i * 22, 80 - (i % 2) * 25, 7); g.restore(); };
const magHold = (g, hands) => { const [x, y] = hands[1]; g.strokeStyle = PLUM; g.lineWidth = 16; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 45, y - 200); g.stroke(); g.strokeStyle = '#6b4a2e'; g.lineWidth = 9; g.stroke();
  ell(g, x - 62, y - 268, 60, 60); fs(g, 'rgba(200,235,255,.35)', '#c9a43a', 12); ell(g, x - 82, y - 288, 16, 10, -.6); fs(g, 'rgba(255,255,255,.8)'); };
const letterHold = (g, hands) => { const [x, y] = hands[1]; g.fillStyle = '#9aa0a8'; g.fillRect(x - 14, y - 50, 28, 36); g.strokeStyle = PLUM; g.lineWidth = 4; g.strokeRect(x - 14, y - 50, 28, 36); };
const sheetUp = (g, hands) => { const [x1, y1] = hands[0], [x2, y2] = hands[1]; const x = (x1 + x2) / 2, y = (y1 + y2) / 2 - 60; g.fillStyle = '#fbf8ef'; g.fillRect(x - 120, y - 90, 240, 170); g.strokeStyle = PLUM; g.lineWidth = 5; g.strokeRect(x - 120, y - 90, 240, 170);
  g.fillStyle = '#9a9a9a'; for (let i = 0; i < 5; i++) g.fillRect(x - 95, y - 65 + i * 30, 190 - (i % 2) * 50, 9); g.fillStyle = '#FEB300'; g.fillRect(x - 95, y - 5, 120, 12); };
const keyHold = (g, hands) => { const [x, y] = hands[1]; g.save(); g.translate(x, y - 20); g.rotate(-.6); g.strokeStyle = PLUM; g.lineWidth = 6; ell(g, 0, -55, 26, 26); fs(g, '#f2c14e', PLUM, 6); ell(g, 0, -55, 10, 10); fs(g, '#7a5a20');
  g.fillStyle = '#f2c14e'; g.fillRect(-7, -30, 14, 80); g.strokeRect(-7, -30, 14, 80); g.fillRect(7, 30, 20, 10); g.strokeRect(7, 30, 20, 10); g.fillRect(7, 45, 14, 8); g.strokeRect(7, 45, 14, 8); g.restore(); };

const SPEC = {
  apa: { skin: '#e7b48c', body: '#7a2236', robeLong: true, trim: '#d8a640', kimeshek: true, glasses: '#3a2a22', brow: '#cfcac2', browW: 10, headW: 150, headH: 132 },
  erlan: { skin: '#e2a97f', body: '#3c5fa8', hat: 'capBack', capCol: '#c0462f', pencil: true, inkStains: true, pocket: true, buttons: '#d9d9d9', brow: '#2a1a12' },
  official: { skin: '#efc3a3', body: '#7b8088', shirt: '#f4f4f4', tie: '#a0302a', lapels: true, bald: true, side: true, brow: '#9a948c', headW: 168, headH: 148, nose: '#e8a587' },
};
const CROWD = [
  { skin: '#e2a97f', body: '#4f7a3a', hat: 'ushanka', brow: '#2a1a12' },
  { skin: '#e9b98f', body: '#a8682e', kimeshek: true, brow: '#cfcac2', headW: 145, headH: 130, robeLong: true },
  { skin: '#d9a07a', body: '#2f3b5a', hair: 'dark', glasses: '#222', brow: '#2a1a12' },
  { skin: '#ecc09c', body: '#8a3b5a', hair: 'dark', hairCol: '#5a3a1a', brow: '#5a3a1a', robeLong: true },
  { skin: '#e2a97f', body: '#8a7a5e', hat: 'capBack', capCol: '#333', mustache: '#2a1a12', brow: '#2a1a12' },
  { skin: '#e7b48c', body: '#2f5d8a', hat: 'kalpak', beard: '#eee', brow: '#ddd' },
];
const apa = new Actor(SPEC.apa, 1.6), erlan = new Actor(SPEC.erlan, 1.75), off = new Actor(SPEC.official, 1.85);
const crowd = CROWD.map((s) => new Actor(s, 1.7));
const ALL = [apa, erlan, off, ...crowd];

// ======================= LOCATIONS =======================
const G = { gym: new THREE.Group(), print: new THREE.Group(), office: new THREE.Group(), square: new THREE.Group() };
Object.values(G).forEach((g) => scene.add(g));
srand(17);
// ---- GYM (polling station), floor y=0, room x -9..9, z -11..5
{ const g = G.gym;
  const floor = plane(18, 16, toon(rep(T.planks('#c79a5c', 6), 6, 6))); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -3); g.add(floor);
  // court lines
  const lines = plane(14, .08, flatM('#f4f1e8')); lines.rotation.x = -Math.PI / 2; lines.position.set(0, .005, -4); g.add(lines);
  const wallT = T.wall('#cfe0c8', '#5c8a6a', .38);
  const back = plane(18, 7, toon(wallT)); back.position.set(0, 3.5, -11); g.add(back);
  const left = plane(16, 7, toon(wallT)); left.rotation.y = Math.PI / 2; left.position.set(-9, 3.5, -3); g.add(left);
  const right = plane(16, 7, toon(wallT)); right.rotation.y = -Math.PI / 2; right.position.set(9, 3.5, -3); g.add(right);
  const ceil = plane(18, 16, flatM('#e8e4d8')); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 7, -3); g.add(ceil);
  // windows on back wall (snow outside)
  const winT = ctex(256, 320, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#bcd8f5'); gr.addColorStop(1, '#f1f5fb'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff'; c.fillRect(0, h * .78, w, h * .22); c.fillStyle = '#7a8a9a'; for (let i = 0; i < 4; i++) c.fillRect(20 + i * 60, h * .6 - i % 2 * 20, 40, h * .2 + i % 2 * 20);
    c.fillStyle = '#e9eef7'; for (let i = 0; i < 40; i++) c.fillRect(rnd() * w, rnd() * h, 4, 4);
    c.strokeStyle = '#f6f2ea'; c.lineWidth = 14; c.strokeRect(0, 0, w, h); c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.moveTo(0, h / 2); c.lineTo(w, h / 2); c.stroke(); });
  for (const x of [-6, -2, 2, 6]) { const m = plane(2.4, 3, toon(winT, '#ffffff', .8)); m.position.set(x, 4.3, -10.95); g.add(m); }
  // door on right side of back wall
  const doorFrame = box(1.8, 2.8, .2, flatM('#6b4a2e'), 7.5, 1.4, -10.9, g);
  G.gymDoor = new THREE.Group(); G.gymDoor.position.set(6.7, 0, -10.75); g.add(G.gymDoor);
  const dpan = box(1.6, 2.6, .08, toon(T.planks('#8a5a34', 4)), .8, 1.3, 0, G.gymDoor);
  G.gymDoorLight = plane(1.6, 2.6, glowM('#fff6dc')); G.gymDoorLight.position.set(7.5, 1.3, -10.85); g.add(G.gymDoorLight);
  // red banner + hoop
  const ban = plane(7, 1.1, toon(ctex(512, 80, (c, w, h) => { c.fillStyle = '#c0302a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2c14e'; for (let i = 0; i < 9; i++) { const x = 30 + i * 56; c.beginPath(); for (let k = 0; k < 10; k++) { const R = k % 2 ? 9 : 22; c.lineTo(x + Math.cos(k * Math.PI / 5 - Math.PI / 2) * R, h / 2 + Math.sin(k * Math.PI / 5 - Math.PI / 2) * R); } c.fill(); } })));
  ban.position.set(0, 6.2, -10.9); g.add(ban);
  const bb = box(1.8, 1.2, .08, flatM('#f4f1e8'), -8.9, 4.2, -3, g); bb.rotation.y = Math.PI / 2;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.35, .04, 8, 24), flatM('#e0582a')); rim.rotation.x = Math.PI / 2; rim.position.set(-8.4, 3.7, -3); g.add(rim);
  // flag strings
  for (let r = 0; r < 3; r++) for (let i = 0; i < 16; i++) { const f = card(.35, .4, (c, w, h) => { c.fillStyle = ['#c0302a', '#f2c14e', '#2f5d8a'][(i + r) % 3]; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w / 2, h); c.closePath(); c.fill(); c.strokeStyle = PLUM; c.lineWidth = 6; c.stroke(); }, 64);
    f.position.set(-8 + i * 1.07, 6.3 - Math.sin(i / 15 * Math.PI) * .8, -9 + r * 4); g.add(f); }
  // table with red cloth + plywood ballot box
  box(1.6, .8, .8, toon(T.paint('#b0302a', .08)), 0, .4, -1.6, g);
  const urnT = ctex(256, 256, (c, w, h) => { c.fillStyle = '#d8b07a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { c.strokeStyle = 'rgba(120,80,40,.25)'; c.beginPath(); const y = rnd() * h; c.moveTo(0, y); c.bezierCurveTo(w * .4, y + 10, w * .6, y - 10, w, y); c.stroke(); }
    c.fillStyle = '#c0302a'; c.beginPath(); c.arc(w / 2, h * .55, 46, 0, 7); c.fill(); c.fillStyle = '#f2c14e'; c.beginPath(); for (let k = 0; k < 10; k++) { const R = k % 2 ? 14 : 34; c.lineTo(w / 2 + Math.cos(k * Math.PI / 5 - Math.PI / 2) * R, h * .55 + Math.sin(k * Math.PI / 5 - Math.PI / 2) * R); } c.fill(); });
  G.urn = box(.75, .6, .55, toon(urnT), 0, 1.1, -1.6, g);
  box(.4, .02, .05, flatM('#222'), 0, 1.405, -1.6, g);
  // booths with curtains (left)
  const curT = ctex(128, 256, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#2f5d8a' : '#3f73a8'; c.fillRect(i * w / 8, 0, w / 8, h); } });
  for (const x of [-6.2, -4.6, -3.0]) { box(1.4, .08, 1.2, flatM('#6b4a2e'), x, 2.3, -6, g); for (const dx of [-.68, .68]) box(.06, 2.3, .06, flatM('#6b4a2e'), x + dx, 1.15, -5.4, g);
    const c = plane(1.3, 1.9, toon(curT)); c.position.set(x, 1.3, -5.38); g.add(c); }
  // booth interior for S7 (separate small set inside booth 1)
  box(1.0, .06, .5, flatM('#8a5a34'), -6.2, 1.05, -6.3, g);
}
// ---- PRINT SHOP (group offset x=100)
{ const g = G.print; g.position.set(100, 0, 0);
  const floor = plane(10, 10, toon(rep(T.planks('#6b4a34', 6), 3, 3))); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -2); g.add(floor);
  const bt = rep(T.brick(), 3, 1.5);
  const back = plane(10, 4.5, toon(bt)); back.position.set(0, 2.25, -6); g.add(back);
  const l = plane(10, 4.5, toon(bt)); l.rotation.y = Math.PI / 2; l.position.set(-4, 2.25, -2); g.add(l);
  const r = plane(10, 4.5, toon(bt)); r.rotation.y = -Math.PI / 2; r.position.set(4, 2.25, -2); g.add(r);
  // printing press: base, frame, roller, flywheel
  const iron = toon(T.paint('#3a4a52', .1)), brass = flatM('#c9a43a');
  box(2.2, .9, 1.2, iron, -.6, .45, -2.6, g); box(2.0, .12, 1.0, flatM('#222'), -.6, .96, -2.6, g);
  box(.15, 1.6, .15, iron, -1.6, 1.7, -3.1, g); box(.15, 1.6, .15, iron, .4, 1.7, -3.1, g); box(2.2, .2, .3, iron, -.6, 2.5, -3.1, g);
  G.roller = cyl(.22, .22, 2.0, flatM('#5a5a62'), -.6, 1.35, -2.6, 20, g); G.roller.rotation.z = Math.PI / 2;
  G.fly = new THREE.Group(); G.fly.position.set(.75, 1.2, -2.6); g.add(G.fly);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(.55, .06, 8, 28), brass); wheel.rotation.y = Math.PI / 2; G.fly.add(wheel);
  for (let i = 0; i < 4; i++) { const sp = box(.04, 1.1, .04, brass, 0, 0, 0, G.fly); sp.rotation.x = i * Math.PI / 4; }
  // type case + paper stacks + table + lamp
  box(1.6, .9, .7, toon(T.planks('#8a5a34', 4)), 2.3, .45, -3.2, g);
  for (let i = 0; i < 4; i++) box(.5, .25 + i * .07, .4, flatM('#f4efe2'), 2.0 + (i % 2) * .5, 1.0 + i * .02, -3.1 - (i > 1 ? .3 : 0), g);
  box(1.4, .06, .8, toon(T.planks('#9a6a3c', 3)), 1.9, 1.0, -1.4, g); for (const [x, z] of [[1.3, -1.1], [2.5, -1.1], [1.3, -1.7], [2.5, -1.7]]) box(.06, 1.0, .06, flatM('#5a3a24'), x, .5, z, g);
  cyl(.12, .16, .05, flatM('#2a5a3a'), 2.3, 1.05, -1.6, 12, g); cyl(.02, .02, .55, flatM('#2a5a3a'), 2.3, 1.3, -1.6, 6, g);
  const shade = cyl(.06, .22, .2, flatM('#2a7a4a'), 2.15, 1.58, -1.45, 16, g); shade.rotation.z = .6;
  G.bulb = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), glowM('#fff1c4')); G.bulb.position.set(2.1, 1.5, -1.42); g.add(G.bulb);
  // hanging sheets on a string
  for (let i = 0; i < 6; i++) { const s = card(.5, .7, (c, w, h) => { c.fillStyle = '#f6f1e4'; c.fillRect(0, 0, w, h); c.fillStyle = '#9a9a9a'; for (let k = 0; k < 7; k++) c.fillRect(12, 16 + k * 14, w - 24 - (k % 2) * 20, 5); }, 64); s.position.set(-3 + i * .9, 3.4, -5.5); g.add(s); }
}
// ---- MOSCOW OFFICE (offset x=200)
{ const g = G.office; g.position.set(200, 0, 0);
  const floor = plane(12, 12, toon(rep(T.planks('#7a3e26', 10), 3, 3))); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -2); g.add(floor);
  const panT = ctex(256, 512, (c, w, h) => { c.fillStyle = '#7a4a2e'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(30,15,5,.6)'; c.lineWidth = 6; for (let i = 0; i < 2; i++) c.strokeRect(14 + i * w / 2, 30, w / 2 - 28, h * .55); c.strokeRect(14, h * .66, w - 28, h * .3); c.fillStyle = '#5a321e'; c.fillRect(0, h * .63, w, 10); });
  const back = plane(12, 5, toon(rep(panT, 5, 1))); back.position.set(0, 2.5, -7); g.add(back);
  const l = plane(12, 5, toon(rep(panT, 5, 1))); l.rotation.y = Math.PI / 2; l.position.set(-5, 2.5, -2); g.add(l);
  const r = plane(12, 5, toon(rep(panT, 5, 1))); r.rotation.y = -Math.PI / 2; r.position.set(5, 2.5, -2); g.add(r);
  // window with towers + red stars
  G.offWin = (night) => ctex(320, 400, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, night ? '#0d1636' : '#7fa8d8'); gr.addColorStop(1, night ? '#2a2f5a' : '#d8e4f2'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = night ? '#1a1a2a' : '#8a3a30'; const tw = (x, ht) => { c.fillRect(x - 22, h - ht, 44, ht); c.beginPath(); c.moveTo(x - 26, h - ht); c.lineTo(x, h - ht - 80); c.lineTo(x + 26, h - ht); c.fill(); };
    tw(70, 200); tw(240, 260); c.fillRect(0, h - 80, w, 80);
    for (const [x, y] of [[70, h - 300], [240, h - 360]]) { c.fillStyle = '#ff3a2a'; c.shadowColor = '#ff5a3a'; c.shadowBlur = night ? 30 : 8; c.beginPath(); for (let k = 0; k < 10; k++) { const R = k % 2 ? 8 : 20; c.lineTo(x + Math.cos(k * Math.PI / 5 - Math.PI / 2) * R, y + Math.sin(k * Math.PI / 5 - Math.PI / 2) * R); } c.fill(); c.shadowBlur = 0; }
    c.strokeStyle = '#e8e2d4'; c.lineWidth = 16; c.strokeRect(0, 0, w, h); c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.stroke(); });
  G.winDay = G.offWin(false); G.winNight = G.offWin(true);
  G.winMesh = plane(2.4, 3, toon(G.winDay, '#ffffff', .9)); G.winMesh.position.set(2.4, 2.6, -6.95); g.add(G.winMesh);
  // blurred portrait
  const por = plane(1.2, 1.5, toon(ctex(128, 160, (c, w, h) => { c.fillStyle = '#c9a43a'; c.fillRect(0, 0, w, h); c.fillStyle = '#a8a088'; c.fillRect(12, 12, w - 24, h - 24); c.filter = 'blur(6px)'; c.fillStyle = '#e0b898'; c.beginPath(); c.ellipse(w / 2, h * .42, 28, 34, 0, 0, 7); c.fill(); c.fillStyle = '#778'; c.fillRect(30, h * .66, w - 60, 40); }), '#ffffff', .5));
  por.position.set(-1.6, 3.0, -6.95); g.add(por);
  // big table with green felt
  box(3.6, .12, 1.8, toon(T.felt('#2f6b45')), 0, .9, -2.4, g); box(3.7, .1, 1.9, flatM('#5a3220'), 0, .82, -2.4, g);
  for (const [x, z] of [[-1.7, -1.6], [1.7, -1.6], [-1.7, -3.2], [1.7, -3.2]]) box(.12, .82, .12, flatM('#4a2a18'), x, .41, z, g);
  // 5 phones
  G.phones = [];
  for (let i = 0; i < 5; i++) { const ph = new THREE.Group(); const col = ['#1a1a1a', '#b0302a', '#e8e2d4', '#2f5d8a', '#2f6b45'][i]; ph.position.set(-1.4 + i * .55 + (i > 2 ? .3 : 0), .96, -2.9 + (i % 2) * .25); g.add(ph);
    box(.32, .12, .26, flatM(col), 0, .06, 0, ph); const hs = cyl(.035, .035, .34, flatM(col), 0, .17, 0, 8, ph); hs.rotation.z = Math.PI / 2;
    for (const s of [-1, 1]) cyl(.05, .05, .06, flatM(col), s * .15, .17, 0, 10, ph); G.phones.push(ph); }
  // small flags on stands (for S4)
  G.flags = [];
  const FC = ['#c0302a', '#2f5d8a', '#2f8a4a', '#f2c14e', '#7a3aa0', '#e07a2a', '#20a0c0', '#a02a5a', '#5a8a2a', '#c05a2a', '#2a5ac0', '#8a6a2a', '#3aa07a', '#d04a4a', '#6a4ad0'];
  for (let i = 0; i < 15; i++) { const f = new THREE.Group(); f.position.set(-1.2 + (i % 5) * .6, .96, -2.0 - Math.floor(i / 5) * .3); g.add(f);
    cyl(.012, .012, .45, flatM('#c9a43a'), 0, .225, 0, 6, f); const fl = box(.22, .14, .01, flatM(FC[i]), .11, .38, 0, f); cyl(.05, .06, .03, flatM('#3a2a1a'), 0, .015, 0, 10, f); G.flags.push(f); }
  // calendar on right wall (S11)
  G.calCanvas = document.createElement('canvas'); G.calCanvas.width = 256; G.calCanvas.height = 320; G.calTex = new THREE.CanvasTexture(G.calCanvas); G.calTex.colorSpace = THREE.SRGBColorSpace;
  G.cal = plane(.9, 1.12, toon(G.calTex)); G.cal.position.set(-.9, 2.6, -6.94); g.add(G.cal); G.calKey = '';
}
setTimeout(() => {}, 0);
function drawCal(month, flip) { const key = month + Math.round(flip * 10); if (G.calKey === key) return; G.calKey = key; const c = G.calCanvas.getContext('2d'), w = 256, h = 320;
  c.fillStyle = '#f6f1e4'; c.fillRect(0, 0, w, h); c.fillStyle = '#c0302a'; c.fillRect(0, 0, w, 90); c.fillStyle = '#fff'; c.font = '900 34px Montserrat'; c.textAlign = 'center'; c.fillText(month, w / 2, 60);
  c.fillStyle = '#333'; c.font = '700 26px Montserrat'; for (let r = 0; r < 5; r++) for (let k = 0; k < 6; k++) c.fillText(String(1 + r * 6 + k).slice(0, 2), 28 + k * 40, 130 + r * 40);
  if (flip > 0) { c.fillStyle = '#e9e2d0'; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, h * (1 - flip)); c.lineTo(0, h * (1 - flip) * .7); c.fill(); c.strokeStyle = '#999'; c.stroke(); }
  c.fillStyle = '#555'; for (let i = 0; i < 6; i++) c.fillRect(20 + i * 42, 4, 10, 18); G.calTex.needsUpdate = true; }
drawCal('НАУРЫЗ', 0);
// ---- ALMATY SQUARE winter evening (offset x=300)
{ const g = G.square; g.position.set(300, 0, 0);
  const gnd = plane(400, 400, toon(rep(T.snow(), 40, 40))); gnd.rotation.x = -Math.PI / 2; g.add(gnd);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, vertexShader: `varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 p; void main(){ float t=clamp(normalize(p).y*2.4,0.,1.); vec3 c=mix(vec3(.93,.62,.62), vec3(.12,.16,.40), pow(t,.6)); gl_FragColor=vec4(c,1.);} ` }));
  g.add(sky); G.sky = sky;
  // mountains
  const rockT = ctex(256, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, '#e6ecf8'); gr.addColorStop(.42, '#6a6f98'); gr.addColorStop(1, '#3e4470'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  for (let i = 0; i < 8; i++) { const h = 60 + rnd() * 40; const m = new THREE.Mesh(new THREE.ConeGeometry(70 + rnd() * 30, h, 6 + i % 3), toon(rockT)); m.position.set(-280 + i * 80, h / 2 - 3, -300); m.rotation.y = rnd() * 3; g.add(m); }
  // buildings with lit windows
  const bT = ctex(256, 256, (c, w, h) => { c.fillStyle = '#d8c8a8'; c.fillRect(0, 0, w, h); for (let r = 0; r < 6; r++) for (let k = 0; k < 6; k++) { c.fillStyle = rnd() < .55 ? '#ffd27a' : '#4a5070'; c.fillRect(14 + k * 40, 14 + r * 40, 24, 26); } });
  for (const [x, z, w, h] of [[-22, -40, 16, 14], [0, -48, 22, 18], [22, -40, 16, 12], [-38, -25, 10, 10], [38, -25, 10, 10]]) box(w, h, 8, toon(bT, '#ffffff', .35), x, h / 2, z, g);
  // fir tree with lights
  G.tree = new THREE.Group(); G.tree.position.set(-4, 0, -14); g.add(G.tree);
  for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(3.2 - i * .7, 3, 10), toon(T.paint('#2f7a4a', .1))); c.position.y = 2 + i * 1.8; G.tree.add(c); }
  cyl(.3, .4, 1.2, flatM('#5a3a24'), 0, .6, 0, 8, G.tree);
  srand(5); for (let i = 0; i < 40; i++) { const y = 1 + rnd() * 7, r = (3.2 - (y - 1) * .37) * .95, a = rnd() * 6.28; const b = new THREE.Mesh(new THREE.SphereGeometry(.13, 8, 6), glowM(['#ff4a4a', '#ffd23f', '#4ad0ff', '#7aff6a'][i % 4])); b.position.set(Math.cos(a) * r, y, Math.sin(a) * r); b.userData.noInk = true; G.tree.add(b); }
  const star = card(1.2, 1.2, (c, w, h) => { c.fillStyle = '#ff3a2a'; c.beginPath(); for (let k = 0; k < 10; k++) { const R = k % 2 ? 22 : 56; c.lineTo(w / 2 + Math.cos(k * Math.PI / 5 - Math.PI / 2) * R, h / 2 + Math.sin(k * Math.PI / 5 - Math.PI / 2) * R); } c.fill(); }, 128); star.position.set(0, 9.4, 0); G.tree.add(star);
  // little blue door "16" on a decorated post
  G.gate = new THREE.Group(); G.gate.position.set(.9, 0, -1.6); g.add(G.gate);
  box(1.3, 2.0, .3, toon(T.paint('#e8e0cc', .06)), 0, 1.0, -.05, G.gate);
  G.gateLight = plane(.8, 1.3, glowM('#fff3c8')); G.gateLight.position.set(0, .95, .11); G.gate.add(G.gateLight);
  G.gateDoor = new THREE.Group(); G.gateDoor.position.set(-.4, 0, .12); G.gate.add(G.gateDoor);
  const doorT = ctex(128, 208, (c, w, h) => { c.fillStyle = '#1aa7c9'; c.fillRect(0, 0, w, h); c.strokeStyle = '#FEB300'; c.lineWidth = 8; c.strokeRect(10, 10, w - 20, h - 20); c.fillStyle = '#FEB300'; c.font = '900 64px Montserrat'; c.textAlign = 'center'; c.fillText('16', w / 2, h * .48); c.beginPath(); c.arc(w * .8, h * .62, 7, 0, 7); c.fill(); });
  box(.8, 1.3, .06, toon(doorT, '#ffffff', .25), .4, .95, 0, G.gateDoor);
  const roofG = new THREE.Mesh(new THREE.ConeGeometry(1.0, .6, 4), toon(T.paint('#c0302a', .08))); roofG.rotation.y = Math.PI / 4; roofG.position.set(0, 2.3, -.05); G.gate.add(roofG);
}

// ======================= SHOT HELPERS =======================
const show = (name) => { for (const k of ['gym', 'print', 'office', 'square']) G[k].visible = k === name; };
export let DIST = 1.6; const setDist = (d) => { DIST = d; };
const camSet = (pos, look, fov = 40, roll = 0) => { pos = [look[0] + (pos[0] - look[0]) * DIST, look[1] + (pos[1] - look[1]) * DIST, look[2] + (pos[2] - look[2]) * DIST]; cam.position.set(...pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(...look); cam.rotateZ(roll); };
const glide = (t, keys) => { // keys: [[t, pos, look, fov, roll]] smootherstep between
  let a = keys[0], b = keys[keys.length - 1];
  for (let i = 0; i < keys.length - 1; i++) if (t >= keys[i][0] && t <= keys[i + 1][0]) { a = keys[i]; b = keys[i + 1]; }
  const k = a === b ? 0 : ss(a[0], b[0], t); camSet(lerp3(a[1], b[1], k), lerp3(a[2], b[2], k), lerp(a[3] ?? 40, b[3] ?? 40, k), lerp(a[4] || 0, b[4] || 0, k));
};
const kick = (t, t0, amp = .05) => { const d = t - t0; if (d < 0 || d > .25) return; const f = Math.floor(d * 30); cam.position.y += (f % 2 ? -1 : 1) * amp * (1 - d / .25); };
const hideAll = () => ALL.forEach((a) => a.visible(false));
const walk = (t, speed = 1) => ({ bob: Math.abs(Math.sin(t * 6 * speed)) * .05, lean: Math.sin(t * 6 * speed) * .03 });
const LGT = {
  gym: { sun: [-.35, .6, .75], lit: [1.5, 1.42, 1.3], shade: [.42, .42, .55], lift: [.03, .035, .07], fog: ['#dfe6ea', 30, 80, 0] },
  print: { sun: [.3, .8, .4], lit: [.42, .4, .55], shade: [.16, .15, .26], lift: [.01, .01, .03], pCol: [2.6, 1.8, 1.0], pPos: [102.1, 1.6, -1.2], pRad: 5.5, fog: ['#000', 30, 80, 0] },
  officeDay: { sun: [.5, .6, .6], lit: [1.45, 1.4, 1.35], shade: [.38, .38, .5], lift: [.03, .03, .06], fog: ['#000', 30, 80, 0] },
  officeEve: { sun: [.6, .4, .6], lit: [1.3, .95, .75], shade: [.3, .27, .45], lift: [.03, .02, .06], fog: ['#000', 30, 80, 0] },
  officeNight: { sun: [.6, .5, .5], lit: [.55, .55, .8], shade: [.2, .2, .35], lift: [.015, .015, .05], pCol: [2.0, 1.5, .9], pPos: [200, 2.4, -1.5], pRad: 6, fog: ['#000', 30, 80, 0] },
  square: { sun: [-.6, .35, .6], lit: [1.25, 1.0, 1.05], shade: [.32, .34, .62], lift: [.04, .04, .1], fog: ['#c79aa8', 30, 260, .55] },
};

// ======================= SHOTS =======================
// each: [t0, t1, fn(t, lt)] — t global seconds, lt local
const S = [];
const at = (t0, t1, fn) => S.push([t0, t1, fn]);
let fxq = []; // overlay fx to draw after 3D: functions
const fx = (f) => fxq.push(f);

// S1 0.2–5.4 hook: apa drops ballot, 95% flies out, turns to snow; "тәуелсіздік" 4.25 flash
at(0, 5.3, (t) => { show('gym'); setLight(LGT.gym); setSky(null);
  glide(t, [[0, [.6, 1.45, 2.4], [-.15, 1.15, -1.4], 38, -.04], [5.3, [.25, 1.4, 1.3], [-.1, 1.2, -1.5], 36, -.06]]);
  const drop = t > .9; apa.set({ expr: drop ? 'happy' : 'smug', arms: drop ? 'bag' : 'hold1', blink: blinkAt(t), hold: drop ? bagHold : ballotHold(1), holdKey: drop ? 'bag' : 'ballot' }, [-.65, 0, -1.05]);
  crowd[0].set({ expr: 'neutral', blink: blinkAt(t, 3) }, [-3.2, 0, -4.5]); crowd[2].set({ expr: 'neutral', blink: blinkAt(t, 5), look: -1 }, [-2.2, 0, -5.4]);
  POST.focus.value = 2.5; POST.coc.value = 9;
  fx(() => { const [x, y] = proj([0, 1.45, -1.6]); const k = clamp((t - .25) / .9);
    if (t > .25 && t < 2.9) { const s = .4 + .9 * easeOut(k), yy = y - 420 * easeOut(k); const a = t > 2.4 ? 1 - (t - 2.4) / .5 : 1;
      og.save(); og.globalAlpha = a; og.translate(x, Math.max(yy, 330)); og.scale(s, s); og.font = '900 260px Montserrat'; og.textAlign = 'center'; og.textBaseline = 'middle'; og.lineJoin = 'round'; og.lineWidth = 22; og.strokeStyle = PLUM; og.strokeText('95%', 0, 0); og.fillStyle = '#FEB300'; og.fillText('95%', 0, 0); og.font = '900 64px Montserrat'; og.lineWidth = 14; og.strokeText('ОДАҚ ҮШІН', 0, 175); og.fillStyle = '#fff'; og.fillText('ОДАҚ ҮШІН', 0, 175); og.restore(); }
    if (t > 2.4) FX.snow(t, 60, .8, clamp((t - 2.4) * 2) * .9);
    if (t > .25 && t < .55) FX.flash((.55 - t) * 2);
    if (t > 4.2 && t < 4.6) FX.flash((4.6 - t) * 2); if (t > 4.2) FX.stars(W / 2, H * .38, t - 4.2, 6, 260); });
  kick(t, .3, .03); });
// S2 5.4–11.0 queue fly-along
at(5.3, 11.0, (t, lt) => { show('gym'); setLight(LGT.gym);
  glide(t, [[5.3, [-7, 1.6, -1.2], [-6, 1.3, -6], 42, 0], [10.2, [0, 1.6, -0.2], [.8, 1.3, -5], 42, .03], [11, [.3, 1.6, -0.4], [1, 1.35, -5], 40, .03]]);
  const q = [crowd[0], crowd[1], crowd[2], crowd[3], crowd[4], crowd[5]];
  q.forEach((a, i) => a.set({ expr: i === 3 ? 'sad' : 'neutral', blink: blinkAt(t, i), look: i % 2 ? 1 : -1, talk: (i === 4 && lt > 2 && lt < 3.2) ? talkAt(t, 1) : 0 }, [-6.5 + i * 1.2, 0, -4.2 - (i % 2) * .4]));
  apa.set({ expr: lt > 4 ? 'smile' : 'neutral', arms: lt > 4 ? 'face' : 'bag', hold: lt > 4 ? null : bagHold, holdKey: lt > 4 ? 'f' : 'bag', blink: blinkAt(t, 1) }, [1.2, 0, -4.6]);
  POST.focus.value = 4.5; POST.coc.value = 6; });
// S3 11.0–17.0 office close-up with magnifier, phones ringing
at(11.0, 17.0, (t, lt) => { show('office'); setLight(LGT.officeDay); G.winMesh.material.uniforms.map.value = G.winDay;
  glide(t, [[11, [200.2, 1.45, 1.0], [200, 1.3, -1.6], 34, .05], [17, [200.15, 1.45, .2], [200, 1.35, -1.6], 32, .07]]);
  off.set({ expr: 'tense', arms: 'hold1', top: magHold, holdKey: 'mag', blink: blinkAt(t, 2), look: -1 }, [200, 0, -0.95]);
  G.phones.forEach((p, i) => { p.position.y = .96 + (Math.sin(t * 50 + i) > 0 ? .02 : 0); p.rotation.y = Math.sin(t * 40 + i) * .08; });
  POST.focus.value = 2.6; POST.coc.value = 10;
  fx(() => { if (lt > .6) G.phones.forEach((p, i) => { const [x, y] = proj([200 + p.position.x, 1.2, p.position.z]); if (i % 2 === Math.floor(t * 3) % 2) FX.vib(x, y, t, 40); }); }); });
// S4 17.0–22.3 top view flags; six fall; official scared
at(17.0, 22.3, (t, lt) => { show('office'); setLight(LGT.officeDay);
  glide(t, [[17, [200.9, 1.75, -.6], [200, 1.05, -2.3], 40, -.04], [20.4, [200.6, 1.65, -.9], [200, 1.05, -2.3], 38, -.06], [21.0, [200.1, 1.5, 1.1], [200, 1.25, -1.6], 36, .05], [22.3, [200.1, 1.5, .7], [200, 1.3, -1.6], 34, .06]]);
  const fall = [1, 4, 6, 8, 11, 13];
  G.flags.forEach((f, i) => { const k = fall.indexOf(i); f.rotation.x = 0; if (k >= 0) { const tf = 17.1 + k * .35; f.rotation.x = -Math.PI / 2 * easeOut(clamp((t - tf) / .3)); } });
  off.set({ expr: lt > 3.6 ? 'scared' : 'tense', arms: lt > 3.6 ? 'face' : 'down', blink: blinkAt(t, 2) }, [lt > 3.6 ? 200 : 199.1, 0, -0.95]);
  POST.focus.value = lt < 3.4 ? 3.2 : 2.3; POST.coc.value = lt < 3.4 ? 5 : 9;
  fx(() => fall.forEach((i, k) => { const tf = 17.1 + k * .35 + .25; if (t > tf && t < tf + .8) { const f = G.flags[i]; const [x, y] = proj([200 + f.position.x, 1.0, f.position.z - .2]); FX.dust(x, y, (t - tf) / .8, 4); } })); });
// S5 22.3–27.1 print shop, Erlan swaps a letter, sparks
at(22.3, 27.1, (t, lt) => { show('print'); setLight(LGT.print);
  glide(t, [[22.3, [100.2, 1.35, 1.0], [99.8, 1.2, -2.4], 40, -.04], [24.4, [100.4, 1.45, .6], [99.9, 1.3, -2.2], 36, -.03], [27.1, [100.5, 1.5, .4], [100, 1.35, -2.1], 34, -.05]]);
  G.fly.rotation.x = t * 3; G.roller.rotation.x = t * 5;
  erlan.set({ expr: lt > 2.2 ? 'sly' : 'neutral', arms: lt > 1.2 ? 'hold1' : 'down', hold: lt > 1.2 ? letterHold : null, holdKey: lt > 1.2 ? 'L' : '-', blink: blinkAt(t, 4), look: 1 }, [100.2, 0, -1.5]);
  POST.focus.value = 2.2; POST.coc.value = 10;
  fx(() => { const [x, y] = proj([99.4, 1.1, -2.1]); if (lt > .3) FX.sparks(x, y, t, 8); }); });
// S6 27.1–32.1 sheet to lamp, wink, word swap insert
at(27.1, 32.1, (t, lt) => { show('print'); setLight(LGT.print);
  glide(t, [[27.1, [100.9, 1.45, 1.1], [100.6, 1.35, -1.6], 40, .04], [32.1, [100.85, 1.48, .55], [100.6, 1.4, -1.6], 36, .05]]);
  G.fly.rotation.x = t * 3;
  const wink = lt > 3.9 && lt < 4.3;
  erlan.set({ expr: lt > 3.6 ? 'happy' : 'smile', arms: 'holdUp', hold: sheetUp, holdKey: 'sheet', blink: wink || blinkAt(t, 4) }, [100.6, 0, -1.4]);
  POST.focus.value = 2; POST.coc.value = 9;
  fx(() => { // insert: the ballot line with the word swap
    const a = clamp((lt - .1) / .3) * clamp((4.9 - lt) / .3); if (a <= 0) return;
    og.save(); og.globalAlpha = a; const x0 = 90, y0 = 330, w = 900, h = 300; og.translate(0, 20 * (1 - a));
    og.fillStyle = '#fbf8ef'; og.strokeStyle = PLUM; og.lineWidth = 8; og.beginPath(); og.roundRect(x0, y0, w, h, 26); og.fill(); og.stroke();
    og.font = '900 66px Montserrat'; og.textAlign = 'center'; og.textBaseline = 'middle';
    const sw = clamp((lt - 1.1) / .5);
    og.fillStyle = '#8a8a8a'; og.globalAlpha = a * (1 - sw * .65); og.fillText('республикалар', W / 2, y0 + 95);
    if (sw > 0) { og.strokeStyle = '#d02a2a'; og.lineWidth = 12; og.beginPath(); og.moveTo(W / 2 - 280, y0 + 95); og.lineTo(W / 2 - 280 + 560 * sw, y0 + 95); og.stroke(); }
    const nw = clamp((lt - 1.6) / .3); og.globalAlpha = a * nw; og.fillStyle = '#130B54'; og.font = '900 84px Montserrat'; og.fillText('мемлекеттер', W / 2, y0 + 205 + 20 * (1 - nw)); og.restore();
    if (lt > 3.9) FX.stars(W / 2 + 120, H * .45, lt - 3.9, 5, 160); }); });
// S7 32.1–37.1 booth over-shoulder, tick, numbers 95% / 88%
at(32.1, 37.1, (t, lt) => { show('gym'); setLight(LGT.gym);
  glide(t, [[32.1, [-5.6, 1.3, -2.6], [-6.2, 1.05, -5.2], 40, .02], [37.1, [-5.7, 1.3, -3.3], [-6.2, 1.1, -5.2], 38, .03]]);
  apa.set({ expr: lt > 1.4 ? 'smile' : 'neutral', arms: 'hold', hold: ballotHold(0), holdKey: 'b0', blink: blinkAt(t, 1), look: -1 }, [-6.2, 0, -5.0]);
  POST.focus.value = 3.6; POST.coc.value = 7;
  fx(() => { const pop = (txt, t0, x, y, col, sz) => { const k = clamp((t - t0) / .25); if (k <= 0) return; const s = .3 + .7 * easeOut(k) + .08 * Math.sin(clamp((t - t0) / .4) * Math.PI);
      og.save(); og.translate(x, y); og.scale(s, s); og.font = `900 ${sz}px Montserrat`; og.textAlign = 'center'; og.textBaseline = 'middle'; og.lineJoin = 'round'; og.lineWidth = 20; og.strokeStyle = PLUM; og.strokeText(txt, 0, 0); og.fillStyle = col; og.fillText(txt, 0, 0); og.restore(); };
    if (lt > .1 && lt < 1.2) { og.font = '900 180px DejaVu Sans'; og.fillStyle = '#2f8a4a'; og.globalAlpha = clamp((lt - .1) * 4); og.textAlign = 'center'; og.fillText('✓', W * .62, H * .52); og.globalAlpha = 1; }
    pop('95%', 33.4, W * .5, H * .3, '#FEB300', 230); pop('88%', 34.95, W * .5, H * .44, '#ffffff', 150);
    if (t > 34.95) { og.font = '900 46px Montserrat'; og.textAlign = 'center'; og.fillStyle = '#fff'; og.strokeStyle = PLUM; og.lineWidth = 10; og.strokeText('КЕЛУ', W * .5, H * .495); og.fillText('КЕЛУ', W * .5, H * .495); } }); });
// S8 37.1–40.2 official relieved, grabs magnifier, freezes, ?
at(37.1, 40.2, (t, lt) => { show('office'); setLight(LGT.officeEve); G.winMesh.material.uniforms.map.value = G.winDay;
  glide(t, [[37.1, [200.1, 1.45, 1.4], [200, 1.25, -1.6], 38, -.03], [40.2, [200.1, 1.45, .4], [200, 1.32, -1.6], 32, -.06]]);
  const grab = lt > 1.3;
  off.set({ expr: grab ? 'confused' : 'smile', arms: grab ? 'hold1' : 'down', top: grab ? magHold : null, holdKey: grab ? 'm' : '-', blink: !grab && blinkAt(t, 2) }, [200, 0, -0.95]);
  POST.focus.value = 2.4; POST.coc.value = 9;
  fx(() => { if (lt > 1.4) { const [x, y] = proj([200.55, 2.75, -1.55]); FX.question(x, y, lt - 1.4, 1.1); } }); });
// S9 40.2–46.5 Erlan explains: room in a big house vs own house with key (thought bubble)
at(40.2, 46.5, (t, lt) => { show('print'); setLight(LGT.print); G.fly.rotation.x = t * 3;
  glide(t, [[40.2, [100.0, 1.5, 1.6], [100.2, 1.6, -1.6], 44, 0], [46.5, [100.05, 1.5, 1.1], [100.2, 1.65, -1.6], 42, .02]]);
  const second = t > 43.4;
  erlan.set({ expr: 'happy', arms: second ? 'pointL' : 'point', talk: 0, blink: blinkAt(t, 4) }, [100.75, 0, -1.6], { scale: .95 });
  POST.focus.value = 2.7; POST.coc.value = 8;
  fx(() => { const a = clamp((lt - .15) / .3); if (a <= 0) return; og.save(); og.globalAlpha = a;
    const bx = 70, by = 230, bw = 940, bh = 640; og.fillStyle = '#fbf8ef'; og.strokeStyle = PLUM; og.lineWidth = 9; og.beginPath(); og.roundRect(bx, by, bw, bh, 60); og.fill(); og.stroke();
    for (const [x, y, r] of [[720, 920, 30], [770, 990, 20]]) { ell(og, x, y, r, r); fs(og, '#fbf8ef', PLUM, 7); }
    // left: big apartment block, one window glowing
    const L = 120, Tt = 330; og.fillStyle = '#c9b8a0'; og.fillRect(L, Tt, 360, 460); og.strokeRect(L, Tt, 360, 460);
    for (let r = 0; r < 6; r++) for (let k = 0; k < 4; k++) { const hl = r === 3 && k === 1; og.fillStyle = hl ? '#FEB300' : '#5a6488'; og.fillRect(L + 25 + k * 85, Tt + 25 + r * 72, 55, 50); og.lineWidth = 4; og.strokeRect(L + 25 + k * 85, Tt + 25 + r * 72, 55, 50); }
    // right: own small house with key (appears at second line)
    const b = clamp((t - 43.4) / .35); if (b > 0) { og.save(); og.translate(780, 640); og.scale(.6 + .4 * easeOut(b), .6 + .4 * easeOut(b));
      og.fillStyle = '#e9d8b0'; og.fillRect(-150, -120, 300, 230); og.lineWidth = 8; og.strokeRect(-150, -120, 300, 230);
      og.fillStyle = '#c0302a'; og.beginPath(); og.moveTo(-185, -110); og.lineTo(0, -270); og.lineTo(185, -110); og.closePath(); og.fill(); og.stroke();
      og.fillStyle = '#1aa7c9'; og.fillRect(-45, -10, 90, 120); og.strokeRect(-45, -10, 90, 120);
      og.save(); og.translate(120, 40); og.rotate(-.4 + Math.sin(t * 4) * .1); ell(og, 0, -60, 30, 30); fs(og, '#f2c14e', PLUM, 7); og.fillStyle = '#f2c14e'; og.fillRect(-9, -32, 18, 100); og.strokeRect(-9, -32, 18, 100); og.fillRect(9, 45, 26, 12); og.strokeRect(9, 45, 26, 12); og.restore();
      og.restore(); FX.stars(780, 600, t - 43.4, 4, 190); }
    else { og.font = '900 120px Montserrat'; og.fillStyle = '#c9c2b4'; og.textAlign = 'center'; og.fillText('?', 780, 600); }
    og.restore(); }); });
// S10 46.5–53.4 glowing key above urn, apa passes by, door opens
at(46.5, 53.4, (t, lt) => { show('gym'); setLight(LGT.gym);
  glide(t, [[46.5, [2.2, 2.6, 3.8], [0, 1.5, -2.5], 46, 0], [51.4, [1.2, 2.3, 2.6], [1.5, 1.6, -4], 44, .02], [53.4, [1.6, 2.1, 1.8], [4.5, 1.6, -9], 40, .04]]);
  const k = clamp((t - 51.6) / .9); G.gymDoor.rotation.y = -1.6 * easeOut(k); G.gymDoorLight.visible = k > 0;
  const px = lerp(-4, 3.5, clamp((t - 46.6) / 6.5)); apa.set({ expr: 'neutral', arms: 'bag', hold: bagHold, holdKey: 'bag', blink: blinkAt(t, 1), look: 1 }, [px, 0, -3.4], walk(t));
  crowd[4].set({ expr: 'neutral', blink: blinkAt(t, 7), look: -1 }, [-4.5, 0, -6.4]);
  POST.focus.value = 4.5; POST.coc.value = 4;
  fx(() => { const [x, y] = proj([0, 2.3 + Math.sin(t * 2) * .08, -1.6]); FX.glow(x, y, 230, 'rgba(255,214,120,', .55);
    og.save(); og.translate(x, y); og.rotate(-.5 + Math.sin(t * 1.5) * .1); og.globalAlpha = .75; og.lineWidth = 10; ell(og, 0, -95, 48, 48); fs(og, '#ffd76a', PLUM, 10); ell(og, 0, -95, 18, 18); fs(og, 'rgba(120,80,20,.8)');
    og.fillStyle = '#ffd76a'; og.fillRect(-14, -50, 28, 160); og.strokeRect(-14, -50, 28, 160); og.fillRect(14, 70, 40, 18); og.strokeRect(14, 70, 40, 18); og.fillRect(14, 95, 28, 14); og.strokeRect(14, 95, 28, 14); og.restore();
    if (k > 0) { const [dx, dy] = proj([7.5, 1.4, -10.8]); FX.glow(dx, dy, 300, 'rgba(255,245,210,', .5 * k); } }); });
// S11 53.4–57.9 calendar flips, phones fall
at(53.4, 57.9, (t, lt) => { show('office'); setLight(LGT.officeNight); G.winMesh.material.uniforms.map.value = G.winNight;
  glide(t, [[53.4, [199.5, 2.5, -4.6], [199.1, 2.55, -7], 40, 0], [55.9, [199.6, 2.45, -4.4], [199.1, 2.5, -7], 40, .03], [56.4, [200.3, 1.8, .9], [200, 1.4, -2.2], 42, -.05], [57.9, [200.3, 1.75, .5], [200, 1.45, -2.2], 40, -.07]]);
  const m = t < 54.5 ? 'НАУРЫЗ' : t < 55.6 ? 'ТАМЫЗ' : 'ЖЕЛТОҚСАН'; const fl = t < 54.5 ? clamp((t - 54.2) / .3) : t < 55.6 ? clamp((t - 55.3) / .3) : 0; drawCal(m, fl);
  G.phones.forEach((p, i) => { const tf = 56.5 + i * .12; const k = clamp((t - tf) / .35); p.position.y = .96 - 1.0 * k * k; p.rotation.z = k * (i % 2 ? 1.4 : -1.4); p.position.z = (-2.9 + (i % 2) * .25) + k * .5; });
  off.set({ expr: 'shock', arms: 'up', blink: false }, [200, 0, -0.95], { bob: Math.max(0, Math.sin(t * 20)) * .02 });
  POST.focus.value = lt < 2.5 ? 2.4 : 3.2; POST.coc.value = 7;
  kick(t, 56.6, .04); kick(t, 56.9, .03);
  fx(() => { if (lt > .5 && lt < 2.6) FX.speed(t); if (t > 56.6) { const [x, y] = proj([200, .1, -1.9]); FX.dust(x, y, (t - 56.6) / .9, 6); } }); });
// S12 57.9–62.5 square: apa opens the little door "16" with the key; fireworks
at(57.9, 62.5, (t, lt) => { show('square'); setLight(LGT.square); setSky(G.sky);
  glide(t, [[57.9, [300.6, 1.9, 5.5], [300.3, 1.6, -3], 42, 0], [60.2, [300.8, 1.6, 2.6], [300.6, 1.3, -1.8], 38, .02], [62.5, [300.85, 1.55, 2.0], [300.7, 1.3, -1.8], 36, .03]]);
  const open = clamp((t - 60.0) / .7); G.gateDoor.rotation.y = -1.8 * easeOut(open); G.gateLight.visible = open > 0;
  apa.set({ expr: open > 0 ? 'happy' : 'sly', arms: lt > .8 ? 'point' : 'bag', hold: lt > .8 ? keyHold : bagHold, holdKey: lt > .8 ? 'key' : 'bag', blink: blinkAt(t, 1) }, [300.05, 0, -1.2]);
  POST.focus.value = 3.2; POST.coc.value = 6;
  fx(() => { FX.snow(t, 80, 1, .9); if (open > 0) { const [x, y] = proj([300.9, 1.0, -1.45]); FX.glow(x, y, 320, 'rgba(255,236,170,', .6 * open); FX.sparks(x, y, t, 12, '#FEB300'); }
    FX.fireworks(t, [[260, 420, '#FEB300', 60.3], [820, 360, '#ff5a5a', 60.8], [540, 260, '#7ad0ff', 61.4], [300, 300, '#9aff7a', 61.9]]); }); });
// S13 62.5–66.6 close-up apa raises finger
at(62.5, 66.6, (t, lt) => { show('square'); setLight(LGT.square); setSky(G.sky);
  glide(t, [[62.5, [300.15, 1.45, 1.4], [300.05, 1.35, -1.2], 34, 0], [66.6, [300.12, 1.42, .75], [300.05, 1.38, -1.2], 30, -.02]]);
  apa.set({ expr: lt > .6 ? 'smug' : 'smile', arms: 'finger', blink: blinkAt(t, 1), look: 0 }, [300.05, 0, -1.2]);
  POST.focus.value = 2.2; POST.coc.value = 12;
  fx(() => FX.snow(t, 50, .7, .8)); });

export function frame(t) {
  fxq = []; hideAll(); POST.flash.value = 0; POST.kblur.value = 0; setSky(null);
  const s = S.find((x) => t >= x[0] && t < x[1]) || S[S.length - 1];
  s[2](t, t - s[0]);
  return fxq;
}
