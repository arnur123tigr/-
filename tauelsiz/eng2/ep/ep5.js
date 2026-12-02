import { chibi } from './chibi.js';
// Тәуелсіздікке жол · 5: «Шекара · Ни одного столба»
export default {
  sprites: ['surveyor','dipl_kz','dipl_cn','border'],
  bgs: ['border'],
  teaser: 3,
  build(G) {
    const { ctx, W, H, KK, C, SH, S, E, WT, IX, P, clamp, lerp, seg, ease, easeOut, easeIO, easeBack, ap, win2, txt, line, pill, mapPill, plate, card, rr, glowDot, place,
      dashPts, arrowPath, arrow, camTrack, rgba, hash, territory, town, counter, portrait, stamp, fillR, strokeR, hatch, dest, cum, along, noise1, dim, font } = G;
    const w = (i, a, b) => WT(i, KK ? a : b);
    const L = KK ? {
      hook: '0 БАҒАНА', hookSize: 150, title: 'Шекара', sub: '1994–2005', cent: 'XX–XXI ғғ.',
      rows: [['1994', 'Қытаймен шекара келісімі'], ['2005', 'Ресеймен шекара шарты'], ['7 500+ км', 'Ресеймен, ең ұзын'], ['5', 'көрші мемлекет']],
      nextT: 'Теңге', nextD: '15.11.1993',
      d16: '16.12.1991', nb: ['Ресей', 'Қытай', 'Қырғызстан', 'Өзбекстан', 'Түрікменстан'], km13: '13 000+ км', msk: 'Мәскеу', disp: 'Даулы жер',
      d94: '26.04.1994 · Алматы', y97: '1997', y98: '1998', shot: ['БІР ОҚ', 'АТЫЛМАДЫ'], longest: 'Әлемдегі ең ұзын үздіксіз құрлық шекарасы', d05: '18.01.2005 · Мәскеу', yrs: '1991 → 2005', km: 'км' }
    : {
      hook: '0 СТОЛБОВ', hookSize: 150, title: 'Граница', sub: '1994–2005', cent: 'XX–XXI вв.',
      rows: [['1994', 'Соглашение о границе с Китаем'], ['2005', 'Договор о границе с Россией'], ['7 500+ км', 'с Россией, самая длинная'], ['5', 'соседних государств']],
      nextT: 'Тенге', nextD: '15.11.1993',
      d16: '16.12.1991', nb: ['Россия', 'Китай', 'Кыргызстан', 'Узбекистан', 'Туркменистан'], km13: '13 000+ км', msk: 'Москва', disp: 'Спорная земля',
      d94: '26.04.1994 · Алматы', y97: '1997', y98: '1998', shot: ['БЕЗ ЕДИНОГО', 'ВЫСТРЕЛА'], longest: 'Самая длинная непрерывная сухопутная граница', d05: '18.01.2005 · Москва', yrs: '1991 → 2005', km: 'км' };
    const keys = KK ? { g: ['қазақстан', 'шекара', 'бағана', 'келісім', 'шарт', 'он алты', 'тоқсан', 'екі мың', 'жартысынан', 'бір оқ', 'ең ұзын', 'бес', 'теңге'], r: ['мәскеу', 'даулы', 'ешкім'], o: ['ресей', 'қытай', 'көрші'] }
      : { g: ['казахстан', 'границ', 'столб', 'соглашен', 'договор', 'шестнадцат', 'девяносто', 'две тысячи', 'больше половины', 'без единого', 'самая длинная', 'пять', 'тенге'], r: ['москв', 'спорн', 'никто'], o: ['росси', 'китай', 'сосед'] };
    const MSK = [37.62, 55.75], ALM = [76.93, 43.25];
    const big = rs => rs.slice().sort((a, b) => b.length - a.length)[0];
    const KZRIM = big(SH.c_KAZ);
    const BL = k => { const ls = SH['b_' + k]; return ls.slice().sort((a, b) => b.length - a.length)[0]; };
    const B = { RUS: BL('RUS'), CHN: BL('CHN'), KGZ: BL('KGZ'), UZB: BL('UZB'), TKM: BL('TKM') };
    if (B.RUS[0][0] > B.RUS[B.RUS.length - 1][0]) B.RUS.reverse();
    const NBP = [[60, 56], [86, 44], [74.5, 41.6], [63.5, 41], [58.5, 39.5]];
    // disputed spots along the Chinese border
    const DCH = cum(B.CHN), SPOTS = [.12, .38, .62, .86].map((f, i) => { const q = along(B.CHN, DCH, DCH[DCH.length - 1] * f); return { q, r: 55 + 25 * hash(i + 2) }; });
    const circ = (q, km) => Array.from({ length: 41 }, (_, i) => dest(q[0], q[1], i * 9, km * (1 + .18 * noise1(i * .7 + q[0]))));
    // ---------------------------------------------------------------- camera
    const K = [
      [0, { lon: 67, lat: 48, range: 2.2, tilt: 8 }], [S(2), { lon: 67, lat: 48, range: 2.0, tilt: 10 }], [S(3) + .3, { lon: 66, lat: 44, range: 2.6, tilt: 12 }],
      [E(5) + .3, { lon: 67, lat: 47, range: 2.3, tilt: 8 }], [S(7), { lon: 68, lat: 47, range: 2.6, tilt: 8, oy: -.05 }], [S(8) + .3, { lon: 58, lat: 49, range: 3.0, tilt: 8 }],
      [S(10) + .3, { lon: 81, lat: 45, range: 1.25, tilt: 20 }], [S(11), { lon: 80, lat: 45, range: 1.4, tilt: 18 }], [S(13), { lon: 74, lat: 46, range: 1.9, tilt: 14, head: 8 }],
      [S(14) + .3, { lon: 79, lat: 45, range: 1.3, tilt: 20 }], [S(18) + .3, { lon: 81, lat: 45.5, range: 1.15, tilt: 22, head: 6 }],
      [S(20) + .2, { lon: 52, lat: 50, range: .85, tilt: 30, head: 70 }], [E(21), { lon: 75, lat: 53, range: .95, tilt: 30, head: 80 }], [S(22) + 1, { lon: 84, lat: 51, range: 1.0, tilt: 28, head: 90 }],
      [S(23) + .4, { lon: 67, lat: 50, range: 2.1, tilt: 12 }], [S(25) + .3, { lon: 66, lat: 45, range: 1.8, tilt: 16 }], [S(27), { lon: 67, lat: 47.5, range: 2.1, tilt: 10 }],
      [S(29), { lon: 67, lat: 48, range: 2.2, tilt: 8 }], [S(IX.teaser), { lon: 67, lat: 48, range: 2.2, tilt: 8 }], [G.END, { lon: 64, lat: 48.5, range: 2.4, tilt: 10 }],
    ];
    const cam = T => camTrack(K, T);
    // ---------------------------------------------------------------- helpers
    function posts(pts, prog, a, everyKm = 120) {
      if (a <= 0 || prog <= 0) return; const d = cum(pts), tot = d[d.length - 1] * clamp(prog);
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#fff'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 8;
      for (let s = 0; s <= tot; s += everyKm) { const q = along(pts, d, s), p = P(q[0], q[1]); if (!p[2]) continue; const k = clamp((tot - s) / 200); ctx.fillRect(p[0] - 2.5, p[1] - 20 * k, 5, 20 * k); }
      ctx.restore();
    }
    function wline(pts, prog, a, col = '#fff', wd = 5) { dashPts(pts, prog, a, col, wd, [4, 0]); }
    // ---------------------------------------------------------------- map
    function map(T, c) {
      const solid = easeIO(seg(T, S(2) + .2, S(2) + 2)), fin = easeIO(seg(T, S(27) - .2, S(27) + 1.4));
      territory([{ rings: SH.c_KAZ, col: C.key, a: 1, rim: 0 }], lerp(.25, .95, fin), { glow: lerp(.08, .35, fin), rim: 0 });
      // the outline: dashed and flickering, then solid
      const fl = solid < 1 ? .7 + .3 * Math.sin(T * 13) * Math.sin(T * 7) : 1;
      dashPts(KZRIM, 1, fl * (1 - solid * .0), solid > .5 ? C.keyHi : '#fff', 4, solid > .5 ? [4, 0] : [14, 16]);
      if (fin > 0) { dashPts(KZRIM, 1, fin, '#fff', 6, [4, 0]); }
      // neighbours
      const nb = win2(T, S(7) - .1, S(8), .3, .4);
      L.nb.forEach((n, i) => { const k = nb * ap(T, S(7) + .3 + i * .35, .3); if (k > 0) mapPill(NBP[i], n, k, { size: 34, color: '#c8cdd8', dy: 0 }); });
      // Moscow's careless pencil
      const pc = win2(T, S(8) - .1, S(10), .3, .4);
      if (pc > 0) { town(MSK, L.msk, pc, C.warn, { size: 36 }); arrow(arrowPath(MSK, [62, 46], .12, 40), easeOut(seg(T, S(8), S(8) + 1)), C.warn, pc, 6);
        ['c_KAZ', 'c_UZB', 'c_KGZ', 'c_TKM'].forEach((k, i) => { const r = big(SH[k]).map((q, j) => [q[0] + noise1(j * .3 + i * 9) * .35, q[1] + noise1(j * .3 + i * 9 + 40) * .25]);
          dashPts(r, easeIO(seg(T, S(8) + .8 + i * .4, S(8) + 2.6 + i * .4)), pc * .9, C.warn, 3, [4, 0]); }); }
      // the Chinese border: disputed spots, then the agreement line and the split
      const sp = win2(T, S(10) - .1, S(20) + .3, .4, .5), split = easeIO(seg(T, S(18) + .2, S(18) + 1.6));
      if (sp > 0) SPOTS.forEach((s, i) => {
        const k = sp * ap(T, S(10) + .3 + i * .25, .3); if (k <= 0) return; const half = easeIO(seg(T, S(16) + .3 + i * .25, S(16) + 1 + i * .25));
        if (split < 1) hatch([circ(s.q, s.r)], C.warn, k * (1 - split));
        if (half > 0 && split < 1) { const a0 = dest(s.q[0], s.q[1], 0, s.r * 1.2), a1 = dest(s.q[0], s.q[1], 180, s.r * 1.2), p0 = P(a0[0], a0[1]), p1 = P(a1[0], a1[1]);
          ctx.save(); ctx.globalAlpha = k * half; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); ctx.restore(); }
        if (split > 0) { const g = dest(s.q[0], s.q[1], 300, s.r * .25 * split), r = dest(s.q[0], s.q[1], 120, s.r * .45 * split);
          fillR([circ(g, s.r * .78)], C.key, k * split * .85); fillR([circ(r, s.r * .5)], '#8c93a3', k * split * .85); }
      });
      const dl = win2(T, S(10) + .3, S(13), .3, .4); if (dl > 0) mapPill([SPOTS[1].q[0] + 1.5, SPOTS[1].q[1] + 1.4], L.disp, dl, { size: 36, color: C.warn, dy: 0 });
      const cl = win2(T, S(15) - .1, G.END + 9, .3, 0); if (cl > 0) wline(B.CHN, easeIO(seg(T, S(15), S(15) + 2)), cl);
      // the Russian border: the longest
      const rl = win2(T, S(20) - .1, G.END + 9, .3, 0);
      if (rl > 0) { const gl = win2(T, S(22) - .1, S(23) + .3, .3, .4); wline(B.RUS, easeIO(seg(T, S(20) + .2, E(21))), rl, gl > 0 ? '#fff' : '#e8ecf5', 5 + 4 * gl);
        if (gl > 0) dashPts(B.RUS, 1, gl * (.5 + .3 * Math.sin(T * 4)), '#ffffff', 16, [4, 0]); }
      posts(B.RUS, easeIO(seg(T, S(24) + .4, S(25) + .5)), win2(T, S(24) + .3, G.END + 9, .3, 0), 140);
      const so = win2(T, S(25) - .1, G.END + 9, .3, 0);
      ['KGZ', 'UZB', 'TKM'].forEach((k, i) => { const u = easeIO(seg(T, S(25) + .2 + i * .4, S(26) + .4 + i * .3)); wline(B[k], u, so); posts(B[k], u, so, 110); });
      posts(B.CHN, easeIO(seg(T, S(26), S(26) + 1.5)), win2(T, S(26) - .1, G.END + 9, .3, 0), 110);
    }
    // ---------------------------------------------------------------- panels
    function hud(T) {
      const d16 = win2(T, S(2) - .1, S(3), .3, .3); if (d16 > 0) plate(L.d16, W / 2, 1250, 72, d16, { fill: C.key, pop: 1 });
      const km = win2(T, w(7, 3, 4) - .2, S(8) + .3, .3, .4); if (km > 0) counter(T, 13000, w(7, 3, 4) - .2, w(7, 3, 4) + 1.2, W / 2, 1260, 110, C.acc, km, { suf: '+ км', step: 100 });
      const d4 = win2(T, S(14) - .1, S(16), .3, .3); if (d4 > 0) plate(L.d94, W / 2, 1250, 60, d4, { fill: C.key, pop: 1 });
      const y7 = win2(T, S(17) - .1, S(18) + .2, .3, .3);
      if (y7 > 0) { pill(L.y97, W / 2 - 130, 1250, y7 * ap(T, w(17, 1, 1), .3), { size: 44, color: C.key }); pill(L.y98, W / 2 + 130, 1250, y7 * ap(T, w(17, 3, 4), .3), { size: 44, color: C.key }); }
      const pc = win2(T, S(18) + .6, S(19) - .05, .3, .3); if (pc > 0) plate('57%', W / 2, 1250, 80, pc, { fill: C.key, pop: 1 });
      const sh = win2(T, S(19) - .1, S(20) - .05, .35, .3);
      if (sh > 0) { const s = lerp(1.2, 1, easeOut(seg(T, S(19) - .1, S(19) + .4))); ctx.save(); ctx.translate(W / 2, 1130); ctx.scale(s, s);
        txt(L.shot[0], 0, 0, { size: 104, weight: 900, fam: 'IT', color: C.key, alpha: sh, sb: 30 }); txt(L.shot[1], 0, 100, { size: 96, weight: 900, fam: 'IT', alpha: sh, sb: 30 }); ctx.restore(); }
      const k7 = win2(T, S(21) - .2, S(22) + .2, .3, .4); if (k7 > 0) counter(T, 7500, S(21) - .2, E(21), W / 2, 1260, 120, '#fff', k7, { suf: '+ км', step: 100 });
      const lg = win2(T, S(22) - .1, S(23) - .05, .3, .3); if (lg > 0) { ctx.save(); ctx.globalAlpha = lg; card(W / 2, 1230, 960, 150, 1, rgba('#ffffff', .5)); ctx.restore();
        const ws = L.longest.split(' '), h = Math.ceil(ws.length / 2); txt(ws.slice(0, h).join(' '), W / 2, 1220, { size: 42, weight: 800, alpha: lg, shadow: 0 }); txt(ws.slice(h).join(' '), W / 2, 1272, { size: 42, weight: 800, alpha: lg, shadow: 0, color: C.acc }); }
      const d5 = win2(T, S(24) - .1, S(25), .3, .3); if (d5 > 0) plate(L.d05, W / 2, 1250, 60, d5, { fill: C.key, pop: 1 });
      const yr = win2(T, S(27) - .1, S(29) - .05, .35, .3);
      if (yr > 0) { const s = lerp(1.2, 1, easeOut(seg(T, S(27) - .1, S(27) + .4))); ctx.save(); ctx.translate(W / 2, 1200); ctx.scale(s, s);
        line([['1991', '#fff'], ['  →  ', C.acc], ['2005', C.key]], 0, 0, { size: 120, weight: 900 }); ctx.restore(); }
    }
    const CB = chibi(G, {
      bg: [['border', S(26) - .1, S(28) + .5]],
      fg: [['surveyor', S(8), S(10) - .1, 860, 400], ['dipl_kz', S(14), S(19) + .3, 280, 380], ['dipl_cn', S(14) + .3, S(19) + .3, 800, 380],
        ['border', S(26) + .2, S(28) + .5, 760, 460], ['surveyor', S(26) + .5, S(28) + .5, 300, 420]]
    });
    return { L, keys, cam, map, hud: T => { CB.bg(T); hud(T); CB.fg(T); }, rowsAt: [[30, 0], [31, 0], [32, 0], [33, 0]] };
  }
};
