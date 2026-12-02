// Episode 15: «Үндістан Қытайды басып озды / Индия обогнала Китай» (world population)
export default {
  teaser: 2,
  build(G) {
    const { ctx, W, H, KK, C, SH, S, E, WT, IX, P, clamp, lerp, seg, ease, easeOut, easeIO, easeBack, ap, win2, txt, line, pill, mapPill, plate, card, rr, glowDot, place,
      dashPts, arrowPath, arrow, camTrack, rgba, hash, RAD, pathRings, town } = G;
    const L = KK ? {
      hook: '№1 → №2', hook2: 'тарихта бірінші рет', hookSize: 150, title: 'Үндістан Қытайды\nбасып озды', titleSize: 86, sub: 'дүние жүзі халқы',
      word: ['ДЕМОГРАФИЯ', '= демос (халық) + графо (жазу)'],
      rows: [['Халқы ең көп ел', 'Үндістан · 2023 жылдан'], ['Қытай', '«1 отбасы — 1 бала» · 1980–2015'], ['Жер халқы', '8 млрд'], ['Демографиялық ауысу', 'байыған сайын туу азаяды']],
      nextT: 'Түркі картасы', india: 'Үндістан', china: 'Қытай', un: 'БҰҰ', bn: '1,4+ млрд', sixth: 'әр 6-шы адам', rule: '1 отбасы — 1 бала', births: 'Туу (бір әйелге бала)',
      age: 'орташа жас', young: 'жастар көп', mid: 'орта жас көп', steps: ['жоғары туу', 'өлім азаяды', 'туу азаяды', 'тұрақтылық'], world: 'Жер халқы',
      men: 'ер', women: 'әйел' }
    : {
      hook: '№1 → №2', hook2: 'впервые в истории', hookSize: 150, title: 'Индия обогнала\nКитай', sub: 'население мира',
      word: ['ДЕМОГРАФИЯ', '= демос (народ) + графо (пишу)'],
      rows: [['Самая населённая', 'Индия · с 2023'], ['Китай', '«1 семья — 1 ребёнок» · 1980–2015'], ['Население Земли', '8 млрд'], ['Демогр. переход', 'богаче страна — ниже рождаемость']],
      nextT: 'Тюркская карта', india: 'Индия', china: 'Китай', un: 'ООН', bn: '1,4+ млрд', sixth: 'каждый 6-й', rule: '1 семья — 1 ребёнок', births: 'Рождаемость (детей на женщину)',
      age: 'средний возраст', young: 'много молодых', mid: 'много среднего возраста', steps: ['высокая рождаемость', 'спад смертности', 'спад рождаемости', 'стабильность'], world: 'Население Земли',
      men: 'м', women: 'ж' };
    const keys = KK ? { g: ['демограф', 'жас', 'миллиард', 'миллиардқа', 'бала'], r: ['қытай', 'азай', 'күрт', 'екінші'], o: ['үндістан', 'көп'], b: ['ереже', 'бмұ', 'бұұ'] }
      : { g: ['демограф', 'молод', 'миллиард', 'детей', 'ребён'], r: ['китай', 'сокращ', 'упала', 'второй'], o: ['инди', 'больше'], b: ['правил', 'оон'] };
    const IN = '#ffa62b', CN = '#ff3b55', TQ = '#2ec4b6';
    const K = [
      [0, { lon: 92, lat: 30, range: 2.76, tilt: 14 }], [S(1), { lon: 90, lat: 29, range: 2.53, tilt: 16 }],
      [S(3), { lon: 92, lat: 30, range: 2.64, tilt: 14 }], [S(4), { lon: 92, lat: 30, range: 2.76, tilt: 12 }],
      [S(5) + .3, { lon: 90, lat: 32, range: 2.99, tilt: 12, oy: -.06 }], [S(8), { lon: 90, lat: 32, range: 2.99, tilt: 12, oy: -.06 }],
      [S(11) + .3, { lon: 104, lat: 34, range: 1.72, tilt: 22, oy: -.05 }], [S(14) + .2, { lon: 104, lat: 34, range: 1.95, tilt: 20, oy: -.05 }],
      [S(15) + .3, { lon: 79, lat: 22, range: 1.72, tilt: 22, oy: -.05 }], [S(16) + .3, { lon: 90, lat: 30, range: 2.76, tilt: 14 }],
      [S(19), { lon: 90, lat: 32, range: 3.10, tilt: 10, oy: -.12 }], [S(22), { lon: 90, lat: 32, range: 3.10, tilt: 10, oy: -.12 }],
      [S(24) + .3, { lon: 70, lat: 25, range: 6.50, tilt: 6 }], [E(25), { lon: 76, lat: 25, range: 6.20, tilt: 6 }],
      [S(27), { lon: 90, lat: 30, range: 3.45, tilt: 10 }], [S(IX.teaser), { lon: 85, lat: 32, range: 3.45, tilt: 10 }],
      [S(IX.next), { lon: 52, lat: 42, range: 3.33, tilt: 12 }], [G.END, { lon: 54, lat: 42, range: 3.10, tilt: 14 }],
    ];
    const cam = T => camTrack(K, T);
    function globe(T) { G.globeMat.uniforms.expo.value = .8; G.globeMat.uniforms.sat.value = lerp(1, .55, win2(T, 0, S(IX.teaser), .5, .5)); }
    const TURKIC = ['c_KAZ', 'c_UZB', 'c_KGZ', 'c_TKM', 'c_AZE', 'c_TUR'];
    function fillC(rings, col, a, glow = 0) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; pathRings(ctx, rings, true); ctx.fillStyle = rgba(col, .55); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 3; if (glow) { ctx.shadowColor = col; ctx.shadowBlur = glow; } ctx.stroke(); ctx.restore(); }
    function map(T, c) {
      const ca = win2(T, 0, S(IX.teaser) + .3, .5, .6);
      fillC(SH.c_IND, IN, ca, 18); fillC(SH.c_CHN, CN, ca, 18);
      const lp = Math.max(win2(T, S(3) - .1, S(5) + .2, .4, .4), win2(T, S(27) - .1, S(IX.teaser), .4, .4));
      mapPill([79, 22], L.india, lp, { color: IN, size: 40, dy: 0 }); mapPill([103, 34], L.china, lp, { color: CN, size: 40, dy: 0 });
      // the family rule over China / bigger families in India
      const fc = win2(T, S(11) + .2, S(12) + .3, .4, .4); if (fc > 0) { const p = P(104, 35); if (p[2]) { family(p[0], p[1] - 40, 1, fc, CN); } mapPill([104, 31.5], '1980', fc * ap(T, WT(11, 1), .3), { color: CN, size: 40, dy: 0 }); }
      const fi = win2(T, S(15) + .1, S(16) + .2, .4, .4); if (fi > 0) { const p = P(79, 22); if (p[2]) family(p[0], p[1] - 40, 3, fi, IN); }
      // median age
      const ma = win2(T, S(17) - .1, S(19) + .1, .4, .4);
      if (ma > 0) { mapPill([79, 22], L.india + ' · 28', ma, { color: IN, size: 46, dy: 0 }); mapPill([103, 34], L.china + ' · 39', ma * ap(T, S(18), .3), { color: CN, size: 46, dy: 0 }); }
      // teaser: the Turkic arc
      const tz = win2(T, S(IX.teaser) + .5, G.END, .6, .1);
      if (tz > 0) { TURKIC.forEach((k, i) => fillC(SH[k], TQ, tz * ap(T, S(IX.teaser) + .6 + i * .15, .3), 14));
        arrow(arrowPath([70, 47], [33, 39.5], .2, 40), easeOut(seg(T, S(IX.teaser) + .8, S(IX.teaser) + 2.4)), '#fff', tz, 6); }
    }
    // ---------------------------------------------------- HUD pieces
    function family(x, y, kids, a, col) {
      if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; card(x, y, 120 + kids * 50, 130, a, rgba(col, .8));
      const fig = (fx, fy, s, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(fx, fy - 28 * s, 11 * s, 0, 7); ctx.fill(); rr(ctx, fx - 12 * s, fy - 14 * s, 24 * s, 36 * s, 9 * s); ctx.fill(); };
      const w0 = x - (kids * 50 + 80) / 2 + 20; fig(w0, y + 6, 1.15, '#fff'); fig(w0 + 46, y + 6, 1.15, '#fff'); for (let i = 0; i < kids; i++) fig(w0 + 100 + i * 46, y + 18, .75, col);
      ctx.restore();
    }
    function counter(x, y, lab, v, col, a, arrowDown) {
      if (a <= 0) return; card(x, y, 440, 170, a, rgba(col, .8)); ctx.save(); ctx.globalAlpha = a;
      txt(lab, x, y - 34, { size: 34, weight: 800, color: col, shadow: 0 });
      const s = Math.round(v).toLocaleString('ru-RU').replace(/ /g, ' ');
      txt(s, x, y + 42, { size: 50, weight: 900, fam: 'IT', color: '#fff', shadow: 0 });
      if (arrowDown) txt('↓', x + 190, y + 42, { size: 56, weight: 900, color: C.warn, alpha: arrowDown, shadow: 0 });
      ctx.restore();
    }
    function people(x, y, col, a, T, t0) {
      for (let i = 0; i < 6; i++) { const k = a * ap(T, t0 + i * .1, .2); if (k <= 0) continue; const fx = x - 125 + i * 50, c = i === 2 ? col : 'rgba(255,255,255,.55)';
        ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(fx, y - 30, 13, 0, 7); ctx.fill(); rr(ctx, fx - 15, y - 14, 30, 44, 11); ctx.fill(); ctx.restore(); }
    }
    const TFR = [[1970, 6.1], [1975, 4.0], [1980, 2.7], [1985, 2.6], [1990, 2.4], [1995, 1.7], [2000, 1.6], [2005, 1.6], [2010, 1.6], [2015, 1.65]];
    function tfrChart(a, T) {
      if (a <= 0) return; const x0 = 140, y0 = 1010, w = 800, h = 300; card(W / 2, y0 + h / 2 - 10, w + 120, h + 160, a, rgba(CN, .6));
      ctx.save(); ctx.globalAlpha = a; txt(L.births, x0, y0 - 14, { size: 30, weight: 800, color: CN, align: 'left', shadow: 0 });
      const X = yr => x0 + (yr - 1970) / 45 * w, Y = v => y0 + 20 + (6.5 - v) / 6 * (h - 30);
      ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.lineWidth = 1.5; for (const v of [1, 2, 3, 4, 5, 6]) { ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x0 + w, Y(v)); ctx.stroke(); txt(String(v), x0 - 14, Y(v) + 9, { size: 22, weight: 600, color: 'rgba(255,255,255,.55)', align: 'right', shadow: 0 }); }
      for (const yr of [1970, 1980, 2015]) txt(String(yr), X(yr), y0 + h + 22, { size: 24, weight: 700, color: yr === 1980 || yr === 2015 ? CN : 'rgba(255,255,255,.6)', shadow: 0 });
      ctx.fillStyle = rgba(CN, .18); ctx.fillRect(X(1980), y0 + 10, X(2015) - X(1980), h - 10);
      const yv = lerp(1970, 2015, easeIO(seg(T, S(12), E(13) + .3)));
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.lineJoin = ctx.lineCap = 'round'; ctx.shadowColor = CN; ctx.shadowBlur = 12; ctx.beginPath(); let last;
      for (let i = 0; i < TFR.length; i++) { const [yr, v] = TFR[i]; if (yr > yv) { const [y1, v1] = TFR[i - 1], t = (yv - y1) / (yr - y1); last = [X(yv), Y(lerp(v1, v, t))]; ctx.lineTo(...last); break; } last = [X(yr), Y(v)]; i ? ctx.lineTo(...last) : ctx.moveTo(...last); }
      ctx.stroke(); ctx.shadowBlur = 0; ctx.fillStyle = CN; ctx.beginPath(); ctx.arc(last[0], last[1], 10, 0, 7); ctx.fill(); ctx.restore();
    }
    // population pyramids: share of each 10-year band
    const PYR = { in: [.17, .175, .165, .15, .125, .095, .065, .035, .015], cn: [.11, .115, .12, .145, .15, .15, .125, .07, .03] };
    function pyramid(cx, y0, data, col, lab, a, hi) {
      if (a <= 0) return; const bh = 40, sc = 1100; ctx.save(); ctx.globalAlpha = a;
      data.forEach((v, i) => { const y = y0 - (i + 1) * bh, w = v * sc, on = hi(i);
        ctx.fillStyle = on ? col : rgba(col, .45); if (on) { ctx.shadowColor = col; ctx.shadowBlur = 16; } ctx.fillRect(cx - w, y + 3, w - 3, bh - 6); ctx.fillRect(cx + 3, y + 3, w - 3, bh - 6); ctx.shadowBlur = 0; });
      txt(lab, cx, y0 + 50, { size: 38, weight: 900, color: col, shadow: 0 });
      ctx.restore();
    }
    function steps(a, T) {
      if (a <= 0) return; const x0 = 110, yb = 1330, sw = 215, sh = 70; card(W / 2, 1140, 960, 470, a, rgba(C.acc, .5)); ctx.save(); ctx.globalAlpha = a;
      for (let i = 0; i < 4; i++) { const k = ap(T, S(21) + .3 + i * .3, .3); if (k <= 0) continue; const x = x0 + i * sw, top = yb - (i + 1) * sh;
        ctx.globalAlpha = a * k; ctx.fillStyle = rgba('#ffffff', .12 + i * .05); ctx.fillRect(x, top, sw - 8, (i + 1) * sh); ctx.fillStyle = C.acc; ctx.fillRect(x, top, sw - 8, 6);
        txt(String(i + 1), x + 20, top + 50, { size: 40, weight: 900, color: C.acc, align: 'left', shadow: 0 });
        G.wrap ? 0 : 0; const words = L.steps[i].split(' '); words.forEach((wd, j) => txt(wd, x + (sw - 8) / 2, yb + 40 + j * 32, { size: 26, weight: 700, color: '#fff', shadow: 0 })); }
      ctx.globalAlpha = a;
      const mk = (i, col, lab, t0, dy) => { const k = ap(T, t0, .3); if (k <= 0) return; const x = x0 + i * sw + (sw - 8) / 2 + dy, top = yb - (i + 1) * sh - 50; glowDot(x, top, 16, col, k); txt(lab, x, top - 30, { size: 30, weight: 900, color: col, alpha: k, shadow: 0 }); };
      mk(3, CN, L.china, WT(21, 4), 0); mk(2, IN, L.india, WT(21, 5), 0);
      ctx.restore();
    }
    function hud(T) {
      // hook counters: India overtakes
      const hc = win2(T, .4, S(3) + .2, .4, .4);
      if (hc > 0) { const u = easeIO(seg(T, .6, S(2))); counter(W / 2, 1060, L.china, lerp(1425e6, 1411e6, u), CN, hc); counter(W / 2, 1250, L.india, lerp(1380e6, 1438e6, u), IN, hc);
        const sw = u > .55 ? 1 : 0; if (sw) { plate('№1', W / 2 + 270, 1250, 40, hc * ap(T, .6 + (S(2) - .6) * .55, .3), { fill: IN, pop: 1 }); plate('№2', W / 2 + 270, 1060, 40, hc * ap(T, .6 + (S(2) - .6) * .55, .3), { fill: CN, color: '#fff', pop: 1 }); } }
      const un = win2(T, S(5) - .1, S(6) + .1, .3, .3);
      if (un > 0) { ctx.save(); ctx.globalAlpha = un; ctx.fillStyle = '#4b92db'; ctx.beginPath(); ctx.arc(W / 2 - 150, 1180, 70, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
        txt(L.un, W / 2 - 150, 1196, { size: 46, weight: 900, color: '#fff', alpha: un, shadow: 0 }); plate('2023', W / 2 + 90, 1180, 64, un * ap(T, WT(5, 2), .3), { pop: 1 }); }
      const bn = win2(T, S(6) - .1, S(8) - .1, .3, .3);
      if (bn > 0) { counterS(W / 2 - 230, 1080, L.india, L.bn, IN, bn); counterS(W / 2 + 230, 1080, L.china, L.bn, CN, bn * ap(T, S(6) + .3, .3));
        const pk = bn * ap(T, S(7), .3); if (pk > 0) { people(W / 2 - 230, 1290, IN, pk, T, S(7)); people(W / 2 + 230, 1290, CN, pk, T, S(7) + .3); txt(L.sixth, W / 2, 1380, { size: 40, weight: 900, color: '#fff', alpha: pk }); } }
      tfrChart(win2(T, S(12) - .1, S(14) - .1, .4, .3), T);
      const dn = win2(T, S(14) - .1, S(15) + .1, .3, .3); if (dn > 0) counter(W / 2, 1180, L.china, 1412.6e6 - 3e5 * Math.max(0, T - WT(14, 3)) * 8, CN, dn, ap(T, WT(14, 5), .3));
      const py = win2(T, S(19) - .2, S(21) - .1, .4, .3);
      if (py > 0) { card(W / 2, 1110, 980, 520, py, rgba(C.acc, .4));
        pyramid(W / 2 - 240, 1320, PYR.in, IN, L.india, py, i => T >= S(19) && T < S(20) + .2 && i < 3);
        pyramid(W / 2 + 240, 1320, PYR.cn, CN, L.china, py, i => T >= S(20) && i >= 3 && i <= 5);
        const yt = ap(T, S(19) + .5, .3) * (T < S(20) ? 1 : 0); if (yt > 0) pill(L.young, W / 2 - 240, 880, py * yt, { size: 34, color: IN });
        const mt = ap(T, S(20) + .5, .3); if (mt > 0) pill(L.mid, W / 2 + 200, 880, py * mt, { size: 30, color: CN }); }
      steps(win2(T, S(21) - .1, S(22) - .05, .4, .3), T);
      const wc = win2(T, S(24) + .2, S(26) - .1, .4, .3);
      if (wc > 0) { counter(W / 2, 1220, L.world, lerp(7.6e9, 8e9, easeOut(seg(T, S(25), S(25) + 2.5))), C.key, wc); plate('2022', W / 2, 1360, 48, wc * ap(T, WT(25, 6), .3), { pop: 1 }); }
    }
    function counterS(x, y, lab, v, col, a) { if (a <= 0) return; card(x, y, 400, 170, a, rgba(col, .8)); txt(lab, x, y - 34, { size: 34, weight: 800, color: col, alpha: a, shadow: 0 }); txt(v, x, y + 46, { size: 60, weight: 900, fam: 'IT', color: '#fff', alpha: a, shadow: 0 }); }
    return { L, keys, cam, globe, map, hud, rowsAt: [[27, 0], [28, 0], [29, 0], [30, 0]] };
  }
};
