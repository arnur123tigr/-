// «Мультик 3D» engine: toon 3D world + caricature 2D cards + ink/DOF post + 2D overlay (fx, captions, logo).
import * as THREE from 'three';
export { THREE };
export const W = 1080, H = 1920, FPS = 30;

// ---------- utils ----------
let _seed = 1; export const srand = (s) => { _seed = s; }; export const rnd = () => (_seed = (_seed * 16807) % 2147483647) / 2147483647;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * t * (t * (t * 6 - 15) + 10); }; // smootherstep
export const lerp = (a, b, t) => a + (b - a) * t;
export const lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
export const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData.canvas = c; return t; };
export const rep = (t, x, y) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };

// ---------- renderer ----------
export const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1); renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
export const scene = new THREE.Scene();
export const cards = new THREE.Scene();
export const cam = new THREE.PerspectiveCamera(45, W / H, 0.05, 1500);

// ---------- lighting (shared uniforms) ----------
export const LIGHT = {
  sun: { value: new THREE.Vector3(-0.5, 0.7, 0.5).normalize() },
  lit: { value: new THREE.Color(1.55, 1.45, 1.28) }, shade: { value: new THREE.Color(0.36, 0.36, 0.52) }, lift: { value: new THREE.Color(0.025, 0.03, 0.07) },
  fogC: { value: new THREE.Color('#bcd3ee') }, fogA: { value: 25 }, fogB: { value: 400 }, fogK: { value: 0.6 },
  pPos: { value: new THREE.Vector3(0, 3, 0) }, pCol: { value: new THREE.Color(0, 0, 0) }, pRad: { value: 6 },
};
export function setLight(o) {
  if (o.sun) LIGHT.sun.value.set(...o.sun).normalize();
  for (const k of ['lit', 'shade', 'lift', 'pCol']) if (o[k]) LIGHT[k].value.setRGB(...o[k]);
  if (o.fog) { LIGHT.fogC.value.set(o.fog[0]); LIGHT.fogA.value = o.fog[1]; LIGHT.fogB.value = o.fog[2]; LIGHT.fogK.value = o.fog[3] ?? .6; }
  if (o.pPos) LIGHT.pPos.value.set(...o.pPos); if (o.pRad) LIGHT.pRad.value = o.pRad;
  if (!o.pCol) LIGHT.pCol.value.setRGB(0, 0, 0);
}
const VS = `varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying float vD;
  void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vec4 mv=viewMatrix*w; vD=-mv.z; gl_Position=projectionMatrix*mv; }`;
const FS = `uniform sampler2D map; uniform vec3 tint, lit, shade, lift, fogC, pPos, pCol; uniform vec3 sun; uniform float fogA, fogB, fogK, pRad, emis;
  varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying float vD;
  vec3 toLin(vec3 c){return pow(c,vec3(2.2));}
  void main(){ vec3 a = toLin(texture2D(map,vUv).rgb)*tint; vec3 n=normalize(vN);
    float k = smoothstep(0.02, 0.12, dot(n, sun));
    vec3 c = mix(a*shade+lift, a*lit, k);
    vec3 L = pPos - vW; float d = length(L); float pk = smoothstep(0.0,0.15,dot(n, L/d)) * pow(clamp(1.-d/pRad,0.,1.),1.6);
    c += a*pCol*pk;
    c = mix(c, a*1.15, emis);
    float f = smoothstep(fogA, fogB, vD); c = mix(c, toLin(fogC), f*fogK);
    gl_FragColor = vec4(pow(max(c,0.), vec3(1./2.2)), 1.); }`;
export const toon = (map, tint = '#ffffff', emis = 0) => new THREE.ShaderMaterial({ uniforms: { map: { value: map }, tint: { value: new THREE.Color(tint) }, emis: { value: emis }, ...LIGHT }, vertexShader: VS, fragmentShader: FS });
const WHITE = ctex(4, 4, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 4, 4); });
export const flatM = (col, emis = 0) => toon(WHITE, col, emis);
export const glowM = (col) => new THREE.MeshBasicMaterial({ color: col });

// ---------- painted textures ----------
export const T = {};
T.planks = (base = '#b98a55', n = 8) => ctex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const ph = h / n;
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '255,230,190' : '90,50,20'},${.05 + rnd() * .1})`; g.fillRect(0, i * ph, w, ph);
    for (let k = 0; k < 14; k++) { g.strokeStyle = 'rgba(80,45,20,.18)'; g.lineWidth = 1.5; g.beginPath(); const y = i * ph + rnd() * ph; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + 4, w * .6, y - 4, w, y + 2); g.stroke(); }
    g.fillStyle = 'rgba(40,20,8,.75)'; g.fillRect(0, i * ph, w, 3); const cx = rnd() * w; g.fillRect(cx, i * ph, 3, ph); } });
T.wall = (top, bottom, split = .42) => ctex(256, 512, (g, w, h) => { g.fillStyle = top; g.fillRect(0, 0, w, h); g.fillStyle = bottom; g.fillRect(0, h * (1 - split), w, h * split);
  g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, h * (1 - split) - 6, w, 6); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(0,0,0,${rnd() * .05})`; g.fillRect(rnd() * w, rnd() * h, 3, 3); } });
T.brick = (base = '#8a4a36') => ctex(512, 512, (g, w, h) => { g.fillStyle = '#3a2420'; g.fillRect(0, 0, w, h); const bh = 32, bw = 96;
  for (let r = 0; r < h / bh; r++) for (let c = -1; c < w / bw + 1; c++) { const x = c * bw + (r % 2) * bw / 2; const v = rnd() * 30 - 15; g.fillStyle = `hsl(14,${38 + v / 3}%,${32 + v / 2}%)`; g.fillRect(x + 3, r * bh + 3, bw - 6, bh - 6); } });
T.paint = (col, noise = .05) => ctex(256, 256, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '0,0,0' : '255,255,255'},${rnd() * noise})`; g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 4, 2 + rnd() * 4); } });
T.snow = () => ctex(512, 512, (g, w, h) => { g.fillStyle = '#e9eef7'; g.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(150,170,210,${rnd() * .18})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 10 + rnd() * 40, 4 + rnd() * 10, 0, 0, 7); g.fill(); } });
T.felt = (col = '#2f6b45') => T.paint(col, .07);

// ---------- geometry helpers ----------
export function box(w, h, d, mat, x = 0, y = 0, z = 0, parent = scene) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); parent.add(m); return m; }
export function cyl(rt, rb, h, mat, x = 0, y = 0, z = 0, seg = 16, parent = scene) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); m.position.set(x, y, z); parent.add(m); return m; }
export function plane(w, h, mat, x = 0, y = 0, z = 0, parent = scene) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); parent.add(m); return m; }
export const noInk = (o) => { o.traverse((c) => c.userData.noInk = true); return o; };

// ---------- caricature characters ----------
export const PLUM = '#2a1e1a';
const ell = (g, x, y, rx, ry, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); };
const fs = (g, fill, stroke, lw) => { if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } };
const P = (g, pts) => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.closePath(); };
// arm presets: [elbowCtrlX, elbowCtrlY, handX, handY] relative to shoulders (L at 225,520 / R at 375,520)
export const ARMS = {
  down: [[150, 640, 185, 740], [450, 640, 415, 740]], hips: [[120, 600, 220, 660], [480, 600, 380, 660]],
  up: [[130, 480, 120, 340], [470, 480, 480, 340]], wave: [[150, 640, 185, 740], [480, 470, 470, 330]],
  point: [[150, 640, 185, 740], [470, 520, 560, 470]], pointL: [[130, 520, 40, 470], [450, 640, 415, 740]],
  hold: [[200, 640, 270, 600], [400, 640, 330, 600]], holdUp: [[170, 470, 250, 380], [430, 470, 350, 380]],
  bag: [[220, 640, 280, 690], [380, 640, 320, 690]], finger: [[150, 640, 185, 740], [470, 470, 430, 360]],
  shrug: [[120, 520, 110, 430], [480, 520, 490, 430]], face: [[160, 470, 260, 400], [440, 470, 340, 400]],
  hold1: [[150, 640, 185, 740], [430, 600, 400, 560]],
};
export function drawChar(g, s, st) {
  // s: spec, st: {expr, arms, blink, talk, look}
  const L = PLUM, lw = 7; g.lineJoin = g.lineCap = 'round';
  const hx = 300, hy = 300 + (s.headY || 0), skin = s.skin || '#e9b98f', skinD = s.skinD || 'rgba(170,100,70,.35)';
  const body = s.body || '#2f5d8a';
  // legs
  g.strokeStyle = L; g.lineWidth = 14; g.beginPath(); g.moveTo(265, 760); g.bezierCurveTo(240, 850, 285, 900, 250, 960); g.moveTo(335, 760); g.bezierCurveTo(360, 850, 320, 900, 355, 960); g.stroke();
  if (s.legs) { g.strokeStyle = s.legs; g.lineWidth = 6; g.stroke(); }
  ell(g, 232, 968, 46, 22, -.1); fs(g, s.shoes || '#3a2a22', L, 6); ell(g, 375, 968, 46, 22, .1); fs(g, s.shoes || '#3a2a22', L, 6);
  // body
  const bodyPath = () => { g.beginPath(); g.moveTo(240, 470); g.bezierCurveTo(150, 600, 170, 790, 300, 790); g.bezierCurveTo(430, 790, 450, 600, 360, 470); g.closePath(); };
  if (s.robeLong) { g.beginPath(); g.moveTo(240, 470); g.bezierCurveTo(160, 620, 150, 860, 200, 880); g.lineTo(400, 880); g.bezierCurveTo(450, 860, 440, 620, 360, 470); g.closePath(); }
  else bodyPath();
  fs(g, body, L, lw);
  g.save(); g.clip();
  g.fillStyle = 'rgba(40,20,60,.22)'; g.fillRect(340, 440, 160, 460);
  if (s.trim) { g.fillStyle = s.trim; g.fillRect(290, 460, 20, 440); }
  if (s.belt) { g.fillStyle = s.belt; g.fillRect(150, 650, 300, 22); }
  if (s.shirt) { P(g, [[262, 465], [338, 465], [300, 560]]); fs(g, s.shirt); }
  if (s.tie) { P(g, [[288, 470], [312, 470], [325, 520], [300, 700], [275, 520]]); fs(g, s.tie, L, 4); }
  if (s.lapels) { g.strokeStyle = L; g.lineWidth = 5; g.beginPath(); g.moveTo(255, 470); g.lineTo(300, 600); g.lineTo(345, 470); g.stroke(); }
  if (s.buttons) { for (let i = 0; i < 3; i++) { ell(g, 300, 560 + i * 60, 7, 7); fs(g, s.buttons); } }
  if (s.pocket) { g.strokeStyle = L; g.lineWidth = 4; g.strokeRect(330, 560, 50, 40); }
  if (s.inkStains) { for (let i = 0; i < 5; i++) { ell(g, 220 + rnd() * 160, 600 + rnd() * 150, 8, 5); fs(g, 'rgba(20,20,60,.6)'); } }
  g.restore();
  // arms
  const A = (typeof st.arms === 'string' ? ARMS[st.arms] : st.arms) || ARMS.down;
  const hands = [];
  [[225, 520], [375, 520]].forEach(([x0, y0], i) => { const [cx, cy, x1, y1] = A[i];
    g.strokeStyle = L; g.lineWidth = 14; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke();
    if (s.sleeve) { g.strokeStyle = s.sleeve; g.lineWidth = 7; g.stroke(); }
    hands.push([x1, y1]); });
  // held items (drawn before hands so fingers overlap)
  if (st.hold) st.hold(g, hands);
  hands.forEach(([x1, y1]) => { ell(g, x1, y1, 22, 20); fs(g, skin, L, 5); });
  // head
  const hw = s.headW || 160, hh = s.headH || 140;
  if (s.hairBack) { ell(g, hx, hy - 10, hw + 10, hh + 5); fs(g, s.hairBack, L, lw); }
  ell(g, hx, hy, hw, hh); fs(g, skin, L, lw);
  g.save(); ell(g, hx, hy, hw, hh); g.clip(); ell(g, hx + hw * .9, hy + 20, hw * .4, hh * 1.1); fs(g, skinD);
  if (s.bald) { ell(g, hx - 40, hy - 95, 40, 18, -.3); fs(g, 'rgba(255,255,255,.55)'); }
  g.restore();
  ell(g, hx - hw, hy + 10, 18, 30); fs(g, skin, L, 5); ell(g, hx + hw, hy + 10, 18, 30); fs(g, skin, L, 5);
  if (s.kimeshek) { // white wimple around face
    g.save(); g.beginPath(); g.ellipse(hx, hy, hw + 28, hh + 34, 0, 0, 7); g.ellipse(hx, hy + 18, hw * .78, hh * .8, 0, 0, 7); g.fillStyle = '#f7f4ee'; g.fill('evenodd'); g.strokeStyle = L; g.lineWidth = lw; g.stroke(); g.restore();
    g.beginPath(); g.moveTo(hx - hw * .6, hy + hh * .7); g.quadraticCurveTo(hx, hy + hh * 1.5, hx + hw * .6, hy + hh * .7); g.lineTo(hx + hw * .5, hy + hh * 1.45); g.lineTo(hx - hw * .5, hy + hh * 1.45); g.closePath(); fs(g, '#f7f4ee', L, 5);
    g.strokeStyle = '#c9a43a'; g.lineWidth = 6; g.beginPath(); g.ellipse(hx, hy + 18, hw * .8, hh * .82, 0, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
  // face
  const e = st.expr || 'neutral', blink = st.blink;
  const ey = hy - 10, ex = 38;
  for (const sg of [-1, 1]) { const x = hx + sg * ex;
    if (blink || e === 'happy' || e === 'laugh') { g.strokeStyle = L; g.lineWidth = 6; g.beginPath(); if (blink) { g.moveTo(x - 12, ey); g.lineTo(x + 12, ey); } else g.arc(x, ey + 6, 12, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    else if (e === 'sly') { g.beginPath(); g.ellipse(x, ey, 14, 7, 0, 0, 7); fs(g, '#fff', L, 4); ell(g, x + 5 * (st.look || 1), ey, 5, 5); fs(g, '#111'); g.strokeStyle = L; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 16, ey - 6); g.lineTo(x + 16, ey - 9); g.stroke(); }
    else { const big = (e === 'shock' || e === 'scared') ? 1.6 : 1; ell(g, x, ey, (s.eyeR || 11) * big, (s.eyeR || 11) * big * 1.15); fs(g, '#fff', L, 4); ell(g, x + 3 * (st.look || 0), ey + 2, 5.5, 5.5); fs(g, '#111'); }
    // brows
    const bc = s.brow || '#2a1a12'; g.lineWidth = s.browW || 12; g.strokeStyle = bc; g.beginPath();
    const up = e === 'shock' ? 22 : e === 'scared' ? 16 : 0, ang = e === 'angry' || e === 'tense' ? 12 : e === 'sad' || e === 'scared' || e === 'confused' ? -10 : 0;
    const by = ey - 30 - up;
    if (e === 'confused' && sg > 0) { g.moveTo(x - 22, by - 14); g.lineTo(x + 24, by - 2); } else { g.moveTo(x - sg * 22, by + ang); g.lineTo(x + sg * 24, by); }
    g.stroke(); }
  if (s.glasses) { g.strokeStyle = s.glasses; g.lineWidth = 6; for (const sg of [-1, 1]) { ell(g, hx + sg * ex, ey + 2, 30, 26); fs(g, 'rgba(220,240,255,.25)', s.glasses, 6); } g.beginPath(); g.moveTo(hx - 8, ey); g.lineTo(hx + 8, ey); g.stroke(); }
  // big nose
  const nx = hx + (st.look || 0) * 6;
  g.beginPath(); g.moveTo(nx - 10, ey + 8); g.bezierCurveTo(nx + 50, ey + 20, nx + 58, ey + 90, nx + 15, ey + 95); g.bezierCurveTo(nx - 30, ey + 100, nx - 45, ey + 70, nx - 25, ey + 55); g.closePath(); fs(g, s.nose || '#e0a47c', L, 6);
  if (s.glasses && s.glassesLow) { g.strokeStyle = s.glasses; g.lineWidth = 6; for (const sg of [-1, 1]) { ell(g, nx + sg * 34 + 5, ey + 60, 28, 22); fs(g, 'rgba(220,240,255,.3)', s.glasses, 6); } }
  // mouth
  const my = ey + 122;
  if (s.mustache) { g.beginPath(); g.moveTo(hx, my - 25); g.bezierCurveTo(hx - 60, my - 40, hx - 100, my - 5, hx - 105, my + 15); g.bezierCurveTo(hx - 60, my - 5, hx - 30, my - 5, hx, my - 12); g.bezierCurveTo(hx + 30, my - 5, hx + 60, my - 5, hx + 105, my + 15); g.bezierCurveTo(hx + 100, my - 5, hx + 60, my - 40, hx, my - 25); fs(g, s.mustache, L, 5); }
  const talk = st.talk || 0;
  if (e === 'shock' || e === 'scared' || talk > .5) { ell(g, hx + 5, my + 8, 18 + talk * 4, 14 + (e === 'shock' ? 14 : 4) + talk * 6); fs(g, '#5a1820', L, 5); }
  else if (e === 'happy' || e === 'laugh' || e === 'smile') { g.beginPath(); g.moveTo(hx - 35, my); g.quadraticCurveTo(hx + 5, my + 40, hx + 40, my - 4); if (e === 'laugh') { g.closePath(); fs(g, '#5a1820', L, 5); } else fs(g, null, L, 6); }
  else if (e === 'sly' || e === 'smug') { g.beginPath(); g.moveTo(hx - 25, my + 8); g.quadraticCurveTo(hx + 10, my + 14, hx + 38, my - 8); fs(g, null, L, 6); }
  else if (e === 'sad' || e === 'tense' || e === 'angry') { g.beginPath(); g.moveTo(hx - 28, my + 14); g.quadraticCurveTo(hx + 4, my - 6, hx + 32, my + 14); fs(g, null, L, 6); }
  else { g.beginPath(); g.moveTo(hx - 20, my + 6); g.lineTo(hx + 24, my + 6); fs(g, null, L, 6); }
  if (s.beard) { g.beginPath(); g.moveTo(hx - 25, my + 20); g.lineTo(hx, my + 90); g.lineTo(hx + 25, my + 20); fs(g, s.beard, L, 5); }
  if (e === 'tense' || e === 'scared') { ell(g, hx + hw * .75, hy - 40, 9, 14); fs(g, '#9fd3ff', L, 3); }
  // hair / hats
  const hat = s.hat;
  if (s.hair === 'blond') { g.fillStyle = '#e8c766'; g.beginPath(); for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.05 + i * .1), r = hh + 30 + (i % 2) * 22; g.lineTo(hx + Math.cos(a) * hw, hy + Math.sin(a) * r); } g.lineTo(hx + hw * .9, hy - hh * .3); g.lineTo(hx - hw * .9, hy - hh * .3); g.closePath(); fs(g, '#e8c766', L, 5); }
  if (s.hair === 'dark') { g.beginPath(); g.moveTo(hx - hw * .95, hy - 30); g.quadraticCurveTo(hx - hw * .9, hy - hh * 1.15, hx, hy - hh * 1.08); g.quadraticCurveTo(hx + hw * .9, hy - hh * 1.15, hx + hw * .95, hy - 30); g.quadraticCurveTo(hx + 40, hy - hh * .7, hx - hw * .95, hy - 30); fs(g, s.hairCol || '#2a1a12', L, 5); }
  if (s.side) { g.fillStyle = '#cfcac2'; ell(g, hx - hw * .92, hy - 25, 20, 40); fs(g, '#cfcac2', L, 4); ell(g, hx + hw * .92, hy - 25, 20, 40); fs(g, '#cfcac2', L, 4); }
  if (hat === 'capBack') { g.beginPath(); g.moveTo(hx - hw * .95, hy - 40); g.quadraticCurveTo(hx, hy - hh * 1.45, hx + hw * .95, hy - 40); g.closePath(); fs(g, s.capCol || '#3e4a6e', L, lw); P(g, [[hx - hw * .7, hy - 95], [hx - hw * 1.35, hy - 70], [hx - hw * 1.3, hy - 45], [hx - hw * .8, hy - 55]]); fs(g, s.capCol || '#3e4a6e', L, lw); }
  if (hat === 'kalpak') { P(g, [[hx - 130, hy - 85], [hx - 60, hy - 290], [hx, hy - 300], [hx + 60, hy - 290], [hx + 130, hy - 85]]); fs(g, '#f6f2e8', L, lw); P(g, [[hx - 150, hy - 70], [hx - 135, hy - 120], [hx + 135, hy - 120], [hx + 150, hy - 70]]); fs(g, '#1e1a24', L, lw); }
  if (hat === 'ushanka') { g.beginPath(); g.roundRect(hx - hw - 10, hy - hh - 40, (hw + 10) * 2, 110, 40); fs(g, '#6b5038', L, lw); }
  if (st.top) st.top(g, hands);
  if (s.pencil) { g.save(); g.translate(hx + hw - 5, hy - 40); g.rotate(-.5); g.fillStyle = '#f2c14e'; g.fillRect(-6, -60, 12, 80); g.strokeStyle = L; g.lineWidth = 4; g.strokeRect(-6, -60, 12, 80); g.restore(); }
  return hands;
}
// card object: canvas texture redrawn only when state key changes
export class Actor {
  constructor(spec, height = 1.8) {
    this.spec = spec; this.h = height; this.key = '';
    this.cv = document.createElement('canvas'); this.cv.width = 600; this.cv.height = 1000;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(height * .6, height), new THREE.ShaderMaterial({ transparent: true, uniforms: { map: { value: this.tex }, mul: { value: new THREE.Color(1, 1, 1) } },
      vertexShader: `varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform sampler2D map; uniform vec3 mul; varying vec2 vUv; void main(){ vec4 c=texture2D(map,vUv); if(c.a<.5) discard; gl_FragColor=vec4(c.rgb*mul,1.);} ` }));
    this.mesh.geometry.translate(0, height / 2 - height * .025, 0);
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(height * .22, 24), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .3, depthWrite: false }));
    this.shadow.rotation.x = -Math.PI / 2; this.shadow.scale.set(1, .38, 1);
    cards.add(this.mesh); cards.add(this.shadow); this.visible(false);
  }
  visible(v) { this.mesh.visible = this.shadow.visible = v; return this; }
  set(st, pos, opt = {}) {
    // st: {expr, arms, blink, talk, look, hold, holdKey}; pos [x,y,z]
    this.visible(true);
    const key = JSON.stringify([st.expr, st.arms, st.blink, Math.round((st.talk || 0) * 2), st.look, st.holdKey, !!st.top]);
    if (key !== this.key) { const g = this.cv.getContext('2d'); g.clearRect(0, 0, 600, 1000); srand(7); this.hands = drawChar(g, this.spec, st); this.tex.needsUpdate = true; this.key = key; }
    const bob = opt.bob || 0, sc = opt.scale || 1, lean = opt.lean || 0, flip = opt.flip ? -1 : 1;
    this.mesh.position.set(pos[0], pos[1] + bob, pos[2]); this.mesh.quaternion.copy(cam.quaternion);
    this.mesh.rotateZ(lean); this.mesh.scale.set(sc * flip, sc * (opt.squash || 1), sc);
    this.shadow.position.set(pos[0] + .08, pos[1] + .01, pos[2] + .05); this.shadow.scale.set(sc, .38 * sc, sc); this.shadow.visible = opt.shadow !== false;
    if (opt.mul) this.mesh.material.uniforms.mul.value.setRGB(...opt.mul); else this.mesh.material.uniforms.mul.value.setRGB(1, 1, 1);
    return this;
  }
}
// blink helper: deterministic per actor
export const blinkAt = (t, seed = 0) => { const p = 2.2 + (seed % 3) * .5; const ph = (t + seed * .37) % p; return ph < .13; };
export const talkAt = (t, on) => on ? (Math.sin(t * 23) > .2 ? 1 : 0) : 0;

// billboard prop card (canvas drawn)
export function card(w, h, draw, pw = 512, phgt) { const t = ctex(pw, phgt || Math.round(pw * h / w), draw); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .5 })); m.userData.noInk = true; return m; }

// ---------- post ----------
const rtC = new THREE.WebGLRenderTarget(W, H, { samples: 4 });
const rtN = new THREE.WebGLRenderTarget(W, H); rtN.depthTexture = new THREE.DepthTexture(W, H);
const rtK = new THREE.WebGLRenderTarget(W, H, { samples: 4 }); rtK.depthTexture = new THREE.DepthTexture(W, H);
const normMat = new THREE.MeshNormalMaterial();
export const POST = { focus: { value: 6 }, coc: { value: 0 }, sat: { value: 1.08 }, vig: { value: .86 }, flash: { value: 0 }, kblur: { value: 0 } };
const post = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
  uniforms: { tC: { value: rtC.texture }, tN: { value: rtN.texture }, tD: { value: rtN.depthTexture }, tK: { value: rtK.texture }, tKD: { value: rtK.depthTexture }, res: { value: new THREE.Vector2(W, H) }, near: { value: cam.near }, far: { value: cam.far }, ...POST },
  vertexShader: `varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader: `uniform sampler2D tC,tN,tD,tK,tKD; uniform vec2 res; uniform float near,far,focus,coc,sat,vig,flash,kblur; varying vec2 vUv;
    float lin(float d){ float z=d*2.-1.; return 2.*near*far/(far+near-z*(far-near)); }
    float D(vec2 u){ return lin(texture2D(tD,u).r); }
    void main(){
      vec2 px = 1./res; float d0 = D(vUv);
      float w = mix(2.6, 1.6, smoothstep(4., 80., d0));
      float e = 0.; vec3 n0 = texture2D(tN,vUv).rgb;
      for(int i=0;i<8;i++){ float a=float(i)*0.785398; vec2 o=vec2(cos(a),sin(a))*px*w;
        float d = D(vUv+o); e = max(e, step(0.015*d0 + 0.02, abs(d-d0)));
        vec3 n = texture2D(tN,vUv+o).rgb; e = max(e, step(0.35, distance(n,n0))); }
      if (d0 > far*0.9) e = 0.;
      float c = clamp(abs(d0-focus)/(focus*1.6), 0., 1.) * coc;
      vec3 col = vec3(0.);
      for(int i=0;i<20;i++){ float a=float(i)*2.39996; float r=sqrt(float(i)/20.)*c; col+=texture2D(tC,vUv+vec2(cos(a),sin(a))*r*px).rgb; }
      col/=20.;
      col = mix(col, vec3(0.015), e * (1. - clamp(c/14.,0.,.7)));
      vec4 k = texture2D(tK, vUv); float kd = lin(texture2D(tKD,vUv).r);
      if (kd < far*0.99 && kd < d0 + 0.05) {
        vec3 kc = k.rgb;
        if (kblur > 0.) { vec3 s=vec3(0.); float n=0.; for(int i=0;i<12;i++){ float a=float(i)*2.39996; float r=sqrt(float(i)/12.)*kblur; vec4 q=texture2D(tK,vUv+vec2(cos(a),sin(a))*r*px); if(q.a>.5){s+=q.rgb;n+=1.;} } if(n>0.) kc=s/n; }
        col = kc; }
      float l = dot(col, vec3(.299,.587,.114)); col = mix(vec3(l), col, sat);
      float v = smoothstep(1.1, .35, length(vUv-.5)); col *= mix(vig, 1., v);
      col = mix(col, vec3(1.), flash);
      gl_FragColor = vec4(col,1.);
    }` }));
const postScene = new THREE.Scene(); postScene.add(post); const postCam = new THREE.Camera();
export let SKY = null; export const setSky = (m) => { SKY = m; };

export const overlay = document.createElement('canvas'); overlay.width = W; overlay.height = H;
export const og = overlay.getContext('2d');
export function render3d() {
  if (SKY) SKY.visible = true;
  renderer.setClearColor(0x000000, 1); renderer.setRenderTarget(rtC); renderer.clear(); renderer.render(scene, cam);
  const hid = []; scene.traverse((o) => { if (o.visible && (o.userData.noInk || o === SKY)) { hid.push(o); o.visible = false; } });
  scene.overrideMaterial = normMat; renderer.setClearColor(0x000000, 1); renderer.setRenderTarget(rtN); renderer.clear(); renderer.render(scene, cam); scene.overrideMaterial = null;
  hid.forEach((o) => o.visible = true);
  renderer.setClearColor(0x000000, 0); renderer.setRenderTarget(rtK); renderer.clear(); renderer.render(cards, cam);
  renderer.setRenderTarget(null); renderer.render(postScene, postCam);
  og.clearRect(0, 0, W, H); og.drawImage(renderer.domElement, 0, 0);
}
// project world point to screen px
export function proj(p) { const v = new THREE.Vector3(...p).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; }

// ---------- 2D fx ----------
export const FX = {
  flash(a) { og.fillStyle = `rgba(255,255,255,${clamp(a)})`; og.fillRect(0, 0, W, H); },
  stars(x, y, t, n = 5, r = 120, col = '#FEB300') { for (let i = 0; i < n; i++) { const a = i / n * 6.28 + t * 1.5, rr = r * (.6 + .4 * Math.sin(t * 3 + i)); const sx = x + Math.cos(a) * rr, sy = y + Math.sin(a) * rr * .7; const s = 18 + 10 * Math.sin(t * 6 + i * 2);
    og.save(); og.translate(sx, sy); og.rotate(t * 2 + i); og.beginPath(); for (let k = 0; k < 10; k++) { const R = k % 2 ? s * .42 : s; og.lineTo(Math.cos(k * Math.PI / 5) * R, Math.sin(k * Math.PI / 5) * R); } og.closePath(); og.fillStyle = col; og.fill(); og.strokeStyle = PLUM; og.lineWidth = 4; og.stroke(); og.restore(); } },
  sparks(x, y, t, n = 10, col = '#ffd23f') { srand(11); for (let i = 0; i < n; i++) { const a = rnd() * 6.28, sp = 150 + rnd() * 250, life = (t * 1.8 + rnd()) % 1; const d = sp * life; og.strokeStyle = col; og.globalAlpha = 1 - life; og.lineWidth = 6; og.beginPath(); og.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d); og.lineTo(x + Math.cos(a) * (d + 30), y + Math.sin(a) * (d + 30)); og.stroke(); } og.globalAlpha = 1; },
  dust(x, y, t, n = 6) { srand(21); for (let i = 0; i < n; i++) { const a = Math.PI + rnd() * Math.PI, life = clamp(t); const d = 40 + 140 * easeOut(life); og.globalAlpha = (1 - life) * .85; ell(og, x + Math.cos(a) * d * 1.4, y + Math.sin(a) * d * .5, 30 + 30 * life, 22 + 20 * life); fs(og, '#e9e2d4', PLUM, 4); } og.globalAlpha = 1; },
  vib(x, y, t, r = 60) { og.strokeStyle = PLUM; og.lineWidth = 6; const j = Math.sin(t * 40) * 4; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { og.beginPath(); og.arc(x + j, y, r + i * 22, s > 0 ? -.5 : Math.PI - .5, s > 0 ? .5 : Math.PI + .5); og.stroke(); } },
  question(x, y, t, s = 1) { const a = clamp(t * 3); og.save(); og.globalAlpha = a; og.translate(x, y - 30 * easeOut(t)); og.scale(s * (.6 + .4 * easeOut(t * 2)), s * (.6 + .4 * easeOut(t * 2)));
    og.font = '900 200px Montserrat'; og.textAlign = 'center'; og.lineWidth = 16; og.strokeStyle = PLUM; og.strokeText('?', 0, 0); og.fillStyle = '#f2f0ec'; og.fillText('?', 0, 0); og.restore(); },
  speed(t, col = 'rgba(255,255,255,.75)') { srand(5); og.strokeStyle = col; og.lineWidth = 5; for (let i = 0; i < 40; i++) { const a = rnd() * 6.28, r0 = 380 + rnd() * 300 + (t * 900 % 200); og.beginPath(); og.moveTo(W / 2 + Math.cos(a) * r0, H / 2 + Math.sin(a) * r0); og.lineTo(W / 2 + Math.cos(a) * (r0 + 160), H / 2 + Math.sin(a) * (r0 + 160)); og.stroke(); } },
  snow(t, n = 70, speed = 1, alpha = .9) { srand(3); for (let i = 0; i < n; i++) { const x = (rnd() * W + Math.sin(t * .8 + i) * 30) % W, y = ((rnd() * H + t * (60 + rnd() * 80) * speed) % (H + 40)) - 20, r = 3 + rnd() * 6; og.globalAlpha = alpha; ell(og, x, y, r, r); fs(og, '#fff'); } og.globalAlpha = 1; },
  glow(x, y, r, col = 'rgba(255,220,120,', a = .6) { const gr = og.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col + a + ')'); gr.addColorStop(1, col + '0)'); og.fillStyle = gr; og.fillRect(x - r, y - r, r * 2, r * 2); },
  notes(x, y, t) { for (let i = 0; i < 4; i++) { const l = (t * .8 + i * .25) % 1; og.globalAlpha = 1 - l; og.font = '900 70px DejaVu Sans'; og.fillStyle = '#fff'; og.strokeStyle = PLUM; og.lineWidth = 6; const xx = x + Math.sin(l * 6 + i) * 40, yy = y - l * 260; og.strokeText('♪', xx, yy); og.fillText('♪', xx, yy); } og.globalAlpha = 1; },
  fireworks(t, pts) { pts.forEach(([x, y, c, t0], j) => { const l = (t - t0); if (l < 0 || l > 1.4) return; srand(40 + j); const r = 260 * easeOut(l / 1.2); og.globalAlpha = clamp(1.4 - l); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28; og.fillStyle = c; ell(og, x + Math.cos(a) * r, y + Math.sin(a) * r + l * l * 60, 7, 7); og.fill(); } og.globalAlpha = 1; }); },
};
export { ell as ellipse2d, fs as fillStroke };

// ---------- captions + logo + end card ----------
let LOGO = null; export async function loadLogo(src) { LOGO = new Image(); LOGO.src = src; await LOGO.decode(); }
export function caption(word, t) { // one word, white bold with black outline, lower-middle (safe zone)
  if (!word) return; const s = 1 + .12 * (1 - easeOut(clamp(t / .12)));
  og.save(); og.translate(W / 2, H * .76); og.scale(s, s); og.font = '900 96px Montserrat'; og.textAlign = 'center'; og.textBaseline = 'middle'; og.lineJoin = 'round';
  let fsz = 96; while (og.measureText(word).width > W * .82 && fsz > 50) { fsz -= 4; og.font = `900 ${fsz}px Montserrat`; }
  og.lineWidth = 16; og.strokeStyle = '#000'; og.strokeText(word, 0, 0); og.fillStyle = '#fff'; og.fillText(word, 0, 0); og.restore();
}
export function logo() { if (!LOGO) return; const h = 120, w = h * LOGO.width / LOGO.height; og.globalAlpha = .9; og.drawImage(LOGO, W - w - 48, 60, w, h); og.globalAlpha = 1; }
export function endCard(a, t, text) {
  og.globalAlpha = clamp(a); og.fillStyle = '#130B54'; og.fillRect(0, 0, W, H);
  if (LOGO) { const h = 330, w = h * LOGO.width / LOGO.height, s = 1 + .03 * Math.sin(t * 2); og.drawImage(LOGO, W / 2 - w * s / 2, H * .36 - h * s / 2, w * s, h * s); }
  og.font = '900 64px Montserrat'; og.textAlign = 'center'; og.fillStyle = '#FEB300';
  const lines = text.split('\n'); lines.forEach((l, i) => og.fillText(l, W / 2, H * .58 + i * 84)); og.globalAlpha = 1;
}
