// Episode 14: «Қазақстандықтар қайда тұрады / Где живут казахстанцы» (population distribution)
export default {
  teaser: 3,
  build(G) {
    const { ctx, W, H, KK, C, SH, S, E, WT, IX, P, clamp, lerp, seg, ease, easeOut, easeIO, easeBack, ap, win2, txt, line, pill, mapPill, plate, card, rr, glowDot, place,
      dashPts, arrowPath, arrow, camTrack, rgba, hash, RAD, pathRings, town } = G;
    const L = KK ? {
      hook: 'ОҢТҮСТІК', hook2: 'vs ОРТАЛЫҚ', hookSize: 140, title: 'Қазақстандықтар\nқайда тұрады', titleSize: 84, sub: 'халықтың орналасуы',
      word: ['УРБАНИЗАЦИЯ', '= қала халқының үлесі ≈ 60%'],
      rows: [['Орташа тығыздық', '≈ 7 адам/км²'], ['Ең көп халық', 'Түркістан облысы'], ['Миллионер қалалар', 'Алматы, Астана, Шымкент'], ['Урбанизация', '≈ 60%']],
      nextT: 'Үндістан Қытайды\nбасып озды', half: '≈ 1/2 халық', pop: '20+ млн адам', area: 'аумағы · 9-орын', dens: '1 км² ≈ 7 адам', avg: 'орташа',
      betpak: 'Бетпақдала', thousand: '1000+ жыл', turk: 'Түркістан обл.', ulyt: 'Ұлытау обл.', mln2: '2+ млн', one: '≈ 1 адам/км²',
      cities: { alm: 'Алматы', ast: 'Астана', shy: 'Шымкент', tur: 'Түркістан', tar: 'Тараз', sai: 'Сайрам' }, minus: '−', south: 'оңтүстік', center: 'орталық',
      india: 'Үндістан', china: 'Қытай' }
    : {
      hook: 'ЮГ', hook2: 'vs ЦЕНТР', hookSize: 170, title: 'Где живут\nказахстанцы', sub: 'размещение населения',
      word: ['УРБАНИЗАЦИЯ', '= доля горожан ≈ 60%'],
      rows: [['Средняя плотность', '≈ 7 чел/км²'], ['Больше всего людей', 'Туркестанская обл.'], ['Города-миллионники', 'Алматы, Астана, Шымкент'], ['Урбанизация', '≈ 60%']],
      nextT: 'Индия обогнала\nКитай', half: '≈ 1/2 населения', pop: '20+ млн человек', area: '9-е место по площади', dens: '1 км² ≈ 7 человек', avg: 'в среднем',
      betpak: 'Бетпак-Дала', thousand: '1000+ лет', turk: 'Туркестанская обл.', ulyt: 'Улытауская обл.', mln2: '2+ млн', one: '≈ 1 чел/км²',
      cities: { alm: 'Алматы', ast: 'Астана', shy: 'Шымкент', tur: 'Туркестан', tar: 'Тараз', sai: 'Сайрам' }, minus: '−', south: 'юг', center: 'центр',
      india: 'Индия', china: 'Китай' };
    const keys = KK ? { g: ['оңтүст', 'түркістан', 'алматы', 'астана', 'шымкент', 'урбаниз', 'қала', 'тараз', 'сайрам'], r: ['азай', 'шөл', 'қараңғы', 'аз,', 'аз.', 'ұлытау'], o: ['жылу', 'жылы', 'жарқыр', 'миллион'], b: ['су', 'өзен', 'солтүст'] }
      : { g: ['юг', 'туркестан', 'алматы', 'астана', 'шымкент', 'урбаниз', 'город', 'тараз', 'сайрам'], r: ['меньше', 'пустын', 'полупуст', 'чёрн', 'мало', 'улытау'], o: ['тепл', 'тёпл', 'сияет', 'миллион'], b: ['вод', 'рек', 'север'] };
    // ---------------------------------------------------------------- population dots
    const OBL = { 'Turkistan': 2150, 'Almaty': 2230, 'Jambyl': 1220, 'Kyzylorda': 840, 'Mangystau': 790, 'Atyrau': 700, 'West Kazakhstan': 690, 'Aktobe': 950, 'Kostanay': 830,
      'North Kazakhstan': 530, 'Akmola': 790, 'Pavlodar': 750, 'Karaganda': 1130, 'Ulytau': 220, 'East Kazakhstan': 1330 };
    const CITY = [[76.92, 43.25, 2230], [71.43, 51.13, 1450], [69.6, 42.32, 1250], [57.17, 50.28, 560], [73.1, 49.8, 500], [71.37, 42.9, 430], [82.6, 49.95, 330], [76.95, 52.29, 340],
      [51.92, 47.1, 300], [80.25, 50.41, 350], [65.5, 44.85, 330], [63.62, 53.22, 260], [51.37, 51.23, 250], [68.25, 43.3, 230], [69.15, 54.87, 220], [51.2, 43.65, 270],
      [72.96, 50.06, 180], [78.37, 45.0, 180], [69.4, 53.28, 160], [75.32, 51.72, 130], [63.12, 52.97, 130], [67.71, 47.8, 90], [74.98, 46.85, 70], [77.07, 43.87, 60],
      [52.8, 43.34, 160], [68.5, 43.52, 70], [69.17, 41.45, 50], [69.77, 42.3, 50], [70.2, 42.6, 40], [68.8, 41.75, 60], [74.5, 43.0, 40], [79.9, 44.2, 30], [78.5, 43.5, 30]];
    const inRings = (rings, x, y) => { let c = false; for (const r of rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
    const bbox = rings => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const r of rings) for (const [x, y] of r) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return [x0, x1, y0, y1]; };
    const KAZ = SH.c_KAZ, KB = bbox(KAZ);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.2832 * rnd());
    const DOTS = [];                 // {q:[lon,lat], u:[lon,lat] uniform start, b: brightness, s: south}
    const PER = 1 / 13;             // dots per 1000 people (rural)
    const SOUTH = new Set(['Turkistan', 'Almaty', 'Jambyl']);
    for (const [n, pop] of Object.entries(OBL)) {
      const rings = SH.kz_obl[n]; if (!rings) continue; const [x0, x1, y0, y1] = bbox(rings);
      const cityPop = CITY.filter(c => inRings(rings, c[0], c[1])).reduce((a, c) => a + c[2], 0);
      const rural = Math.max(pop - cityPop * .9, pop * .25); let k = Math.round(rural * PER), guard = 0;
      while (k > 0 && guard++ < 200000) {
        const x = lerp(x0, x1, rnd()), y = lerp(y0, y1, rnd()); if (!inRings(rings, x, y)) continue;
        // the southern oblasts crowd along the foothills (their southern edge)
        if (SOUTH.has(n) && rnd() > Math.pow(1 - (y - y0) / (y1 - y0), 2.2) + .04) continue;
        DOTS.push({ q: [x, y], b: .3 + .3 * rnd(), s: SOUTH.has(n) || n === 'Kyzylorda' }); k--;
      }
    }
    for (const [x, y, pop] of CITY) { const n = Math.round(pop * PER * 1.1), r = .05 + Math.sqrt(pop) / 420;
      for (let i = 0; i < n; i++) DOTS.push({ q: [x + gauss() * r * 1.4, y + gauss() * r], b: .75 + .25 * rnd(), s: y < 46 }); }
    for (const d of DOTS) { let x, y, g = 0; do { x = lerp(KB[0], KB[1], rnd()); y = lerp(KB[2], KB[3], rnd()); } while (!inRings(KAZ, x, y) && g++ < 50); d.u = [x, y]; d.ph = rnd() * 6.28; }
    // a soft dot sprite
    const spr = document.createElement('canvas'); spr.width = spr.height = 24; { const x = spr.getContext('2d'), g = x.createRadialGradient(12, 12, 0, 12, 12, 12);
      g.addColorStop(0, 'rgba(255,240,190,1)'); g.addColorStop(.3, 'rgba(255,200,90,.75)'); g.addColorStop(1, 'rgba(255,160,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 24, 24); }
    let CAMR = 2;
    function lights(T, a, mix) {          // mix: 0 = real places, 1 = spread evenly
      if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const sz = clamp(9 * 1.9 / CAMR, 6, 18);
      for (const d of DOTS) { const m = clamp(mix + (d.ph / 6.28 - .5) * .25 * Math.min(mix, 1 - mix) * 4);
        const lon = lerp(d.q[0], d.u[0], easeIO(m)), lat = lerp(d.q[1], d.u[1], easeIO(m)), p = P(lon, lat); if (!p[2]) continue;
        ctx.globalAlpha = a * d.b * (.85 + .15 * Math.sin(T * 2 + d.ph)); ctx.drawImage(spr, p[0] - sz / 2, p[1] - sz / 2, sz, sz); }
      ctx.restore();
    }
    // ---------------------------------------------------------------- camera
    const K = [
      [0, { lon: 73, lat: 44.5, range: 1.00, tilt: 32 }], [S(1), { lon: 72, lat: 44.8, range: 1.09, tilt: 30 }],
      [S(2) + .3, { lon: 70, lat: 45.5, range: 1.50, tilt: 22 }], [S(4), { lon: 67.5, lat: 47.5, range: 1.94, tilt: 12 }], [S(5), { lon: 67, lat: 47.8, range: 2.00, tilt: 10 }],
      [S(8), { lon: 67, lat: 47.5, range: 2.00, tilt: 10, oy: -.08 }], [S(10), { lon: 67, lat: 47.5, range: 1.88, tilt: 12 }],
      [S(13), { lon: 67, lat: 47, range: 1.88, tilt: 14 }],
      [S(14) + .3, { lon: 71, lat: 44, range: 1.19, tilt: 26 }], [S(16) + .2, { lon: 69.8, lat: 43.2, range: 0.75, tilt: 30 }],
      [S(17) + .2, { lon: 70.5, lat: 46.5, range: 1.19, tilt: 20 }], [S(19), { lon: 69, lat: 46.5, range: 1.50, tilt: 18 }],
      [S(20) + .3, { lon: 68, lat: 45.5, range: 1.50, tilt: 30 }], [S(22) + .3, { lon: 67.5, lat: 46.5, range: 1.50, tilt: 30 }],
      [S(24) + .3, { lon: 71, lat: 47, range: 1.88, tilt: 22 }], [S(25) + .3, { lon: 69, lat: 49, range: 1.88, tilt: 16 }],
      [S(27) + .3, { lon: 67, lat: 47.5, range: 2.00, tilt: 10 }], [S(31), { lon: 67, lat: 47, range: 2.06, tilt: 10 }],
      [S(IX.teaser), { lon: 70, lat: 45, range: 2.19, tilt: 10 }], [S(IX.teaser + 1), { lon: 88, lat: 28, range: 5.00, tilt: 8 }],
      [S(IX.next), { lon: 92, lat: 28, range: 4.80, tilt: 10 }], [G.END, { lon: 92, lat: 29, range: 4.60, tilt: 12 }],
    ];
    const cam = T => camTrack(K, T);
    const night = T => 1 - win2(T, S(IX.teaser) - .3, G.END + 5, 1, 0);
    function globe(T) { const u = G.globeMat.uniforms, n = night(T); u.expo.value = lerp(1, .3, n); u.sat.value = lerp(1, .45, n); }
    const borders = (T, c) => .1;
    const OBLN = Object.keys(OBL);
    function map(T, c) {
      const n = night(T); CAMR = c.range;
      // oblast outlines
      if (n > 0) { ctx.save(); ctx.globalAlpha = .22 * n; ctx.strokeStyle = '#9fb4c8'; ctx.lineWidth = 1.5; for (const k of OBLN) { pathRings(ctx, SH.kz_obl[k], true); ctx.stroke(); }
        pathRings(ctx, KAZ, true); ctx.globalAlpha = .55 * n; ctx.strokeStyle = C.acc; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
      // the warm south
      const sb = Math.max(win2(T, S(2) - .1, S(5), .4, .5), win2(T, S(15), S(17) + .2, .4, .5));
      if (sb > 0) { ctx.save(); ctx.globalAlpha = sb * .35; for (const k of ['Turkistan', 'Jambyl', 'Almaty']) { pathRings(ctx, SH.kz_obl[k], true); ctx.fillStyle = C.warm; ctx.fill(); } ctx.restore(); }
      // rivers from the mountains
      const rv = win2(T, S(14) + .2, S(17) + .4, .4, .5);
      if (rv > 0) for (const [nm, i] of [['rv_syr', 0], ['rv_ili', 1], ['rv_chu', 2], ['rv_talas', 3]]) river(SH[nm], rv, C.cold, 4, easeIO(seg(T, S(14) + .2 + i * .25, S(14) + 1.8 + i * .25)));
      // centre: desert, dark
      const ce = win2(T, S(17) - .1, S(19) + .2, .4, .4);
      if (ce > 0) { mapPill([70.2, 45.6], L.betpak, ce, { color: C.warn, size: 36, dy: 0 }); }
      lights(T, n * lerp(1, .55, win2(T, S(17), S(19), .4, .4)) * (1 - .45 * win2(T, S(20), S(24), .4, .4)), dotMix(T));
      // ancient cities
      [[[68.25, 43.3], L.cities.tur, 0], [[71.37, 42.9], L.cities.tar, 1], [[69.77, 42.3], L.cities.sai, 2]].forEach(([q, nm, i]) => {
        const k = win2(T, WT(16, 2 + i) - .1, S(17) + .2, .3, .4); if (k <= 0) return; town(q, nm, k, C.acc, { size: 32, dy: -52 }); });
      const th = win2(T, WT(16, 2), S(17) + .2, .4, .4); if (th > 0) pill('⏳ ' + L.thousand, W / 2, 1230, th, { size: 40, color: C.acc });
      // proof: columns
      const tc = win2(T, S(20) - .1, S(24), .4, .4), uc = win2(T, S(22) - .1, S(24), .4, .4);
      column([67.4, 43.0], 360 * easeBack(seg(T, S(20) + .3, S(20) + 1.3)), tc, C.warm, L.turk, ap(T, S(21), .3) * tc ? L.mln2 : '', T);
      column([69.3, 47.9], 26 * easeOut(seg(T, S(22) + .3, S(22) + 1)), uc, C.cold, L.ulyt, ap(T, S(23), .3) * uc ? L.one : '', T);
      // millionaire cities
      const mc = win2(T, S(24) - .1, S(25) + .2, .4, .4);
      [[[76.92, 43.25], L.cities.alm, '2,2 млн'], [[71.43, 51.13], L.cities.ast, '1,4 млн'], [[69.6, 42.32], L.cities.shy, '1,2 млн']].forEach(([q, nm, v], i) => {
        const k = mc * ap(T, WT(24, 6 + i) - .2, .3); if (k <= 0) return; const p = P(q[0], q[1]); if (!p[2]) return;
        glowDot(p[0], p[1], 22 + 6 * Math.sin(T * 3 + i), '#fff1b8', k); mapPill(q, nm + ' · ' + v, k, { color: C.acc, size: 34, dy: i === 2 ? 52 : -58 }); });
      // north empties out
      const no = win2(T, S(25) - .1, S(27) - .1, .4, .4);
      if (no > 0) { [[[69.15, 54.6], [71.2, 51.6]], [[63.6, 53.0], [70.9, 51.4]], [[76.9, 52.1], [72.0, 51.4]], [[69.0, 53.0], [76.3, 43.9]]].forEach(([a, b], i) =>
          arrow(arrowPath(a, b, .12, 30), easeOut(seg(T, S(25) + .2 + i * .2, S(25) + 1.4 + i * .2)), C.cold, no * .9, 6));
        [[69.15, 54.87], [63.62, 53.22], [76.95, 52.29], [51.37, 51.23]].forEach((q, i) => mapPill(q, L.minus, no * ap(T, WT(25, 2) + i * .15, .3), { color: C.cold, size: 44, dy: -40 })); }
      // teaser: India and China
      const tz = win2(T, S(IX.teaser + 1) - .2, G.END, .6, .1);
      if (tz > 0) { ctx.save(); ctx.globalAlpha = tz * .55; pathRings(ctx, SH.c_IND, true); ctx.fillStyle = C.warm; ctx.fill(); pathRings(ctx, SH.c_CHN, true); ctx.fillStyle = C.warn; ctx.fill(); ctx.restore();
        mapPill([79, 22], L.india, tz, { color: C.warm, size: 40, dy: 0 }); mapPill([103, 34], L.china, tz, { color: C.warn, size: 40, dy: 0 }); }
    }
    const dotMix = T => Math.max(easeIO(seg(T, S(8) + .2, S(8) + 2)) * (1 - easeIO(seg(T, WT(10, 1), E(10) + .4))), 0);
    function river(rs, a, col, w, u) {
      if (a <= .004 || !rs) return; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14;
      for (const r of rs) { const n = Math.max(2, Math.round(r.length * clamp(u))); ctx.beginPath(); let on = false; r.slice(0, n).forEach(q => { const p = P(q[0], q[1]); if (!p[2]) { on = false; return; } on ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); on = true; }); ctx.stroke(); }
      ctx.restore();
    }
    function column(q, h, a, col, lab, val, T) {
      if (a <= 0) return; const p = P(q[0], q[1]); if (!p[2]) return; const w = 54, x = p[0], y = p[1];
      ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = col; ctx.shadowBlur = 24;
      const g = ctx.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, col); g.addColorStop(1, rgba(col, .35)); ctx.fillStyle = g; ctx.fillRect(x - w / 2, y - h, w, h);
      ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - w / 2, y - h, w, 6); ctx.restore();
      if (val) { const side = h < 80; txt(val, x + (side ? 40 : 0), y - h - (side ? 0 : 24), { size: side ? 40 : 52, weight: 900, fam: 'IT', color: col, alpha: a, sb: 16, align: side ? 'left' : 'center' }); }
      mapPill(q, lab, a, { color: col, size: 30, dy: 40 });
    }
    function person(x, y, s, col, a) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - 30 * s, 11 * s, 0, 7); ctx.fill(); rr(ctx, x - 13 * s, y - 16 * s, 26 * s, 34 * s, 10 * s); ctx.fill(); ctx.restore(); }
    function hud(T) {
      const hb = win2(T, S(2) - .1, S(4) + .2, .3, .4); if (hb > 0) plate(L.half, W / 2, 1250, 64, hb, { fill: C.warm, pop: 1 });
      const p1 = win2(T, S(6) - .1, S(8) - .1, .3, .3); if (p1 > 0) { pill(L.pop, W / 2, 1150, p1, { size: 46, color: C.acc }); pill(L.area, W / 2, 1250, p1 * ap(T, S(7), .3), { size: 40, color: '#fff' }); }
      const dc = win2(T, S(8) - .1, S(9) + .3, .3, .4);
      if (dc > 0) { const cx = W / 2, cy = 1170, s = 300; card(cx, cy, 460, 440, dc, rgba(C.acc, .6)); ctx.save(); ctx.globalAlpha = dc; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.setLineDash([12, 8]);
        ctx.strokeRect(cx - s / 2, cy - s / 2 - 20, s, s); ctx.setLineDash([]); ctx.restore();
        for (let i = 0; i < 7; i++) person(cx - 110 + (i % 4) * 72 + (i >= 4 ? 36 : 0), cy - 70 + Math.floor(i / 4) * 110, 1.2, C.acc, dc * ap(T, S(8) + .4 + i * .12, .2));
        txt(L.dens, cx, cy + 190, { size: 40, weight: 900, color: '#fff', alpha: dc }); }
      const av = win2(T, S(9) - .1, S(10) + .3, .3, .4); if (av > 0) pill(L.avg + ' ≠ ' + (KK ? 'шындық' : 'реальность'), W / 2, 1250, av * ap(T, S(10), .3), { size: 40, color: C.warn });
    }
    return { L, keys, cam, globe, map, hud, borders, rowsAt: [[31, 0], [32, 0], [33, 0], [34, 0]] };
  }
};
