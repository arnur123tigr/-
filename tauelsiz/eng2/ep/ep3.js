import { chibi } from './chibi.js';
// Тәуелсіздікке жол · 3: «Әлем таныды · Кто признал нас первым?»
export default {
  sprites: ['dipl_kz','dipl_tr','dipl_cn'],
  bgs: ['un'],
  teaser: 3,
  build(G) {
    const { ctx, W, H, KK, C, SH, S, E, WT, IX, P, clamp, lerp, seg, ease, easeOut, easeIO, easeBack, ap, win2, txt, line, pill, mapPill, plate, card, rr, glowDot, place,
      dashPts, arrowPath, arrow, camTrack, rgba, hash, territory, town, counter, portrait, stamp, fillR, strokeR, gcArc, arc3, bigMark, dim, font } = G;
    const GOLD = C.gold;
    const L = KK ? {
      hook: '1 КҮН', hookSize: 190, title: 'Әлем таныды', sub: '1991–1992', cent: 'XX ғ.',
      rows: [['16.12.1991', 'Тәуелсіздік туралы заң'], ['Түркия', 'бірінші таныды'], ['02.03.1992', 'БҰҰ мүшесі'], ['04.06.1992', 'Ту, Елтаңба, Әнұран']],
      nextT: 'Ядролық мұра', nextD: '1410', nextC: '#E8502F',
      alm: 'Алматы', d16: '16.12.1991', need: ['ТАНУ', 'КЕРЕК'], emb: 'Елшілік', agr: 'Келісім', trade: 'Сауда',
      tur: '№1 · Түркия · 16.12.1991', ank: 'Анкара', turk: 'Түркі әлемі', usa: 'АҚШ · 25.12.1991', chn: 'Қытай · 27.12.1991', was: 'Вашингтон', pek: 'Пекин',
      many: 'ондаған ел', un: 'БҰҰ', ny: 'Нью-Йорк', unm: '02.03.1992 · БҰҰ мүшесі', sym: '04.06.1992 · Рәміздер', before: ['ТУДАН БҰРЫН', 'ТАНЫДЫ'] }
    : {
      hook: '1 ДЕНЬ', hookSize: 190, title: 'Мир признал', sub: '1991–1992', cent: 'XX век',
      rows: [['16.12.1991', 'Закон о независимости'], ['Турция', 'признала первой'], ['02.03.1992', 'член ООН'], ['04.06.1992', 'Флаг, Герб, Гимн']],
      nextT: 'Ядерное наследство', nextD: '1410', nextC: '#E8502F',
      alm: 'Алматы', d16: '16.12.1991', need: ['НУЖНО', 'ПРИЗНАНИЕ'], emb: 'Посольства', agr: 'Договоры', trade: 'Торговля',
      tur: '№1 · Турция · 16.12.1991', ank: 'Анкара', turk: 'Тюркский мир', usa: 'США · 25.12.1991', chn: 'Китай · 27.12.1991', was: 'Вашингтон', pek: 'Пекин',
      many: 'десятки стран', un: 'ООН', ny: 'Нью-Йорк', unm: '02.03.1992 · член ООН', sym: '04.06.1992 · Символы', before: ['ПРИЗНАЛИ', 'РАНЬШЕ ФЛАГА'] };
    const keys = KK ? { g: ['он алты', 'тәуелсіздік', 'қазақстан', 'таны', 'туыс', 'тамыры', 'бірінші', 'екінші наурыз', 'төртінші маусым', 'туымыз', 'рәміз', 'мүше'],
                       o: ['түркия', 'америка', 'қытай', 'ондаған', 'біріккен', 'бұұ'], r: ['жоқсың', 'қауіпті', 'ядролық', 'оқтұмсық'] }
      : { g: ['шестнадцат', 'независим', 'казахстан', 'призна', 'родствен', 'корн', 'первым', 'первой', 'второе марта', 'четвёртого июня', 'четвёртое июня', 'флаг', 'символ', 'член'],
          o: ['турция', 'соединённ', 'китай', 'десятки', 'организац', 'оон'], r: ['нет на карте', 'опасное', 'ядерн', 'боеголов'] };
    const ALM = [76.93, 43.25], ANK = [32.86, 39.93], WAS = [-77.04, 38.9], PEK = [116.4, 39.9], NY = [-74.0, 40.71];
    const w = (i, a, b) => WT(i, KK ? a : b);
    const TIMES = { TUR: w(16, 5, 6), USA: WT(19, 3), CHN: WT(20, 2) };
    const REST = Object.keys(SH.rec).filter(k => !TIMES[k]);
    const litT = k => TIMES[k] ?? (S(21) + .1 + hash(REST.indexOf(k) * 3.7 + 1) * 2.3);
    // ---------------------------------------------------------------- camera
    const K = [
      [0, { lon: 66, lat: 42, range: 4.2, tilt: 4 }], [S(2), { lon: 56, lat: 40, range: 4.3, tilt: 6, head: 6 }], [S(3) + .3, { lon: 70, lat: 44, range: 2.0, tilt: 14 }],
      [E(5) + .3, { lon: 67, lat: 46, range: 2.4, tilt: 8 }], [S(7), { lon: 67, lat: 47, range: 2.6, tilt: 8 }], [S(9), { lon: 67, lat: 45, range: 3.6, tilt: 6 }],
      [S(12) + .4, { lon: 67, lat: 45, range: 3.4, tilt: 6 }], [S(13), { lon: 62, lat: 44, range: 3.8, tilt: 6, head: -4 }], [S(15), { lon: 72, lat: 44, range: 3.8, tilt: 6, head: 4 }],
      [S(16) + .2, { lon: 54, lat: 43, range: 2.7, tilt: 10 }], [S(18) + .8, { lon: 56, lat: 44, range: 2.8, tilt: 10 }],
      [S(19) + .2, { lon: 0, lat: 72, range: 4.6, tilt: 2 }], [S(20), { lon: 10, lat: 70, range: 4.6, tilt: 2 }],
      [S(20) + .6, { lon: 96, lat: 44, range: 3.0, tilt: 8 }], [S(21) + .3, { lon: 45, lat: 32, range: 5.4, tilt: 2 }], [S(22), { lon: 30, lat: 34, range: 5.4, tilt: 2 }],
      [S(22) + 2, { lon: -60, lat: 40, range: 2.6, tilt: 8 }], [S(23) + .4, { lon: -72, lat: 40.5, range: 1.6, tilt: 14 }], [S(28), { lon: -73, lat: 40.6, range: 1.5, tilt: 16 }],
      [S(29) + .5, { lon: 30, lat: 40, range: 5.0, tilt: 4 }], [S(IX.teaser), { lon: 60, lat: 44, range: 3.6, tilt: 6 }], [S(IX.teaser + 1), { lon: 69, lat: 48, range: 1.9, tilt: 12 }],
      [G.END, { lon: 70, lat: 48, range: 1.8, tilt: 14 }],
    ];
    const cam = T => camTrack(K, T);
    function globe(T) { const u = G.globeMat.uniforms; u.expo.value = .75; u.sat.value = .55; }
    // ---------------------------------------------------------------- map
    const HOPS = [[35, 39.5], [100, 35], [55, 32], [78, 22], [60, 60], [103, 47]];
    const ARC_T = gcArc(ALM, ANK, 60, .1), ARC_U = gcArc(ALM, WAS, 90, .12), ARC_C = gcArc(ALM, PEK, 60, .1), ARC_N = gcArc(ALM, NY, 90, .12);
    const ROOT = arrowPath([87.5, 49.2], [35, 39.5], -.08, 60);
    const SILO = [[66.32, 51.1], [81.17, 49.2]];
    function map(T, c) {
      // Kazakhstan green; it blinks out for a moment («тебя нет на карте»)
      const off = win2(T, w(12, 2, 3), w(12, 2, 3) + 1.1, .08, .3);
      territory([{ rings: SH.c_KAZ, col: C.key, a: 1, hi: C.keyHi }], .95 * (1 - .92 * off), { glow: .35, rim: 1 });
      // the "?" hops between countries
      const qa = win2(T, .4, S(3) + .1, .3, .3);
      if (qa > 0) { const i = Math.min(HOPS.length - 1, Math.floor(seg(T, .6, S(3) - .3) * HOPS.length)), q = HOPS[i], p = P(q[0], q[1]); if (p[2]) bigMark(p[0], p[1], '?', qa, GOLD, T); }
      const al = clamp(win2(T, S(3) - .1, S(6), .4, .4) + win2(T, S(16) - .1, S(21), .4, .4)); if (al > 0) town(ALM, L.alm, al, C.key, { size: 34 });
      // the Soviet frame falls apart
      const fr = win2(T, S(6), S(9) + .2, .4, .2), br = easeIO(seg(T, S(8) + .2, S(8) + 2.2));
      if (fr > 0) { ctx.save(); ctx.globalAlpha = fr * (1 - br);
        for (const r of SH.ussr) { const pts = r.map(q => [q[0] + (q[0] - 67) * .25 * br, q[1] + (q[1] - 48) * .25 * br - 3 * br * br]); dashPts(pts, 1, 1, C.warn, 6 - 3 * br, [26 - 10 * br, 14 + 30 * br]); }
        ctx.restore(); }
      // recognition: gold countries and arcs from Almaty
      const rec = win2(T, S(16) - .1, S(29) + .4, .3, .6);
      if (rec > 0) {
        const parts = Object.keys(SH.rec).map(k => ({ rings: SH.rec[k], col: GOLD, a: easeOut(seg(T, litT(k) - .1, litT(k) + .5)), hi: '#fff3c4', rim: .8 }));
        territory(parts, rec, { glow: .25, rim: .6, color: .75 });
        const flash = (k, q) => { const t = litT(k), f = win2(T, t - .05, t + 1.4, .15, .8); if (f > 0) { const p = P(q[0], q[1]); if (p[2]) glowDot(p[0], p[1], 170 * f, '#fff3c4', .8 * f); } };
        flash('TUR', [35, 39]); flash('USA', [-98, 39]); flash('CHN', [104, 35]);
        arc3(ARC_T, easeIO(seg(T, S(16) + .2, TIMES.TUR)), GOLD, rec * (1 - .5 * seg(T, S(19), S(19) + .5)), 7);
        arc3(ARC_U, easeIO(seg(T, S(19), TIMES.USA)), GOLD, rec * win2(T, S(19) - .1, S(21) + .5, .2, .5), 7);
        arc3(ARC_C, easeIO(seg(T, S(20) - .2, TIMES.CHN)), GOLD, rec * win2(T, S(20) - .3, S(21) + .5, .2, .5), 7);
        const tp = win2(T, TIMES.TUR - .1, S(19), .3, .4); if (tp > 0) { town(ANK, L.ank, tp, GOLD, { size: 32, dy: 50 }); mapPill([35, 41.5], L.tur, tp * ap(T, TIMES.TUR + .2, .3), { size: 36, color: GOLD, dy: -70 }); }
        const up = win2(T, TIMES.USA - .1, S(20) + .3, .3, .4); if (up > 0) { town(WAS, L.was, up, GOLD, { size: 30, dy: 50 }); mapPill([-98, 44], L.usa, up, { size: 36, color: GOLD, dy: -40 }); }
        const cp = win2(T, TIMES.CHN - .1, S(21) + .3, .3, .4); if (cp > 0) { town(PEK, L.pek, cp, GOLD, { size: 30, dy: 50 }); mapPill([102, 36], L.chn, cp, { size: 36, color: GOLD, dy: -60 }); }
      }
      // Turkic roots: a thin line from the Altai to Anatolia
      const rt = win2(T, S(17) - .1, S(19), .4, .4);
      if (rt > 0) { dashPts(ROOT, easeIO(seg(T, S(17), S(17) + 1.8)), rt, '#fff3c4', 3, [3, 9]); mapPill([62, 46.5], L.turk, rt * ap(T, S(17) + .4, .4), { size: 32, color: GOLD, dy: 0 }); }
      // to the UN
      const un = win2(T, S(22) - .1, S(23) + .6, .4, .4);
      if (un > 0) { arc3(ARC_N, easeIO(seg(T, S(22), S(22) + 2.2)), C.cold, un * (1 - seg(T, S(24), S(25))), 6); town(NY, L.ny + ' · ' + L.un, un * ap(T, S(22) + 1.6, .4), C.cold, { size: 36 }); }
      // teaser: silos blink red
      const tz = win2(T, S(IX.teaser + 1) - .3, G.END + 9, .4, 0);
      if (tz > 0) SILO.forEach((q, i) => { const p = P(q[0], q[1]); if (!p[2]) return; const f = .5 + .5 * Math.sin(T * 7 + i * 2); glowDot(p[0], p[1], 80, C.warn, tz * (.4 + .6 * f));
        for (let k = 0; k < 6; k++) { const pp = P(q[0] + Math.cos(k * 1.05 + i) * .9, q[1] + Math.sin(k * 1.05 + i) * .5); if (pp[2]) place(pp, C.warn, tz * (.6 + .4 * Math.sin(T * 9 + k)), 5, 18); } });
    }
    // ---------------------------------------------------------------- the flag of Kazakhstan, drawn
    function kzFlag(x, y, w, h, fill, T) {      // fill 0..1: from a blank cloth to the blue flag with sun, eagle and ornament
      ctx.save(); ctx.translate(x, y); ctx.beginPath();
      const wave = i => 5 * Math.sin(T * 5 - i * .6) * i / 12;
      ctx.moveTo(0, 0); for (let i = 0; i <= 12; i++) ctx.lineTo(w * i / 12, wave(i)); for (let i = 12; i >= 0; i--) ctx.lineTo(w * i / 12, h + wave(i)); ctx.closePath();
      ctx.save(); ctx.clip(); ctx.fillStyle = '#d9dde6'; ctx.fillRect(-5, -10, w + 10, h + 20);
      if (fill > 0) { ctx.globalAlpha = fill; ctx.fillStyle = '#00AFCA'; ctx.fillRect(-5, -10, w + 10, h + 20);
        const cx = w * .55, cy = h * .4, r = h * .16; ctx.fillStyle = '#FEC50C'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
        for (let i = 0; i < 32; i++) { const a = i / 32 * 6.283; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a - .05) * r * 1.2, cy + Math.sin(a - .05) * r * 1.2); ctx.lineTo(cx + Math.cos(a) * r * 1.75, cy + Math.sin(a) * r * 1.75); ctx.lineTo(cx + Math.cos(a + .05) * r * 1.2, cy + Math.sin(a + .05) * r * 1.2); ctx.fill(); }
        ctx.beginPath(); const ey = h * .72; ctx.moveTo(cx - w * .26, ey - h * .1); ctx.quadraticCurveTo(cx - w * .1, ey + h * .02, cx, ey + h * .06); ctx.quadraticCurveTo(cx + w * .1, ey + h * .02, cx + w * .26, ey - h * .1);
        ctx.quadraticCurveTo(cx + w * .1, ey + h * .1, cx, ey + h * .13); ctx.quadraticCurveTo(cx - w * .1, ey + h * .1, cx - w * .26, ey - h * .1); ctx.fill();
        for (let k = 0; k < 6; k++) { const yy = h * (k + .5) / 6; ctx.beginPath(); ctx.moveTo(w * .04, yy - h * .05); ctx.lineTo(w * .1, yy); ctx.lineTo(w * .04, yy + h * .05); ctx.lineTo(w * .07, yy); ctx.closePath(); ctx.fill(); } }
      ctx.restore(); ctx.restore();
    }
    function poles(T, a) {
      if (a <= 0) return; dim(.55 * a); const base = 1290, n = 7, gap = 136, x0 = W / 2 - gap * 3;
      const COLS = [['#c8102e', '#fff', '#003da5'], ['#009b3a', '#fedf00', '#002776'], ['#de2910', '#ffde00', '#de2910'], ['#ffffff', '#d52b1e', '#0039a6'], ['#000', '#dd0000', '#ffce00'], ['#0055a4', '#fff', '#ef4135']];
      const raise = easeIO(seg(T, WT(24, 0), S(25) + .6)), fillF = easeIO(seg(T, w(27, 3, 6), w(27, 3, 6) + 1.4)), mid = 3;
      for (let i = 0; i < n; i++) {
        const x = x0 + i * gap, ph = i === mid ? 560 : 500; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#e8e8ee'; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x, base); ctx.lineTo(x, base - ph); ctx.stroke(); ctx.fillStyle = '#e8e8ee'; ctx.beginPath(); ctx.arc(x, base - ph, 7, 0, 7); ctx.fill(); ctx.restore();
        if (i === mid) { const fy = lerp(base - 90, base - ph + 8, raise); ctx.save(); ctx.globalAlpha = a * ap(T, WT(24, 0) - .2, .3); kzFlag(x + 3, fy, 190, 104, fillF, T); ctx.restore(); }
        else { const c3 = COLS[(i + (i > mid ? -1 : 0)) % COLS.length], fw = 100, fh = 62, fy = base - ph + 8; ctx.save(); ctx.globalAlpha = a * .75;
          for (let k = 0; k < 3; k++) { ctx.fillStyle = c3[k]; ctx.fillRect(x + 3, fy + k * fh / 3, fw, fh / 3 + 1); } ctx.restore(); }
      }
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(x0 - 60, base, gap * 6 + 120, 5); ctx.restore();
    }
    // ---------------------------------------------------------------- panels
    function hud(T) {
      const d16 = win2(T, S(7) - .1, S(9) - .05, .3, .3); if (d16 > 0) plate(L.d16, W / 2, 1250, 72, d16, { fill: C.key, pop: 1 });
      const nd = win2(T, S(10) - .1, S(11) - .05, .35, .3);
      if (nd > 0) { const s = lerp(1.2, 1, easeOut(seg(T, S(10) - .1, S(10) + .4))); ctx.save(); ctx.translate(W / 2, 1150); ctx.scale(s, s);
        txt(L.need[0], 0, 0, { size: 110, weight: 900, fam: 'IT', color: GOLD, alpha: nd, sb: 30 }); txt(L.need[1], 0, 104, { size: 92, weight: 900, fam: 'IT', alpha: nd, sb: 30 }); ctx.restore(); }
      const pl = win2(T, S(11) - .1, S(12) + .2, .3, .3);
      [[L.emb, 0], [L.agr, 1], [L.trade, 2]].forEach(([n, j]) => { const k = pl * ap(T, w(11, 1 + j, 2 + j) - .1, .3); if (k > 0) pill(n, W / 2 + (j - 1) * 320, 1250, k, { size: 36, color: GOLD }); });
      const mn = win2(T, w(21, 3, 5) - .1, S(22) + .3, .3, .4); if (mn > 0) plate(L.many, W / 2, 1260, 64, mn, { fill: GOLD, pop: 1 });
      // flags
      const fp = win2(T, S(23) + .3, S(29) - .1, .5, .4); poles(T, fp);
      const um = win2(T, WT(24, 0), S(26) - .1, .3, .3); if (um > 0) pill(L.unm, W / 2, 1380, um, { size: 40, color: C.cold });
      const sy = win2(T, w(27, 3, 6), S(28) - .1, .3, .3); if (sy > 0) pill(L.sym, W / 2, 1380, sy, { size: 40, color: C.key });
      const bf = win2(T, S(28) - .1, S(29) - .05, .35, .3);
      if (bf > 0) { const s = lerp(1.2, 1, easeOut(seg(T, S(28) - .1, S(28) + .4))); ctx.save(); ctx.translate(W / 2, 520); ctx.scale(s, s);
        txt(L.before[0], 0, 0, { size: 96, weight: 900, fam: 'IT', color: GOLD, alpha: bf, sb: 30 }); txt(L.before[1], 0, 96, { size: 96, weight: 900, fam: 'IT', alpha: bf, sb: 30 }); ctx.restore(); }
    }
    const CB = chibi(G, {
      bg: [['un', S(22) - .1, S(25) + .5]],
      fg: [['dipl_kz', S(16), S(21) + .4, 220, 380], ['dipl_tr', S(16) + .3, S(21) + .4, 540, 380], ['dipl_cn', WT(20, 0), S(21) + .4, 860, 380],
        ['dipl_kz', S(24), S(25) + .5, 540, 460]]
    });
    return { L, keys, cam, globe, map, hud: T => { CB.bg(T); hud(T); CB.fg(T); }, rowsAt: [[30, 0], [31, 0], [32, 0], [33, 0]] };
  }
};
