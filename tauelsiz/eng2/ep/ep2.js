import { chibi } from './chibi.js';
// Тәуелсіздікке жол · 2: «Егемендік декларациясы · Почему 25 октября?»
export default {
  sprites: ['oilman','deputy'],
  bgs: ['hall'],
  teaser: 3,
  imgs: ['nazarbayev'],
  build(G) {
    const { ctx, W, H, KK, C, SH, S, E, WT, IX, P, clamp, lerp, seg, ease, easeOut, easeIO, easeBack, ap, win2, txt, line, pill, mapPill, plate, card, rr, glowDot, place,
      dashPts, arrowPath, arrow, camTrack, rgba, hash, territory, town, counter, portrait, stamp, fillR, strokeR, noise1, font } = G;
    const w = (i, a, b) => WT(i, KK ? a : b);
    const L = KK ? {
      hook: '25 ҚАЗАН', hookSize: 160, title: 'Егемендік', sub: '25.10.1990', cent: 'XX ғ.', month: 'ҚАЗАН',
      rows: [['24.04.1990', 'алғашқы Президент'], ['25.10.1990', 'Егемендік декларациясы'], ['Жер, су, байлық', 'республика меншігі'], ['Эстония', 'бірінші егемендік, 1988']],
      nextT: 'Әлем таныды', nextD: '16.12.1991', nextC: '#f2c14e',
      alm: 'Алматы · Жоғарғы Кеңес', msk: 'Мәскеу', land: 'Жер', water: 'Су', rich: 'Байлық', oil: 'Мұнай', coal: 'Көмір', uran: 'Уран',
      est: 'Эстония · 1988', rus: 'Ресей · 12.06.1990', ukr: 'Украина · 16.07.1990', blr: 'Беларусь · 27.07.1990', kaz: '25.10.1990', kgz: 'Қырғызстан · 15.12.1990',
      naz: ['Нұрсұлтан\nНазарбаев', '24.04.1990\nҚазақ КСР Президенті'], law: 'Заң үстемдігі', rep: ['25 ҚАЗАН', '= РЕСПУБЛИКА КҮНІ'], inside: 'әлі КСРО ішінде', ussr: 'КСРО' }
    : {
      hook: '25 ОКТЯБРЯ', hookSize: 140, title: 'Суверенитет', sub: '25.10.1990', cent: 'XX век', month: 'ОКТЯБРЬ',
      rows: [['24.04.1990', 'первый Президент'], ['25.10.1990', 'Декларация о суверенитете'], ['Земля, вода, недра', 'собственность республики'], ['Эстония', 'первый суверенитет, 1988']],
      nextT: 'Мир признал', nextD: '16.12.1991', nextC: '#f2c14e',
      alm: 'Алматы · Верховный Совет', msk: 'Москва', land: 'Земля', water: 'Вода', rich: 'Недра', oil: 'Нефть', coal: 'Уголь', uran: 'Уран',
      est: 'Эстония · 1988', rus: 'Россия · 12.06.1990', ukr: 'Украина · 16.07.1990', blr: 'Беларусь · 27.07.1990', kaz: '25.10.1990', kgz: 'Кыргызстан · 15.12.1990',
      naz: ['Нурсултан\nНазарбаев', '24.04.1990\nПрезидент КазССР'], law: 'Верховенство закона', rep: ['25 ОКТЯБРЯ', '= ДЕНЬ РЕСПУБЛИКИ'], inside: 'ещё внутри СССР', ussr: 'СССР' };
    const keys = KK ? { g: ['жиырма', 'қазан', 'қазақстан', 'егемендік', 'жер', 'су', 'байлығ', 'республика', 'эстония', 'назарбаев', 'президент', 'декларация', 'меншіг', 'тәуелсіздік'],
                       r: ['мәскеу', 'одақ', 'шайқал', 'бағына', 'кеңес одағы'] , o: ['мұнай', 'көмір', 'уран'] }
      : { g: ['двадцат', 'октябр', 'казахстан', 'суверенитет', 'земля', 'вода', 'богатств', 'республик', 'эстония', 'назарбаев', 'президент', 'декларац', 'собственн', 'независим'],
          r: ['москв', 'союз', 'шатает', 'подчиня', 'советский'], o: ['нефть', 'уголь', 'уран'] };
    const ALM = [76.93, 43.25], MSK = [37.62, 55.75], KZC = [67.5, 48];
    const DEP = [[[53.4, 46.15], 'oil'], [[75.3, 51.72], 'coal'], [[73.1, 49.8], 'coal'], [[68.6, 44.6], 'uran'], [[51.5, 47.5], 'oil'], [[66.5, 44.2], 'uran']];
    const REP = { EST: [25.5, 58.7], RUS: [42, 56], UKR: [31, 49.2], BLR: [28, 53.6], KGZ: [74.6, 41.5], LTU: [24, 55.3], LVA: [25, 56.9], UZB: [64, 41.5], MDA: [28.5, 47.2],
      TKM: [59, 39.5], ARM: [44.8, 40.2], TJK: [71, 38.7], GEO: [43.5, 42.2], AZE: [47.8, 40.3] };
    // order of the parade: [code, sentence/word time]
    const OTH = ['LTU', 'LVA', 'UZB', 'MDA', 'TKM', 'ARM', 'TJK', 'GEO', 'AZE'];
    const PAR = [['EST', WT(16, 1)], ['RUS', w(17, 2, 1)], ['UKR', w(17, 3, 2)], ['BLR', w(17, 4, 3)], ...OTH.map((c, i) => [c, S(18) + .2 + i * .35]), ['KAZ', WT(20, 3)], ['KGZ', WT(22, 2)]];
    const lit = (T, c) => { const e = PAR.find(p => p[0] === c); return e ? easeOut(seg(T, e[1] - .1, e[1] + .4)) : 0; };
    const count = T => PAR.reduce((n, p) => n + (T >= p[1] ? 1 : 0), 0);
    // ---------------------------------------------------------------- camera
    const K = [
      [0, { lon: 68, lat: 47, range: .9, tilt: 30 }], [S(2), { lon: 67.5, lat: 47.5, range: 1.7, tilt: 16 }],
      [S(3) + .3, { lon: 72, lat: 45, range: 1.3, tilt: 22 }], [E(5) + .3, { lon: 67, lat: 48, range: 2.0, tilt: 10 }],
      [S(7), { lon: 62, lat: 54, range: 3.6, tilt: 6 }], [S(9), { lon: 52, lat: 51, range: 2.7, tilt: 10 }], [S(11) + .5, { lon: 52, lat: 51, range: 2.8, tilt: 10 }],
      [S(12), { lon: 56, lat: 50, range: 3.0, tilt: 8 }], [S(14), { lon: 60, lat: 50, range: 3.0, tilt: 8, head: 6 }],
      [S(15) + .3, { lon: 50, lat: 51, range: 3.3, tilt: 6 }], [S(18), { lon: 50, lat: 51, range: 3.3, tilt: 6 }],
      [S(18) + .5, { lon: 56, lat: 49, range: 3.1, tilt: 8, oy: -.06 }], [S(20), { lon: 62, lat: 48, range: 2.8, tilt: 10, oy: -.04 }],
      [S(20) + 1.2, { lon: 74, lat: 45, range: 1.25, tilt: 24 }], [S(21) + .3, { lon: 66, lat: 46, range: 2.2, tilt: 12 }], [S(22) + .3, { lon: 70, lat: 45, range: 1.9, tilt: 14 }],
      [S(24), { lon: 55, lat: 51, range: 2.8, tilt: 10 }], [S(26), { lon: 67, lat: 48, range: 2.0, tilt: 10 }], [S(27) + .3, { lon: 66, lat: 50, range: 3.2, tilt: 8 }],
      [S(29), { lon: 67, lat: 48, range: 2.1, tilt: 10 }], [S(IX.teaser), { lon: 67, lat: 48, range: 2.3, tilt: 8 }], [S(IX.teaser + 1), { lon: 60, lat: 40, range: 4.4, tilt: 4 }],
      [G.END, { lon: 20, lat: 38, range: 4.6, tilt: 4 }],
    ];
    const cam = T => camTrack(K, T);
    // ---------------------------------------------------------------- icons
    function icon(kind, x, y, s, col, a) {
      if (a <= .004) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); glowDot(0, 0, s * 1.6, col, .5);
      ctx.beginPath(); ctx.arc(0, 0, s * .62, 0, 7); ctx.fillStyle = 'rgba(19,11,84,.9)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = ctx.lineJoin = 'round'; const k = s / 60;
      if (kind === 'water') { ctx.beginPath(); ctx.moveTo(0, -24 * k); ctx.bezierCurveTo(14 * k, -6 * k, 18 * k, 6 * k, 0, 20 * k); ctx.bezierCurveTo(-18 * k, 6 * k, -14 * k, -6 * k, 0, -24 * k); ctx.fill(); }
      else if (kind === 'land') { ctx.lineWidth = 3.5 * k; ctx.beginPath(); ctx.moveTo(0, 24 * k); ctx.lineTo(0, -22 * k); ctx.stroke();
        for (let i = 0; i < 4; i++) for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(d * 6 * k, (-16 + i * 9) * k, 4 * k, 7 * k, d * .5, 0, 7); ctx.fill(); } }
      else if (kind === 'oil' || kind === 'rich') { ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(-14 * k, 22 * k); ctx.lineTo(0, -24 * k); ctx.lineTo(14 * k, 22 * k);
        ctx.moveTo(-9 * k, 6 * k); ctx.lineTo(9 * k, 6 * k); ctx.moveTo(-5 * k, -8 * k); ctx.lineTo(5 * k, -8 * k); ctx.moveTo(-11 * k, 14 * k); ctx.lineTo(6 * k, -2 * k); ctx.stroke(); }
      else if (kind === 'coal') { ctx.beginPath(); ctx.moveTo(-16 * k, 10 * k); ctx.lineTo(-8 * k, -12 * k); ctx.lineTo(10 * k, -14 * k); ctx.lineTo(18 * k, 6 * k); ctx.lineTo(4 * k, 18 * k); ctx.closePath(); ctx.fill(); }
      else if (kind === 'uran') { for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 20 * k, i * 2.094 - .52, i * 2.094 + .52); ctx.closePath(); ctx.fill(); }
        ctx.beginPath(); ctx.arc(0, 0, 5 * k, 0, 7); ctx.fillStyle = 'rgba(19,11,84,1)'; ctx.fill(); ctx.beginPath(); ctx.arc(0, 0, 3 * k, 0, 7); ctx.fillStyle = col; ctx.fill(); }
      ctx.restore();
    }
    // ---------------------------------------------------------------- map
    const PIPES = DEP.map(([q]) => arrowPath(q, MSK, .14, 50));
    const KZRIM = SH.c_KAZ.slice().sort((a, b) => b.length - a.length)[0];
    function map(T, c) {
      // the Soviet Union in red (cause, and the outline that stays round Kazakhstan at the end)
      const us = win2(T, S(7) - .2, S(12) + .3, .6, .6);
      territory([{ rings: SH.ussr, col: C.warn, a: 1 }], us * .8, { glow: .22, rim: .7 });
      if (us > 0) { for (let i = 0; i < 9; i++) { const q = SH.ussr[0][Math.floor(hash(i * 7.7) * SH.ussr[0].length)], p = P(q[0], q[1]), f = .5 + .5 * Math.sin(T * 7 + i * 2.3); if (p[2]) glowDot(p[0], p[1], 40, '#fff2c8', us * f * .55); } }
      const ring = win2(T, S(27) - .1, S(29) + .2, .5, .5); if (ring > 0) { strokeR(SH.ussr, C.warn, ring, 6, 22, [26, 14]); mapPill([90, 62], L.inside, ring * ap(T, S(28), .3), { size: 38, color: C.warn, dy: 0 }); }
      // the parade of sovereignties: republics flash green one by one
      const pa = win2(T, S(15) - .2, S(24) + .3, .5, .5);
      if (pa > 0) {
        territory([{ rings: SH.ussr, col: '#3a1f1f', a: 1, rim: 0 }], pa * .45, { glow: 0, rim: 0, color: .5 });
        const parts = PAR.map(([cd]) => ({ rings: SH['c_' + cd], col: C.key, a: lit(T, cd), hi: C.keyHi }));
        territory(parts, pa, { glow: .3, rim: .8 });
        PAR.forEach(([cd, t]) => { const k = win2(T, t - .1, t + 1.6, .2, .6) * pa, q = REP[cd] || KZC; if (k > 0) { const p = P(q[0], q[1]); if (p[2]) glowDot(p[0], p[1], 120 * k, C.keyHi, .7 * k); } });
        [['EST', L.est, WT(16, 1), S(18)], ['RUS', L.rus, w(17, 2, 1), S(18)], ['UKR', L.ukr, w(17, 3, 2), S(18)], ['BLR', L.blr, w(17, 4, 3), S(18)], ['KGZ', L.kgz, WT(22, 2), S(24)]].forEach(([cd, n, t0, t1], j) => {
          const k = win2(T, t0 - .1, t1, .3, .4) * pa; if (k > 0) mapPill(REP[cd], n, k, { size: 32, color: C.key, dy: j === 1 ? -40 : j === 3 ? 44 : -48 }); });
      }
      // Kazakhstan green when the declaration is adopted, and from then on
      const kz = clamp(win2(T, .2, S(6), .5, .5) * .6 + win2(T, WT(20, 3) - .1, G.END + 9, .4, 0));
      territory([{ rings: SH.c_KAZ, col: C.key, a: 1, hi: C.keyHi }], kz * (1 - .55 * pa * (1 - lit(T, 'KAZ'))), { glow: .32, rim: .9 });
      // land, water, riches over Kazakhstan
      const ic = win2(T, S(2) - .1, S(3) + .3, .4, .4);
      [['land', [62, 50], L.land, w(2, 4, 5)], ['water', [67.5, 47.3], L.water, w(2, 5, 6)], ['rich', [73, 49.5], L.rich, w(2, 6, 8)]].forEach(([k, q, n, t]) => {
        const a = ic * ap(T, t - .15, .35); if (a <= 0) return; const p = P(q[0], q[1]); if (!p[2]) return; icon(k, p[0], p[1] - 40 * (1 - easeBack(a)), 74, C.key, a); txt(n, p[0], p[1] + 76, { size: 36, weight: 800, alpha: a }); });
      const al = win2(T, S(3) - .1, E(5) + .3, .4, .4); if (al > 0) town(ALM, L.alm, al, C.acc, { size: 34 });
      // red pipes: the riches go to Moscow, and later they are cut
      const pp = win2(T, S(9) - .1, S(12) + .2, .4, .4), cut = win2(T, WT(25, 2), S(26) + .4, .3, .5);
      if (pp > 0 || cut > 0) town(MSK, L.msk, Math.max(pp, cut), C.warn, { size: 36 });
      PIPES.forEach((pts, i) => {
        if (pp > 0) { const u = easeIO(seg(T, S(9) + .2 + i * .15, S(9) + 1.6 + i * .15)); dashPts(pts, u, pp * .95, C.warn, 6, [4, 0]);
          const fl = (T * .5 + i * .17) % 1, q = pts[Math.min(pts.length - 1, Math.floor(fl * u * pts.length))], p = P(q[0], q[1]); if (p[2] && u > .3) glowDot(p[0], p[1], 26, '#ffd0c0', pp * .9); }
        if (cut > 0) { const u = easeOut(seg(T, WT(25, 2), WT(25, 2) + 1)), half = Math.floor(pts.length / 2), gap = Math.round(u * 8);
          dashPts(pts.slice(0, Math.max(2, half - gap)), 1, cut * (1 - .7 * u), C.warn, 6, [4, 0]); dashPts(pts.slice(half + gap), 1, cut * (1 - .9 * u), C.warn, 6, [4, 0]); }
        const dep = DEP[i]; const k = Math.max(pp, cut); if (k > 0) { const p = P(dep[0][0], dep[0][1]); if (p[2]) icon(dep[1], p[0], p[1], 50, cut > 0 ? mixC(T) : C.warm, k); }
      });
      // oil, coal, uranium flash and fly off
      const fl = win2(T, S(10) - .1, S(12), .3, .3);
      [[L.oil, DEP[0][0], 0], [L.coal, DEP[1][0], 1], [L.uran, DEP[3][0], 2]].forEach(([n, q, j]) => {
        const t0 = WT(10, j); if (T < t0 - .1 || fl <= 0) return; const u = easeIO(seg(T, t0 + .6, t0 + 2)), lon = lerp(q[0], MSK[0], u), lat = lerp(q[1], MSK[1], u);
        mapPill([lon, lat], n, fl * ap(T, t0 - .1, .3) * (1 - seg(u, .8, 1)), { size: 36, color: C.warm, dy: -48 }); });
      // the law runs along the whole border
      const lw = win2(T, S(26) - .1, S(27) + .2, .4, .4);
      if (lw > 0) { dashPts(KZRIM, easeIO(seg(T, S(26), S(26) + 2.2)), lw, C.keyHi, 7, [4, 0]); mapPill([67, 52.5], L.law, lw * ap(T, WT(26, 1), .3), { size: 40, color: C.key, dy: 0 }); }
    }
    const mixC = T => seg(T, WT(25, 2), WT(25, 2) + 1) > .5 ? C.key : C.warm;
    // ---------------------------------------------------------------- panels
    function hud(T) {
      // calendar leaf
      const cl = win2(T, .3, S(3) - .1, .4, .3);
      if (cl > 0) { const x = W / 2, y = 640, s = lerp(.85, 1, easeBack(cl)), fl = Math.sin(T * 2) * .03;
        ctx.save(); ctx.globalAlpha = cl; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(fl); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 30;
        rr(ctx, -130, -120, 260, 250, 20); ctx.fillStyle = '#f6f4ee'; ctx.fill(); ctx.shadowColor = 'transparent';
        ctx.save(); rr(ctx, -130, -120, 260, 250, 20); ctx.clip(); ctx.fillStyle = C.warn; ctx.fillRect(-130, -120, 260, 64); ctx.restore();
        txt(L.month, 0, -74, { size: 38, weight: 800, color: '#fff', shadow: 0, ls: 3 }); txt('25', 0, 92, { size: 150, weight: 900, fam: 'IT', color: BRN, shadow: 0 });
        ctx.restore(); }
      // sovereignty counter
      const cn = win2(T, S(14) - .1, S(23) - .1, .4, .4);
      if (cn > 0) { const n = count(T); plate(n + ' / 15', W / 2, 1300, 72, cn, { fill: n >= 15 ? C.key : C.pill, color: n >= 15 ? G.BR.navy : '#fff', stroke: rgba(C.key, .7) }); }
      portrait('nazarbayev', L.naz[0], L.naz[1], win2(T, S(18) + .2, S(20) + .3, .4, .3), { y: 1065, top: .12 });
      const kd = win2(T, WT(20, 3) - .1, S(21) + .3, .3, .4); if (kd > 0) plate(L.kaz, W / 2, 1120, 80, kd, { fill: C.key, pop: 1 });
      const rp = win2(T, S(29) - .1, S(30) - .05, .4, .3);
      if (rp > 0) { G.dim(.35 * rp); const s = lerp(1.2, 1, easeOut(seg(T, S(29) - .1, S(29) + .4)));
        ctx.save(); ctx.translate(W / 2, 1130); ctx.scale(s, s); txt(L.rep[0], 0, 0, { size: 110, weight: 900, fam: 'IT', color: C.acc, alpha: rp, sb: 30 });
        txt(L.rep[1], 0, 100, { size: KK ? 66 : 70, weight: 900, fam: 'IT', alpha: rp, sb: 30 }); ctx.restore(); }
    }
    const BRN = G.BR.navy;
    const CB = chibi(G, {
      bg: [['hall', S(20) - .1, S(22) + .4]],
      fg: [['oilman', S(9), S(11) + .5, 830, 400], ['deputy', S(20) + .2, S(22) + .4, 540, 440]]
    });
    return { L, keys, cam, map, hud: T => { CB.bg(T); hud(T); CB.fg(T); }, hookY: 380, rowsAt: [[31, 0], [32, 0], [33, 0], [33, -1]] };
  }
};
