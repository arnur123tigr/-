// Episode 12: «Каспий тартылып жатыр / Каспий мелеет»
export default {
  teaser: 2,
  build(G) {
    const { ctx, W, H, KK, C, SH, S, E, WT, IX, P, clamp, lerp, seg, ease, easeOut, easeIO, easeBack, ap, win2, txt, line, pill, mapPill, plate, card, rr, glowDot, place,
      dashPts, arrowPath, arrow, camTrack, rgba, hash, RAD, pathRings, town } = G;
    const L = KK ? {
      hook: '−2 МЕТР', title: 'Каспий\nтартылып жатыр', sub: 'теңіз деңгейі', word: ['АҒЫНСЫЗ', '= мұхитқа ақпайды'],
      rows: [['Каспий', 'әлемдегі ең үлкен ағынсыз көл'], ['Деңгейі', '≈ −28 м'], ['Еділ', '≈ 80% су'], ['Каспий итбалығы', 'эндемик']],
      nextT: 'Шөлден\nмұзға дейін', inflow: 'келеді', evap: 'буланады', volga: 'Еділ', ural: 'Жайық', north: 'солтүстік', south: 'оңтүстік', avg: 'орташа ≈ 5 м',
      deep: '≈ 1 000 м', level: 'Каспий деңгейі, м', min77: '1977 · рекорд', cycle: 'цикл?', forever: 'біржола ма?', seal: 'Каспий итбалығы', ocean: '0 м — мұхит', casp: '≈ −28 м — Каспий',
      atyrau: 'Атырау', aktau: 'Ақтау', lake: 'ең үлкен көл', m1: '−1 м', km: 'ондаған км', almaty: 'Іле Алатауы' }
    : {
      hook: '−2 МЕТРА', title: 'Каспий\nмелеет', sub: 'уровень моря', word: ['БЕССТОЧНОЕ', '= нет стока в океан'],
      rows: [['Каспий', 'крупнейшее бессточное озеро'], ['Уровень', '≈ −28 м'], ['Волга', '≈ 80% притока'], ['Тюлень', 'эндемик']],
      nextT: 'От пустыни\nдо ледников', inflow: 'приток', evap: 'испарение', volga: 'Волга', ural: 'Жайык', north: 'север', south: 'юг', avg: 'средняя ≈ 5 м',
      deep: '≈ 1 000 м', level: 'Уровень Каспия, м', min77: '1977 · рекорд', cycle: 'цикл?', forever: 'навсегда?', seal: 'Каспийский тюлень', ocean: '0 м — океан', casp: '≈ −28 м — Каспий',
      atyrau: 'Атырау', aktau: 'Актау', lake: 'самое большое озеро', m1: '−1 м', km: 'десятки км', almaty: 'Заилийский Алатау' };
    const keys = KK ? { g: ['каспий', 'еділ', 'ағынсыз', 'итбалық', 'эндемик', 'көл'], r: ['шегін', 'түсті', 'тартыл', 'азай', 'төмен'], o: ['буланады', 'жылынды', 'климат'], b: ['мұхит', 'су', 'теңіз', 'мұз'] }
      : { g: ['каспий', 'волг', 'бессточн', 'тюлен', 'эндемик', 'озеро'], r: ['отступил', 'упал', 'мелеет', 'мелел', 'меньше', 'ниже'], o: ['испаря', 'потеплел', 'климат'], b: ['океан', 'вод', 'море', 'моря', 'льда'] };
    const CASP = SH.l_caspian.map(r => G.dens(r, .08));
    const CEN = [50.6, 44.2];
    // the shrunken sea: northern (shallow) shore pulled south-east toward the deep part; k = 0..1 retreat
    const shrink = (k) => CASP.map(r => r.map(q => { const w = clamp((q[1] - 44.6) / 2.4) ** 1.2 * k; return [lerp(q[0], CEN[0] + (q[0] - CEN[0]) * .75, w), lerp(q[1], CEN[1] + (q[1] - CEN[1]) * .55, w)]; }));
    function sea(k, a, col = '#2ec4b6') {
      if (a <= .004) return;
      ctx.save(); ctx.globalAlpha = a;
      pathRings(ctx, CASP, true); ctx.fillStyle = 'rgba(150,140,120,.8)'; ctx.fill();         // exposed sea floor
      ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(232,80,47,.45)'; ctx.lineWidth = 3; for (let i = -60; i < 60; i++) { ctx.beginPath(); ctx.moveTo(i * 26, 0); ctx.lineTo(i * 26 + 900, H); ctx.stroke(); } ctx.restore();
      pathRings(ctx, shrink(k), true); ctx.fillStyle = rgba(col, .78); ctx.shadowColor = col; ctx.shadowBlur = 20; ctx.fill(); ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(230,255,250,.9)'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.restore();
    }
    const VOLGA = SH.rv_volga.slice().sort((a, b) => b.length - a.length);
    function river(rs, a, col, w = 5, u = 1) {
      if (a <= .004) return; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 16;
      for (const r of rs) { const n = Math.max(2, Math.round(r.length * clamp(u))); ctx.beginPath(); r.slice(0, n).forEach((q, i) => { const p = P(q[0], q[1]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }
      ctx.restore();
    }
    // Volga lines run from the source down to the delta? orient each polyline so it ends in the south
    const VOL = SH.rv_volga.map(r => r[0][1] < r[r.length - 1][1] ? r.slice().reverse() : r).sort((a, b) => Math.max(...b.map(q => q[1])) - Math.max(...a.map(q => q[1])));
    const URAL = SH.rv_ural.map(r => r[0][1] < r[r.length - 1][1] ? r.slice().reverse() : r);
    const K = [
      [0, { lon: 50.2, lat: 45.6, range: .75, tilt: 30 }], [S(1), { lon: 50.0, lat: 45.8, range: .55, tilt: 36 }],
      [S(2) + .4, { lon: 51.0, lat: 43.0, range: 1.5, tilt: 14 }], [S(4), { lon: 50.8, lat: 42.6, range: 1.6, tilt: 10 }],
      [S(6) + .4, { lon: 52, lat: 40, range: 3.2, tilt: 6 }], [S(7) + .3, { lon: 51.0, lat: 43.0, range: 1.55, tilt: 12 }],
      [S(8) + .4, { lon: 47.5, lat: 50.5, range: 2.6, tilt: 10 }], [E(8), { lon: 48, lat: 50, range: 2.5, tilt: 10 }],
      [E(10), { lon: 50.5, lat: 43, range: 1.6, tilt: 12 }], [S(12) + .4, { lon: 50.5, lat: 45.5, range: .8, tilt: 30 }],
      [E(14), { lon: 50.3, lat: 45.6, range: .72, tilt: 34, head: -8 }], [S(17), { lon: 50.6, lat: 43.5, range: 1.5, tilt: 14 }],
      [S(18) + .3, { lon: 47.5, lat: 50, range: 2.4, tilt: 10 }], [S(20), { lon: 51, lat: 43, range: 1.5, tilt: 12 }],
      [S(24) + .3, { lon: 50.0, lat: 45.6, range: .65, tilt: 30 }], [E(25), { lon: 50.3, lat: 45.4, range: .7, tilt: 30 }],
      [S(29), { lon: 51, lat: 42.5, range: 1.7, tilt: 10 }], [S(IX.teaser), { lon: 52, lat: 42.5, range: 1.8, tilt: 10 }],
      [S(IX.next), { lon: 76.9, lat: 43.3, range: 1.0, tilt: 30 }], [G.END, { lon: 77.1, lat: 43.2, range: .8, tilt: 36 }],
    ];
    const cam = T => camTrack(K, T);
    // how far the sea has retreated at time T
    const retreat = T => Math.max(.25 * easeIO(seg(T, .3, 3.2)) * (1 - easeIO(seg(T, S(4), S(5)))),
      .55 * easeIO(seg(T, WT(14, 3), E(14))) * (1 - easeIO(seg(T, S(15) + 2, S(16)))), .35 * easeIO(seg(T, S(15), E(15))) * (1 - easeIO(seg(T, S(19), S(20)))));
    function globe(T) { G.globeMat.uniforms.expo.value = .85; }
    function map(T) {
      sea(retreat(T), win2(T, 0, S(IX.teaser + 1), .3, .8));
      // boat on the dry bottom
      const bt = win2(T, S(1) - .1, S(2) + .3, .4, .4); if (bt > 0) { const p = P(50.6, 46.2); if (p[2]) boat(p[0], p[1], 1, bt, T); }
      town([51.92, 47.1], L.atyrau, win2(T, S(2) + .2, S(4) + .2), C.acc, { size: 34, dy: -56 }); town([51.2, 43.65], L.aktau, win2(T, S(2) + .5, S(4) + .2), C.acc, { size: 34, dy: -56 });
      // the biggest lake; no river leaves it for the ocean
      const lk = win2(T, S(5) - .1, S(7) + .3, .4, .4);
      if (lk > 0) { ctx.save(); ctx.globalAlpha = lk; pathRings(ctx, CASP, true); ctx.strokeStyle = C.key; ctx.lineWidth = 5; ctx.shadowColor = C.key; ctx.shadowBlur = 26; ctx.stroke(); ctx.restore();
        mapPill([51.3, 40.2], L.lake, lk * ap(T, S(5) + .3, .4), { color: C.key, size: 36, dy: 0 }); }
      const ox = win2(T, S(6) - .1, S(7) + .2, .4, .4);
      if (ox > 0) [[[48, 45], [36, 47]], [[47.5, 39], [38, 30]], [[54, 38], [62, 26]], [[53, 46], [60, 56]]].forEach(([a, b], i) => {
        const u = easeOut(seg(T, S(6) + i * .15, S(6) + .9 + i * .15)); arrow(arrowPath(a, b, .1, 30), u, C.cold, ox * .9, 7);
        if (u > .7) { const m = G.ptAlong(arrowPath(a, b, .1, 30), .6), p = P(m[0], m[1]); if (p[2]) xmark(p[0], p[1], ox * ap(T, S(6) + .8 + i * .15, .2)); } });
      // the Volga brings 4/5 of the water
      const vg = win2(T, S(8) - .2, S(9) + .2, .4, .5); river(VOL, vg, C.cold, 6, easeIO(seg(T, S(8), S(8) + 2.2)));
      if (vg > 0) { river(URAL, vg * .7, C.cold, 3.5, 1); mapPill([47.0, 51.8], L.volga + ' ≈ 80%', vg * ap(T, WT(8, -1), .4), { color: C.cold, size: 40, dy: 0 }); mapPill([52.5, 50.2], L.ural, vg * .9 * ap(T, WT(8, -1) + .3, .4), { color: C.cold, size: 30, dy: 0 }); }
      const vd = win2(T, S(18) - .1, S(19) + .1, .3, .4); river(VOL, vd * .45, '#5c7a99', 6, 1);
      if (vd > 0) mapPill([47.0, 51.8], L.volga + ' ↓', vd, { color: '#9fb4c8', size: 38, dy: 0 });
      // the shore runs away: −1 m, tens of km
      const sh = win2(T, WT(14, 3) - .2, S(15) + .4, .3, .4);
      if (sh > 0) { const a = [49.4, 46.6], b = [50.0, 45.4]; arrow(arrowPath(a, b, 0, 20), easeOut(seg(T, WT(14, 3), WT(14, 3) + 1)), C.warn, sh, 8); mapPill(a, L.km, sh, { color: C.warn, size: 34, dy: -50 }); }
      // evaporation over the sea
      const ev = win2(T, S(17) - .1, S(18) + .1, .4, .4);
      if (ev > 0) for (let i = 0; i < 9; i++) { const q = [48.5 + (i % 3) * 2.2, 39.5 + Math.floor(i / 3) * 2.4], p = P(q[0], q[1]); if (!p[2]) continue; wave(p[0], p[1] - ((T * 40 + i * 30) % 90), ev * (1 - ((T * 40 + i * 30) % 90) / 90)); }
      if (ev > 0) mapPill([51.5, 37.6], L.evap, ev, { color: C.warm, size: 36, dy: 0 });
      // the seal and its shrinking ice
      const sl = win2(T, S(24) - .1, S(26) + .1, .4, .4);
      if (sl > 0) { const p = P(50.2, 46.0); if (p[2]) { const k = 1 - .45 * easeIO(seg(T, S(25), E(25))); ice(p[0], p[1] + 30, k, sl); seal(p[0], p[1] + 8, sl, T); }
        mapPill([50.2, 46.0], L.seal, sl, { color: C.key, size: 34, dy: -110 }); }
      // teaser: east to the Alatau
      const tz = win2(T, S(IX.next) - .4, G.END, .5, .1); if (tz > 0) mapPill([77.0, 43.05], L.almaty, tz, { color: '#fff', size: 36, dy: -60 });
    }
    function xmark(x, y, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = C.warn; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.shadowColor = '#000'; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.moveTo(x - 22, y - 22); ctx.lineTo(x + 22, y + 22); ctx.moveTo(x + 22, y - 22); ctx.lineTo(x - 22, y + 22); ctx.stroke(); ctx.restore(); }
    function wave(x, y, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = C.warm; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = C.warm; ctx.shadowBlur = 10;
      ctx.beginPath(); for (let i = 0; i <= 12; i++) { const yy = y - i * 4; const xx = x + 8 * Math.sin(i * .9); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore(); }
    function boat(x, y, s, a, T) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(-.12); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 12;
      ctx.fillStyle = '#e9e1cf'; ctx.beginPath(); ctx.moveTo(-70, -10); ctx.lineTo(70, -10); ctx.lineTo(45, 18); ctx.lineTo(-48, 18); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#b5523b'; ctx.fillRect(-70, -16, 140, 7); ctx.strokeStyle = '#e9e1cf'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-5, -10); ctx.lineTo(-5, -80); ctx.stroke(); ctx.restore(); }
    function ice(x, y, k, a) { ctx.save(); ctx.globalAlpha = a * .95; ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#eaf6ff'; ctx.shadowColor = '#bfe6ff'; ctx.shadowBlur = 20;
      ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(-80, -26); ctx.lineTo(40, -30); ctx.lineTo(118, -8); ctx.lineTo(90, 22); ctx.lineTo(-60, 26); ctx.closePath(); ctx.fill(); ctx.restore(); }
    function seal(x, y, a, T) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.fillStyle = '#6b6f7a'; ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.ellipse(0, 0, 52, 20, -.05, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(46, -14 + 2 * Math.sin(T * 3), 17, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-48, 0); ctx.lineTo(-74, -12); ctx.lineTo(-72, 12); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(54, -18 + 2 * Math.sin(T * 3), 3, 0, 7); ctx.fill(); ctx.restore(); }
    // ---------------------------------------------------- panels
    const LEV = [[1930, -26.0], [1940, -27.0], [1950, -27.9], [1960, -28.3], [1970, -28.4], [1977, -29.0], [1985, -27.9], [1995, -26.6], [2005, -27.1], [2015, -27.9], [2025, -28.8]];
    function chart(a, T, u0, u1, mode) {
      if (a <= 0) return; const x0 = 120, y0 = 1010, w = 840, h = 330;
      card(W / 2, y0 + h / 2 - 20, w + 100, h + 150, a, rgba(C.acc, .5));
      ctx.save(); ctx.globalAlpha = a;
      txt(L.level, x0, y0 - 6, { size: 30, weight: 700, color: C.acc, align: 'left', shadow: 0 });
      const X = yr => x0 + (yr - 1930) / 95 * w, Y = v => y0 + 30 + (-26 - v) / 3.2 * (h - 40);
      ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.lineWidth = 1.5; for (const v of [-26, -27, -28, -29]) { ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x0 + w, Y(v)); ctx.stroke(); txt(String(v), x0 - 12, Y(v) + 9, { size: 22, weight: 600, color: 'rgba(255,255,255,.55)', align: 'right', shadow: 0 }); }
      for (const yr of [1930, 1960, 1995, 2025]) txt(String(yr), X(yr), y0 + h + 16, { size: 22, weight: 600, color: 'rgba(255,255,255,.6)', shadow: 0 });
      // line up to the visible year
      const yv = lerp(u0, u1, 1); ctx.strokeStyle = '#2ec4b6'; ctx.lineWidth = 6; ctx.lineJoin = ctx.lineCap = 'round'; ctx.shadowColor = '#2ec4b6'; ctx.shadowBlur = 12; ctx.beginPath();
      let last = null;
      for (let i = 0; i < LEV.length; i++) { const [yr, v] = LEV[i]; if (yr > yv) { if (i) { const [y1, v1] = LEV[i - 1], t = (yv - y1) / (yr - y1); last = [X(yv), Y(lerp(v1, v, t))]; ctx.lineTo(...last); } break; } last = [X(yr), Y(v)]; i ? ctx.lineTo(...last) : ctx.moveTo(...last); }
      ctx.stroke(); ctx.shadowBlur = 0;
      if (last) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(last[0], last[1], 9, 0, 7); ctx.fill(); }
      if (mode === 'drop' && yv > 1996) { const k = seg(yv, 1996, 2025); ctx.strokeStyle = C.warn; ctx.lineWidth = 4; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(X(1995), Y(-26.6)); ctx.lineTo(X(2025), Y(-26.6)); ctx.stroke(); ctx.setLineDash([]);
        txt('≈ −2 м', X(2016), Y(-27.6), { size: 40, weight: 900, fam: 'IT', color: C.warn, alpha: k, shadow: 0 }); txt('1995', X(1995), Y(-26.6) - 18, { size: 26, weight: 800, color: '#fff', alpha: k, shadow: 0 }); }
      if (mode === 'hist') { const k = seg(yv, 1977, 1980); if (k > 0) { ctx.fillStyle = C.warn; ctx.beginPath(); ctx.arc(X(1977), Y(-29), 11, 0, 7); ctx.fill(); txt(L.min77, X(1977) + 10, Y(-29) + 44, { size: 28, weight: 800, color: C.warn, alpha: k, shadow: 0 }); } }
      ctx.restore();
    }
    function section(a, T) {             // the sea cut from north to south
      if (a <= 0) return; const x0 = 110, y0 = 1000, w = 860, h = 300;
      card(W / 2, y0 + h / 2, w + 80, h + 120, a, rgba(C.acc, .5));
      ctx.save(); ctx.globalAlpha = a;
      const drop = 12 * easeIO(seg(T, WT(14, 3), WT(14, 3) + 1.2)), sl = y0 + 40 + drop;
      const bed = u => y0 + 40 + (u < .45 ? 8 + u * 30 : u < .6 ? 22 + (u - .45) * 900 : 160 + 80 * Math.sin((u - .6) * 6)), X = u => x0 + u * w;
      ctx.beginPath(); ctx.moveTo(X(0), y0 + 40); for (let i = 0; i <= 100; i++) ctx.lineTo(X(i / 100), Math.max(sl, Math.min(bed(i / 100), y0 + h))); ctx.lineTo(X(1), sl);
      ctx.lineTo(X(0), sl); ctx.closePath(); ctx.fillStyle = 'rgba(46,196,182,.75)'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(X(0), y0 + h); for (let i = 0; i <= 100; i++) ctx.lineTo(X(i / 100), Math.min(bed(i / 100), y0 + h)); ctx.lineTo(X(1), y0 + h); ctx.closePath(); ctx.fillStyle = '#8a7a5c'; ctx.fill();
      // the dry strip in the north once the level drops
      if (drop > 0) { let u = 0; while (u < .45 && bed(u) < sl) u += .005; ctx.fillStyle = C.warn; ctx.fillRect(X(0), y0 + 34, X(u) - X(0), 6); txt(L.km, X(u / 2), y0 + 24, { size: 28, weight: 800, color: C.warn, shadow: 0 }); txt(L.m1, X(.97), sl + 6, { size: 26, weight: 800, color: '#fff', align: 'right', shadow: 0 }); }
      txt(L.north, X(.02), y0 + h + 40, { size: 26, weight: 700, color: 'rgba(255,255,255,.7)', align: 'left', shadow: 0 }); txt(L.south, X(.98), y0 + h + 40, { size: 26, weight: 700, color: 'rgba(255,255,255,.7)', align: 'right', shadow: 0 });
      txt(L.avg, X(.2), y0 + 110, { size: 30, weight: 800, color: '#fff', alpha: ap(T, S(13), .4), shadow: 0 }); txt(L.deep, X(.8), y0 + 250, { size: 32, weight: 800, color: '#fff', shadow: 0 });
      ctx.restore();
    }
    function scales(a, T) {
      if (a <= 0) return; const cx = W / 2, cy = 1060, tilt = .12 * Math.sin(T * 1.4) * (1 - seg(T, S(8) - .3, S(8)));
      card(cx, cy + 20, 900, 300, a, rgba(C.acc, .5));
      ctx.save(); ctx.globalAlpha = a; ctx.translate(cx, cy); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 100); ctx.lineTo(0, -40); ctx.stroke(); ctx.rotate(tilt); ctx.beginPath(); ctx.moveTo(-300, -40); ctx.lineTo(300, -40); ctx.stroke();
      for (const [sx, col, lab] of [[-300, C.cold, L.inflow], [300, C.warm, L.evap]]) { ctx.save(); ctx.translate(sx, -40); ctx.rotate(-tilt); ctx.beginPath(); ctx.moveTo(-90, 60); ctx.lineTo(90, 60); ctx.strokeStyle = col; ctx.stroke();
        txt(lab, 0, 120, { size: 40, weight: 800, color: col, shadow: 0 });
        for (let i = 0; i < 3; i++) { const x = -50 + i * 50; if (col === C.cold) { ctx.beginPath(); ctx.moveTo(x, -10); ctx.lineTo(x, 44); ctx.moveTo(x - 12, 30); ctx.lineTo(x, 44); ctx.lineTo(x + 12, 30); ctx.stroke(); }
          else { ctx.beginPath(); for (let k = 0; k <= 10; k++) { const yy = 44 - k * 5; ctx.lineTo(x + 7 * Math.sin(k + T * 4), yy); } ctx.stroke(); } }
        ctx.restore(); }
      ctx.restore();
    }
    function ruler(a, T) {
      if (a <= 0) return; card(W / 2, 1060, 760, 360, a, rgba(C.acc, .5)); ctx.save(); ctx.globalAlpha = a;
      const x = W / 2 - 230, yA = 950, yB = 950 + 200 * easeOut(seg(T, S(29) + .3, S(29) + 1.6));
      ctx.strokeStyle = C.cold; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - 60, yA); ctx.lineTo(x + 520, yA); ctx.stroke();
      ctx.strokeStyle = '#2ec4b6'; ctx.beginPath(); ctx.moveTo(x - 60, yB); ctx.lineTo(x + 520, yB); ctx.stroke();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 220, yA); ctx.lineTo(x + 220, yB); ctx.stroke();
      txt(L.ocean, x + 240, yA - 18, { size: 34, weight: 800, color: C.cold, align: 'left', shadow: 0 }); txt(L.casp, x + 240, yB + 50, { size: 34, weight: 800, color: '#2ec4b6', align: 'left', shadow: 0 });
      ctx.restore();
    }
    function hud(T) {
      scales(win2(T, S(7) - .1, S(9) - .1, .4, .3), T);
      section(win2(T, S(12) - .1, S(15) - .05, .4, .3), T);
      const c1 = win2(T, S(15) - .05, S(16) + .1, .4, .3); chart(c1, T, 1930, lerp(1930, 2025, easeIO(seg(T, S(15) - .05, E(15)))), 'drop');
      const c2 = win2(T, S(20) - .1, S(24) - .1, .4, .3); chart(c2, T, 1930, lerp(1930, 2025, easeIO(seg(T, S(21), E(22)))), 'hist');
      const cq = win2(T, S(23), S(24) - .1, .3, .3); if (cq > 0) { pill(L.cycle, W / 2 - 200, 880, cq, { size: 42, color: C.key }); pill(L.forever, W / 2 + 200, 880, ap(T, WT(23, -2), .3) * cq, { size: 42, color: C.warn }); }
      ruler(win2(T, S(29) - .1, S(30) - .1, .4, .3), T);
    }
    return { L, keys, cam, globe, map, hud, rowsAt: [[31, 0], [32, 0], [33, 0], [34, 0]] };
  }
};
