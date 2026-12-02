// Episode 11: «Вегенерді 50 жыл келеке етті / Над Вегенером смеялись 50 лет» (Pangea, continental drift)
export default {
  teaser: 3,
  build(G) {
    const { ctx, W, H, KK, C, SH, S, E, WT, IX, P, clamp, lerp, seg, ease, easeOut, easeIO, easeBack, ap, win2, txt, line, pill, mapPill, plate, card, rr, glowDot, place,
      counter, dashPts, arrowPath, arrow, bigMark, camTrack, dest, rgba, hash, RAD } = G;
    const L = KK ? {
      hook: 'ПАЗЛ', title: 'Пангея', sub: 'материктердің жылжуы', word: ['ПАНГЕЯ', '= бүкіл жер (грекше)'],
      rows: [['Вегенер', 'материктердің жылжуы, 1912'], ['Пангея', 'ортақ құрлық'], ['Панталасса', 'ортақ мұхит'], ['Лавразия / Гондвана', 'солтүстік / оңтүстік']],
      nextT: 'Каспий\nтартылып жатыр', stamp: 'БОС СӨЗ', wName: 'Альфред Вегенер', wSub: 'метеоролог, Германия', pangea: 'Пангея', panth: 'Панталасса',
      lav: 'Лавразия', gon: 'Гондвана', my: ' млн жыл', meso: 'мезозавр', km: '4 000 км мұхит', brazil: 'Бразилия', safr: 'Оңтүстік Африка', notProved: 'ДӘЛЕЛДЕНБЕГЕН',
      grl: 'Гренландия · 1930', ridge: 'Мұхит ортасындағы жотa', silh: 'сұлба', caspian: 'Каспий' }
    : {
      hook: 'ПАЗЛ', title: 'Пангея', sub: 'дрейф материков', word: ['ПАНГЕЯ', '= «вся земля» (греч.)'],
      rows: [['Вегенер', 'дрейф материков, 1912'], ['Пангея', 'единая суша'], ['Панталасса', 'единый океан'], ['Лавразия / Гондвана', 'север / юг']],
      nextT: 'Каспий\nмелеет', stamp: 'ЕРУНДА', wName: 'Альфред Вегенер', wSub: 'метеоролог, Германия', pangea: 'Пангея', panth: 'Панталасса',
      lav: 'Лавразия', gon: 'Гондвана', my: ' млн лет', meso: 'мезозавр', km: '4 000 км океана', brazil: 'Бразилия', safr: 'Южная Африка', notProved: 'НЕ ДОКАЗАНО',
      grl: 'Гренландия · 1930', ridge: 'Срединно-Атлантический хребет', silh: 'силуэт', caspian: 'Каспий' };
    L.ridge = KK ? 'Мұхит ортасындағы жота' : L.ridge;
    const keys = KK ? { g: ['пангея', 'панталасса', 'лавразия', 'гондвана', 'вегенер', 'мезозавр', 'пазл', 'тақталар', 'бүкіл', 'бір құрлық'], r: ['келеке', 'сенбеді', 'қайтыс', 'алмады'], b: ['мұхит'], o: ['африка', 'америка'] }
      : { g: ['пангея', 'панталасса', 'лавразия', 'гондвана', 'вегенер', 'мезозавр', 'пазл', 'плиты', 'вся'], r: ['высмеивали', 'поверили', 'погиб', 'не смог'], b: ['океан'], o: ['африка', 'америка'] };
    // ------------------------------------------------ the continents: present outlines moved to a Pangea layout (Africa fixed)
    const V = (lon, lat) => { const a = lon * RAD, b = lat * RAD; return [Math.cos(b) * Math.sin(a), Math.sin(b), Math.cos(b) * Math.cos(a)]; };
    const LL = p => { const n = Math.hypot(...p); return [Math.atan2(p[0], p[2]) / RAD, Math.asin(p[1] / n) / RAD]; };
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    function rot(ax, ang, p) { const n = Math.hypot(...ax); if (n < 1e-9 || Math.abs(ang) < 1e-9) return p; const k = ax.map(x => x / n), c = Math.cos(ang), s = Math.sin(ang), cr = cross(k, p), d = dot(k, p);
      return [0, 1, 2].map(i => p[i] * c + cr[i] * s + k[i] * d * (1 - c)); }
    const TGT = { SAM: [-18, -15, -42], NAM: [-42, 40, -25], GRL: [-12, 67, -20], EUR: [95, 55, 12], IND: [52, -30, -20], ANT: [25, -72, -20], AUS: [80, -58, -60] };
    const LAUR = ['NAM', 'GRL', 'EUR'];
    const CONT = Object.entries(SH.cont).filter(([k]) => k !== 'ANT').map(([k, rings]) => {
      const pts = rings.map(r => G.dens(r, 2).map(q => V(q[0], q[1]))); let c = [0, 0, 0]; let n = 0;
      for (const r of pts) for (const p of r) { c[0] += p[0]; c[1] += p[1]; c[2] += p[2]; n++; }
      const m = Math.hypot(...c); c = c.map(x => x / m); return { k, pts, c0: c };
    });
    // u: 0 today .. 1 Pangea; sp: 0..1 Laurasia / Gondwana pulled apart (only while u > 0)
    function place3(o, u, sp) {
      const t = TGT[o.k]; let ax1 = null, a1 = 0, ax2 = null, a2 = 0, c1 = o.c0;
      if (t) { c1 = V(t[0], t[1]); a1 = t[2] * RAD * u; const ang = Math.acos(clamp(dot(o.c0, c1), -1, 1)) * u; ax2 = cross(o.c0, c1); a2 = ang; }
      const up = LAUR.includes(o.k) ? 9 : -5, sa = up * sp * RAD;
      return p => { let q = rot(o.c0, a1, p); if (ax2) q = rot(ax2, a2, q); if (sa) q = rot([1, 0, 0], -sa, q); return LL(q); };
    }
    const SOLO = { SAM: 1 };
    function continents(u, sp, a, col, o = {}) {
      if (a <= .004) return;
      ctx.save();
      for (const ct of CONT) {
        const uu = o.only ? (o.only[ct.k] ? u : 0) : u;
        const f = place3(ct, uu, sp);
        ctx.beginPath();
        for (const r of ct.pts) { r.forEach((p, i) => { const q = f(p), s = P(q[0], q[1], true); if (i) ctx.lineTo(s[0], s[1]); else ctx.moveTo(s[0], s[1]); }); ctx.closePath(); }
        const cc = o.colOf ? o.colOf(ct.k) : col;
        ctx.globalAlpha = a * (o.fillA ?? .92); ctx.fillStyle = cc; ctx.shadowColor = cc; ctx.shadowBlur = o.glow ?? 26; ctx.fill();
        ctx.shadowBlur = 0; ctx.globalAlpha = a; ctx.strokeStyle = o.rim || 'rgba(255,248,220,.85)'; ctx.lineWidth = 2; ctx.stroke();
      }
      ctx.restore();
    }
    const centroidAt = (k, u, sp) => { const ct = CONT.find(c => c.k === k); return place3(ct, u, sp)(ct.c0); };
    const pangeaU = T => Math.max(easeIO(seg(T, WT(6, -4), S(7) + 1.2)) * (1 - easeIO(seg(T, S(15) + .2, E(15) + .3))), 0);
    const splitU = T => easeIO(seg(T, S(13) - .3, E(14))) * (1 - easeIO(seg(T, S(15) + .2, E(15) + .3)));
    const hookU = T => easeBack(seg(T, S(1) + .3, S(1) + 2.0)) * (1 - easeIO(seg(T, S(3), S(3) + 1.2)));
    const mesoU = T => easeIO(seg(T, S(18) + .2, E(19))) * (1 - easeIO(seg(T, S(20) + .3, S(20) + 1.6)));
    // ------------------------------------------------ camera
    const K = [
      [0, { lon: -16, lat: -8, range: 4.2, tilt: 4 }], [S(2), { lon: -12, lat: -6, range: 3.9, tilt: 6 }],
      [S(3) + .3, { lon: -5, lat: 5, range: 5.6, tilt: 2 }], [S(5), { lon: 5, lat: 5, range: 6.2, tilt: 2 }],
      [S(7) + .8, { lon: 10, lat: 4, range: 6.4, tilt: 2 }], [E(10), { lon: 28, lat: 6, range: 6.3, tilt: 2 }],
      [S(12), { lon: 18, lat: 8, range: 6.4, tilt: 2 }], [E(14), { lon: 10, lat: 6, range: 6.6, tilt: 2 }], [E(15), { lon: 0, lat: 4, range: 6.2, tilt: 2 }],
      [S(17) + .4, { lon: -14, lat: -18, range: 4.2, tilt: 8 }], [E(19), { lon: -8, lat: -16, range: 4.0, tilt: 8 }], [E(21), { lon: -14, lat: -12, range: 4.4, tilt: 6 }],
      [S(22) + .6, { lon: -40, lat: 70, range: 1.3, tilt: 20 }], [E(22), { lon: -38, lat: 69, range: 1.2, tilt: 22 }],
      [S(23) + .8, { lon: -28, lat: 14, range: 3.8, tilt: 18, head: 0 }], [E(23), { lon: -26, lat: 4, range: 3.6, tilt: 20 }],
      [S(26), { lon: 10, lat: 20, range: 4.0, tilt: 8 }], [S(IX.teaser), { lon: 30, lat: 30, range: 3.4, tilt: 8 }],
      [S(IX.teaser + 1), { lon: 50.5, lat: 42.5, range: .95, tilt: 26 }], [G.END, { lon: 51, lat: 43.3, range: .85, tilt: 30 }],
    ];
    const cam = T => camTrack(K, T);
    // ------------------------------------------------ globe look
    function globe(T, c) {
      const d = Math.max(win2(T, WT(6, -4) - .4, E(15) + .4, .9, .9), 0);
      G.globeMat.uniforms.dark.value = .93 * d; G.globeMat.uniforms.ocean.value.set(.015, .05, .16 + .05 * win2(T, S(8), E(8) + .4, .5, .5));
    }
    const RIDGE = G.chaikin([[-18, 64], [-30, 58], [-29, 52], [-37, 45], [-43, 35], [-45, 25], [-46, 15], [-40, 8], [-25, 2], [-14, -5], [-13, -15], [-14, -25], [-14, -35], [-16, -45], [-12, -52]], 2);
    const CASP = SH.l_caspian.map(r => G.dens(r, .2));
    function map(T, c) {
      // hook: Africa and South America lit, South America snaps in
      const hk = win2(T, S(1) - .1, S(3) + 1.4, .5, .6);
      if (hk > 0) continents(hookU(T), 0, hk, C.sand, { only: SOLO, colOf: k => k === 'SAM' ? C.warm : k === 'AFR' ? C.sand : 'rgba(0,0,0,0)', fillA: .38, glow: 20, rim: 'rgba(255,240,200,.0)' });
      if (hk > 0) for (const k of ['SAM', 'AFR']) { const ct = CONT.find(x => x.k === k), f = place3(ct, k === 'SAM' ? hookU(T) : 0, 0);
        ctx.save(); ctx.globalAlpha = hk; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.shadowColor = C.warm; ctx.shadowBlur = 16; ctx.beginPath();
        for (const r of ct.pts) { r.forEach((p, i) => { const q = f(p), s = P(q[0], q[1], true); if (i) ctx.lineTo(s[0], s[1]); else ctx.moveTo(s[0], s[1]); }); ctx.closePath(); } ctx.stroke(); ctx.restore(); }
      // Pangea and the drift
      const pa = win2(T, WT(6, -4) - .4, E(15) + .5, .6, .8);
      if (pa > 0) {
        const u = pangeaU(T), sp = splitU(T), gold = u * (1 - sp);
        continents(u, sp, pa, C.sand, { colOf: k => mixHex2(sp > 0 ? (LAUR.includes(k) ? '#e9c46a' : '#f4a261') : C.sand, C.gold, gold) });
        const pc = centroidAt('AFR', 0, 0);
        mapPill([pc[0] - 8, pc[1] + 8], L.pangea, win2(T, S(7) + .3, S(12) + .2), { color: C.gold, size: 44, dy: 0 });
        // Panthalassa: a deep blue ring round the supercontinent
        const pr = win2(T, S(8) - .1, E(10) + .3, .5, .5);
        if (pr > 0) { for (let i = 0; i < 3; i++) G.ring([12, 2], 7200 + i * 900 + 200 * Math.sin(T * 2 + i), '#3a7bd5', pr * (.65 - i * .18), 6 - i);
          mapPill([-150, 0], L.panth, pr, { color: C.cold, size: 42, dy: 0 }); }
        // the crack
        const ck = win2(T, S(12) + .8, E(14) + .2, .4, .5);
        if (ck > 0) { const crack = [[-95, 20], [-60, 25], [-30, 27], [-12, 32], [8, 36], [30, 37], [55, 33]].map(q => [q[0], q[1]]);
          const pts = G.chaikin(crack, 2).map((q, i) => [q[0], q[1] + 1.4 * Math.sin(i * 1.7)]);
          dashPts(pts, easeIO(seg(T, S(12) + .8, S(12) + 2.2)), ck * (1 - sp), C.warn, 9, [1, 0]);
        }
        mapPill(centroidAt('EUR', u, sp).map((x, i) => i ? x - 6 : x - 40), L.lav, win2(T, S(13) - .1, E(14) + .6), { color: '#e9c46a', size: 42, dy: 0 });
        mapPill(centroidAt('AFR', u, sp).map((x, i) => i ? x - 8 : x + 4), L.gon, win2(T, S(14) - .1, S(15) + .6), { color: '#f4a261', size: 42, dy: 0 });
      }
      // proof: the mesosaurus on both coasts
      const mz = win2(T, S(17) - .1, S(20) + 1.6, .5, .6);
      if (mz > 0) {
        continents(mesoU(T), 0, mz * .9, C.sand, { only: SOLO, colOf: k => k === 'SAM' ? C.warm : k === 'AFR' ? C.sand : 'rgba(0,0,0,0)', fillA: .32, glow: 10, rim: 'rgba(255,240,200,.5)' });
        const ct = CONT.find(x => x.k === 'SAM'), f = place3(ct, mesoU(T), 0), br = f(V(-48, -24)), sa = [20, -29];
        place(P(br[0], br[1]), C.key, ap(T, WT(17, 0), .4) * mz, 9, 50); place(P(sa[0], sa[1]), C.key, ap(T, WT(17, 3), .4) * mz, 9, 50);
        mapPill(br, L.brazil, ap(T, WT(17, 0), .4) * mz, { color: C.key, size: 34, dy: 60 }); mapPill(sa, L.safr, ap(T, WT(17, 3), .4) * mz, { color: C.key, size: 34, dy: 60 });
        const dl = win2(T, WT(17, 4), S(19), .4, .4); dashPts(arrowPath(br, sa, -.08, 50), easeIO(seg(T, WT(17, 4), WT(17, 4) + 1)), dl * mz, '#fff', 6);
        const mid = [(br[0] + sa[0]) / 2, (br[1] + sa[1]) / 2 + 2]; mapPill(mid, L.km, dl * mz * ap(T, WT(17, 4) + .8, .4), { color: C.cold, size: 32, dy: -50 });
        const ms = win2(T, WT(17, -1) - .2, S(20), .4, .4); if (ms > 0) { const p = P(mid[0], mid[1] + 9); meso(p[0], p[1] - 40, 1.1, ms, T); }
      }
      // not proven
      const np = win2(T, S(20) + .2, S(22) + .2, .4, .4);
      if (np > 0) { bigMark(W / 2, 760, '?', np, C.warn, T); plate(L.notProved, W / 2, 960, 56, np * ap(T, S(21) - .2, .3), { pop: 1, fill: 'rgba(0,0,0,0)', color: C.warn, stroke: C.warn, ls: 6 }); }
      // Greenland 1930
      const gr = win2(T, S(22) + .3, S(23) + .3, .4, .4);
      if (gr > 0) { const q = [-40, 71], p = P(q[0], q[1]); if (p[2]) { ctx.save(); ctx.globalAlpha = gr; ctx.translate(p[0], p[1]); ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = '#000'; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.moveTo(0, -46); ctx.lineTo(0, 40); ctx.moveTo(-26, -18); ctx.lineTo(26, -18); ctx.stroke(); ctx.restore(); }
        mapPill(q, L.grl, gr, { color: '#fff', size: 38, dy: 90 }); }
      // the ridge and the spreading floor
      const rg = win2(T, S(23) + .4, S(24) + .2, .5, .5);
      if (rg > 0) { dashPts(RIDGE, easeIO(seg(T, S(23) + .2, S(23) + 1.0)), rg, C.warn, 8, [1, 0]);
        for (let i = 0; i < 7; i++) { const q = G.ptAlong(RIDGE, .1 + i * .13), ph = ((T - S(23)) * .5 + i * .3) % 1;
          arrow(arrowPath([q[0] - 1, q[1]], [q[0] - 9, q[1]], 0, 10), ph, '#fff', rg * (1 - ph) * .9, 5); arrow(arrowPath([q[0] + 1, q[1]], [q[0] + 9, q[1]], 0, 10), ph, '#fff', rg * (1 - ph) * .9, 5); }
        mapPill(G.ptAlong(RIDGE, .55), L.ridge, rg * ap(T, S(23) + 1.2, .4), { color: C.warn, size: 32, dy: -70 }); }
      // teaser: the Caspian, its shore creeping back
      const cs = win2(T, S(IX.teaser + 1) - .5, G.END, .6, .1);
      if (cs > 0) { const sh = easeIO(seg(T, S(IX.teaser + 1), S(IX.fin)));
        ctx.save(); ctx.globalAlpha = cs; G.pathRings(ctx, CASP, true); ctx.strokeStyle = C.cold; ctx.lineWidth = 3; ctx.shadowColor = C.cold; ctx.shadowBlur = 16; ctx.stroke();
        ctx.clip(); ctx.fillStyle = 'rgba(160,150,135,.75)'; const n = P(50, 47.2), s = P(50, 47.2 - 2.3 * sh); ctx.fillRect(0, 0, W, Math.max(s[1], 0)); ctx.restore();
        mapPill([51, 42], L.caspian, cs, { color: C.cold, size: 40, dy: 0 }); }
    }
    function mixHex2(a, b, t) { const h = x => x.startsWith('#') ? x : '#ffffff'; return G.mixHex(h(a), h(b), clamp(t)); }
    // the mesosaurus: a slim swimming reptile silhouette
    function meso(x, y, s, a, T) {
      ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
      card(0, 0, 330, 150, 1, rgba(C.key, .6));
      ctx.fillStyle = C.key; ctx.beginPath(); const wv = k => 6 * Math.sin(T * 5 + k);
      ctx.moveTo(-130, 10 + wv(0)); ctx.quadraticCurveTo(-80, -8 + wv(.5), -30, -12); ctx.quadraticCurveTo(30, -22, 70, -8); ctx.quadraticCurveTo(110, -6, 135, -2);
      ctx.lineTo(135, 3); ctx.quadraticCurveTo(100, 8, 70, 10); ctx.quadraticCurveTo(20, 18, -30, 10); ctx.quadraticCurveTo(-80, 12 + wv(.5), -130, 14 + wv(0)); ctx.closePath(); ctx.fill();
      ctx.lineWidth = 6; ctx.strokeStyle = C.key; ctx.lineCap = 'round';
      for (const [px, d] of [[-10, 1], [40, 1]]) { ctx.beginPath(); ctx.moveTo(px, 8); ctx.lineTo(px - 14, 30 + 4 * Math.sin(T * 6 + px)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(px, -10); ctx.lineTo(px - 14, -30 - 4 * Math.sin(T * 6 + px)); ctx.stroke(); }
      txt(L.meso, 0, 62, { size: 30, weight: 800, color: '#fff', shadow: 0 });
      ctx.restore();
    }
    // a silhouette card for Wegener (no photo: a drawn outline, marked as a silhouette)
    function wcard(x, y, k, T, stamps) {
      if (k <= 0) return; const w = 440, h = 520, s = lerp(.86, 1, easeBack(k));
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= clamp(k * 1.6);
      ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 50; rr(ctx, -w / 2, -h / 2, w, h + 140, 28); ctx.fillStyle = C.card; ctx.fill(); ctx.shadowColor = 'transparent';
      ctx.save(); rr(ctx, -w / 2, -h / 2, w, h, [28, 28, 0, 0]); ctx.clip();
      const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#2b2f6e'); g.addColorStop(1, '#0c0838'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.fillStyle = '#05031a';                                          // head, ears, collar and coat
      ctx.beginPath(); ctx.ellipse(0, -40, 92, 112, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-200, 260); ctx.quadraticCurveTo(-190, 90, -70, 70); ctx.lineTo(70, 70); ctx.quadraticCurveTo(190, 90, 200, 260); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.beginPath(); ctx.moveTo(-30, 72); ctx.lineTo(0, 150); ctx.lineTo(30, 72); ctx.closePath(); ctx.fill();
      ctx.restore();
      rr(ctx, -w / 2, -h / 2, w, h + 140, 28); ctx.strokeStyle = rgba(C.acc, .8); ctx.lineWidth = 4; ctx.stroke();
      txt('1912', w / 2 - 70, -h / 2 + 60, { size: 40, weight: 900, fam: 'IT', color: C.acc, shadow: 0 });
      txt(L.wName, 0, h / 2 + 62, { size: 50, weight: 800, fam: 'IT', shadow: 0 }); txt(L.wSub, 0, h / 2 + 112, { size: 32, weight: 600, color: C.acc, shadow: 0 });
      font2(24); const bw = 120; ctx.fillStyle = 'rgba(0,0,0,.5)'; rr(ctx, -w / 2 + 18, -h / 2 + 18, bw, 40, 20); ctx.fill(); txt(L.silh, -w / 2 + 18 + bw / 2, -h / 2 + 46, { size: 22, weight: 700, color: 'rgba(255,255,255,.85)', shadow: 0 });
      stamps.forEach(([t0, ang, dx, dy]) => { const a = seg(T, t0, t0 + .12); if (a <= 0) return; const sc = lerp(1.8, 1, easeOut(seg(T, t0, t0 + .18)));
        ctx.save(); ctx.translate(dx, dy); ctx.rotate(ang); ctx.scale(sc, sc); ctx.globalAlpha *= a * .92; ctx.strokeStyle = C.warn; ctx.lineWidth = 7; rr(ctx, -170, -48, 340, 96, 12); ctx.stroke();
        txt(L.stamp, 0, 20, { size: 60, weight: 900, fam: 'IT', color: C.warn, shadow: 0, ls: 4 }); ctx.restore(); });
      ctx.restore();
    }
    const font2 = s => G.font(ctx, s, 700);
    function hud(T) {
      wcard(W / 2, 760, win2(T, S(2) - .2, S(3) + .1, .4, .3), T, [[WT(2, -2), -.18, -10, -150], [WT(2, -1), .14, 20, 40], [WT(2, -1) + .35, -.08, 0, 230]]);
      wcard(W / 2, 760, win2(T, S(6) - .1, WT(6, -5), .4, .3), T, []);
      const cy = 530;
      const c1 = win2(T, S(7) + .2, S(9) - .1, .4, .3); if (c1 > 0) { G.datePlate('−250' + L.my, c1, cy, C.gold, 64); }
      const c2 = win2(T, S(12) + .2, S(15), .4, .3); if (c2 > 0) G.datePlate('−200' + L.my, c2, cy, C.warn, 64);
      const c3 = win2(T, S(15), S(16) - .1, .3, .3); if (c3 > 0) { const v = Math.round(200 * (1 - easeIO(seg(T, S(15) + .2, E(15) + .3)))); G.datePlate((v ? '−' + v : '0') + L.my, c3, cy, v ? C.warn : C.key, 64); }
    }
    return { L, keys, cam, globe, map, hud, rowsAt: [[27, 0], [28, 0], [28, 3], [29, 0]] };
  }
};
