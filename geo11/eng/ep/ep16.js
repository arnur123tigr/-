// Episode 16: «Түркі картасы / Тюркская карта» (language families)
export default {
  teaser: 3,
  build(G) {
    const { ctx, W, H, KK, C, SH, S, E, WT, IX, P, clamp, lerp, seg, ease, easeOut, easeIO, easeBack, ap, win2, txt, line, pill, mapPill, plate, card, rr, glowDot, place,
      dashPts, arrowPath, arrow, camTrack, rgba, hash, RAD, pathRings, town } = G;
    const L = KK ? {
      hook: 'БІР · ЕКІ · ҮШ', hookSize: 120, title: 'Түркі картасы', sub: 'әлем тілдері',
      word: ['ТІЛ ОТБАСЫ', '= ортақ ата тілден тараған'],
      rows: [['Ең үлкен отбасы', 'үнді-еуропа'], ['Қазақ тілі', 'түркі · қыпшақ тобы'], ['Оғыз тобы', 'түрік, әзірбайжан, түрікмен'], ['Түркі мемлекеттері', '6']],
      nextT: 'Шарын', fams: { ie: 'үнді-еуропа', st: 'қытай-тибет', aa: 'афразия', an: 'аустронезия', nc: 'нигер-конго', tu: 'түркі' }, langs: '7 000+ тіл',
      ie3: 'English · Русский · हिन्दी', kip: 'қыпшақ', ogu: 'оғыз', kar: 'қарлұқ', km: '≈ 8 000 км', speak: '≈ 200 млн', turk: 'түрік', bars: ['түрік', 'өзбек', 'әзірбайжан', 'қазақ', 'ұйғыр', 'түрікмен'],
      otg1: '2009 · Нахчыван', otg2: '2021 · ТМҰ', council: 'Түркі кеңесі', charyn: 'Шарын',
      caps: ['Астана', 'Ташкент', 'Бішкек', 'Ашхабад', 'Баку', 'Анкара'], tree: 'ата тіл' }
    : {
      hook: 'БИР · ЕКИ · УШ', hookSize: 120, title: 'Тюркская карта', sub: 'языки мира',
      word: ['ЯЗЫКОВАЯ СЕМЬЯ', '= общий язык-предок'],
      rows: [['Самая большая семья', 'индоевропейская'], ['Казахский', 'тюркская · кыпчакская группа'], ['Огузская группа', 'турецкий, азерб., туркменский'], ['Тюркских государств', '6']],
      nextT: 'Чарын', fams: { ie: 'индоевропейская', st: 'сино-тибетская', aa: 'афразийская', an: 'австронезийская', nc: 'нигер-конго', tu: 'тюркская' }, langs: '7 000+ языков',
      ie3: 'English · Русский · हिन्दी', kip: 'кыпчакская', ogu: 'огузская', kar: 'карлукская', km: '≈ 8 000 км', speak: '≈ 200 млн', turk: 'турецкий', bars: ['турецкий', 'узбекский', 'азербайдж.', 'казахский', 'уйгурский', 'туркменский'],
      otg1: '2009 · Нахчыван', otg2: '2021 · ОТГ', council: 'Тюркский совет', charyn: 'Чарын',
      caps: ['Астана', 'Ташкент', 'Бишкек', 'Ашхабад', 'Баку', 'Анкара'], tree: 'язык-предок' };
    const keys = KK ? { g: ['қыпшақ', 'қазақ', 'түркі', 'қырғыз', 'татар', 'башқұрт', 'қарақалпақ'], b: ['оғыз', 'түрік,', 'түрік', 'әзірбайжан', 'түрікмен'], o: ['қарлұқ', 'өзбек', 'ұйғыр'], r: ['үнді-еуропа'] }
      : { g: ['кыпчак', 'казах', 'тюрк', 'кыргыз', 'татар', 'башкир', 'каракалпак'], b: ['огуз', 'турец', 'азербайдж', 'туркмен'], o: ['карлук', 'узбек', 'уйгур'], r: ['индоевроп'] };
    const TQ = '#2ec4b6', KIP = '#3ddc84', OGU = '#4f8cff', KAR = '#ffd43b';
    const FC = { ie: '#a78bfa', st: '#ff5d73', aa: '#e8c26a', an: '#5aa9ff', nc: '#7bd389' };
    const TURK6 = ['c_KAZ', 'c_UZB', 'c_KGZ', 'c_TKM', 'c_AZE', 'c_TUR'];
    const TURKR = ['r_Xinjiang', 'r_Sakha', 'r_Tatarstan', 'r_Bashkortostan', 'r_Karakalpakstan'];
    const CAPS = [[71.43, 51.13], [69.24, 41.3], [74.6, 42.87], [58.38, 37.95], [49.87, 40.41], [32.85, 39.93]];
    const K = [
      [0, { lon: 52, lat: 42, range: 2.4, tilt: 14 }], [S(1), { lon: 50, lat: 41, range: 2.6, tilt: 14 }],
      [S(2) + .3, { lon: 55, lat: 43, range: 3.0, tilt: 12 }], [S(4), { lon: 58, lat: 44, range: 3.2, tilt: 10 }], [S(5), { lon: 58, lat: 44, range: 3.3, tilt: 10 }],
      [S(6) + .4, { lon: 50, lat: 30, range: 7.2, tilt: 4 }], [S(8) + .3, { lon: 40, lat: 35, range: 7.6, tilt: 4 }],
      [S(10) + .3, { lon: 65, lat: 45, range: 5.2, tilt: 6 }], [S(12), { lon: 62, lat: 44, range: 4.6, tilt: 8 }],
      [S(14) + .3, { lon: 55, lat: 43, range: 3.0, tilt: 12 }], [S(15) + .3, { lon: 62, lat: 48, range: 3.4, tilt: 12 }],
      [S(18) + .2, { lon: 50, lat: 40, range: 3.0, tilt: 12 }], [S(19) + .2, { lon: 70, lat: 41, range: 2.8, tilt: 14 }],
      [S(21) + .3, { lon: 80, lat: 52, range: 6.0, tilt: 6 }], [E(21), { lon: 82, lat: 52, range: 6.0, tilt: 6 }],
      [S(23), { lon: 55, lat: 42, range: 3.4, tilt: 10, oy: -.1 }], [S(25) + .3, { lon: 56, lat: 42, range: 3.2, tilt: 10 }],
      [S(27) + .3, { lon: 58, lat: 44, range: 3.4, tilt: 10 }], [S(31), { lon: 58, lat: 44, range: 3.4, tilt: 10 }],
      [S(IX.teaser), { lon: 72, lat: 44, range: 1.8, tilt: 20 }], [S(IX.teaser + 1) + .5, { lon: 79.1, lat: 43.4, range: .12, tilt: 50 }],
      [S(IX.next), { lon: 79.1, lat: 43.35, range: .06, tilt: 58 }], [G.END, { lon: 79.1, lat: 43.35, range: .05, tilt: 62, head: 12 }],
    ];
    const cam = T => camTrack(K, T);
    function globe(T) { const u = G.globeMat.uniforms; u.expo.value = .8; u.sat.value = lerp(1, .5, win2(T, 0, S(IX.teaser) + .5, .5, .8)); }
    function fillR(rings, col, a, glow = 0, fa = .55) { if (a <= 0 || !rings) return; ctx.save(); ctx.globalAlpha = a; pathRings(ctx, rings, true); ctx.fillStyle = rgba(col, fa); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 2.5; if (glow) { ctx.shadowColor = col; ctx.shadowBlur = glow; } ctx.stroke(); ctx.restore(); }
    function map(T, c) {
      // the families of the world
      const fa = win2(T, S(6) + .2, S(10) + .6, .6, .6), ieOnly = ap(T, S(8) + .1, .4) * (1 - ap(T, S(10), .4)), dimRest = Math.max(ieOnly, ap(T, S(10), .4));
      if (fa > 0) for (const k of ['nc', 'an', 'aa', 'st', 'ie']) { const a = fa * (k === 'ie' ? lerp(1, ieOnly > 0 ? 1 : .15, dimRest) : 1 - .85 * dimRest);
        fillR(SH['fam_' + k], FC[k], a, k === 'ie' && ieOnly > 0 ? 18 : 0, .5); }
      const fl = win2(T, S(7) + .2, S(8) + .2, .4, .4);
      if (fl > 0) [[[-100, 45], 'ie'], [[105, 33], 'st'], [[25, 22], 'aa'], [[115, 0], 'an'], [[20, 2], 'nc'], [[64, 47], 'tu']].forEach(([q, k], i) => mapPill(q, L.fams[k], fl * ap(T, S(7) + .3 + i * .15, .3), { color: FC[k] || TQ, size: 34, dy: 0 }));
      const ie = win2(T, S(8) + .2, S(10) - .1, .4, .4); if (ie > 0) mapPill([45, 50], L.fams.ie, ie, { color: FC.ie, size: 44, dy: 0 });
      // the Turkic world (turquoise) before the groups take over
      const grp = ap(T, S(15) + .2, .5) * (1 - ap(T, S(20) + .2, .5));
      const tq = Math.max(win2(T, S(2) - .1, S(6) + .6, .4, .6), win2(T, S(6) + .2, S(IX.teaser) + 1, .6, .8)) * (1 - grp);
      if (tq > 0) { TURK6.forEach((k, i) => fillR(SH[k], TQ, tq * (T < S(4) ? ap(T, S(2) + .1 + i * .3, .3) : 1), 14));
        if (T > S(10) && T < S(15) + 1) TURKR.forEach(k => fillR(SH[k], TQ, tq * ap(T, S(10) + .3, .5) * .7)); }
      if (grp > 0) {
        const kp = ap(T, S(16) + .2, .4), og = ap(T, S(18) + .1, .4), ka = ap(T, S(19) + .1, .4);
        for (const k of ['c_KAZ', 'c_KGZ', 'r_Tatarstan', 'r_Bashkortostan', 'r_Karakalpakstan']) fillR(SH[k], KIP, grp * kp, T < S(18) ? 16 : 0);
        for (const k of ['c_TUR', 'c_AZE', 'c_TKM']) fillR(SH[k], OGU, grp * og, T < S(19) ? 16 : 0);
        for (const k of ['c_UZB', 'r_Xinjiang']) fillR(SH[k], KAR, grp * ka, 16);
        mapPill([67, 48.5], L.kip, grp * kp, { color: KIP, size: 38, dy: 0 }); mapPill([38, 39], L.ogu, grp * og, { color: OGU, size: 38, dy: 0 }); mapPill([80, 40.5], L.kar, grp * ka, { color: KAR, size: 38, dy: 0 });
      }
      // capitals
      const cp = win2(T, WT(14, 4) - .1, S(15) + .3, .3, .4);
      if (cp > 0) CAPS.forEach((q, i) => { const k = cp * ap(T, WT(14, 4 + i) - .05, .25); if (k > 0) town(q, L.caps[i], k, '#fff', { size: 30, dy: i === 2 ? 50 : -50 }); });
      // from Yakutia to Istanbul
      const ar = win2(T, S(21) + .2, S(22) + .3, .4, .4);
      if (ar > 0) { const path = arrowPath([140, 64], [29, 41], .12, 60), u = easeIO(seg(T, S(21) + .4, S(21) + 2.6));
        ctx.save(); ctx.setLineDash([18, 12]); arrow(path, u, '#fff', ar, 6); ctx.restore();
        if (u > .6) mapPill(G.ptAlong(path, .5), L.km, ar * ap(T, S(21) + 2, .3), { color: '#fff', size: 44, dy: -40 }); }
      // teaser
      const tz = win2(T, S(IX.teaser + 1), G.END, .6, .1);
      if (tz > 0) { ctx.save(); ctx.globalAlpha = tz; ctx.strokeStyle = '#ff7a45'; ctx.lineWidth = 7; ctx.lineCap = ctx.lineJoin = 'round'; ctx.shadowColor = '#ff4d1a'; ctx.shadowBlur = 22; ctx.beginPath();
        const cr = [[78.95, 43.6], [79.02, 43.48], [79.08, 43.38], [79.15, 43.3], [79.22, 43.24]], n = 1 + Math.floor(4 * easeIO(seg(T, S(IX.teaser + 1), S(IX.teaser + 1) + 1.5)));
        cr.slice(0, n + 1).forEach((q, i) => { const p = P(q[0], q[1]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.restore(); }
      if (tz > 0) mapPill([79.1, 43.35], L.charyn, tz, { color: '#ff7a45', size: 40, dy: -70 });
    }
    // ---------------------------------------------------- HUD
    function bars(a, T) {
      if (a <= 0) return; const v = [82, 35, 24, 15, 11, 7], x0 = 300, y0 = 960, bw = 560, bh = 62;
      card(W / 2, 1150, 960, 470, a, rgba(TQ, .6)); ctx.save(); ctx.globalAlpha = a;
      v.forEach((n, i) => { const y = y0 + i * (bh + 10), u = easeOut(seg(T, S(23) + .2 + i * .12, S(23) + 1 + i * .12)), w = bw * n / 82 * u;
        txt(L.bars[i], x0 - 20, y + bh / 2 + 10, { size: 30, weight: 800, color: '#fff', align: 'right', shadow: 0 });
        ctx.fillStyle = i ? rgba(TQ, .6) : OGU; if (!i) { ctx.shadowColor = OGU; ctx.shadowBlur = 18; } rr(ctx, x0, y + 8, Math.max(w, 4), bh - 16, 10); ctx.fill(); ctx.shadowBlur = 0; });
      txt('80+ млн', x0 + bw - 10, y0 + bh / 2 + 12, { size: 38, weight: 900, fam: 'IT', color: '#fff', align: 'right', alpha: ap(T, S(24), .3), shadow: 0 });
      ctx.restore();
    }
    function otg(a, T) {
      if (a <= 0) return; card(W / 2, 1180, 760, 330, a, rgba(TQ, .7)); ctx.save(); ctx.globalAlpha = a;
      // six dots in a ring = six states
      for (let i = 0; i < 6; i++) { const an = i / 6 * 6.283 - 1.57 + T * .2; glowDot(W / 2 - 230 + 60 * Math.cos(an), 1180 + 60 * Math.sin(an), 12, TQ, a); }
      txt(L.council, W / 2 + 80, 1150, { size: 40, weight: 900, color: '#fff', shadow: 0 });
      ctx.restore();
      pill(L.otg1, W / 2 + 80, 1220, a * ap(T, WT(25, 2), .3) * (1 - ap(T, S(26), .3) * .5), { size: 34, color: TQ });
      pill(L.otg2, W / 2 + 80, 1290, a * ap(T, S(26) + .3, .3), { size: 34, color: C.acc });
    }
    function hook3(a, T) {
      if (a <= 0) return; const rowsH = [['bir · iki · üç', 'Türkiye'], ['bir · iki · üç', 'Azərbaycan'], ['bir · ikki · uch', 'Oʻzbekiston']];
      rowsH.forEach(([w, c], i) => { const k = a * ap(T, S(1) + .2 + i * .5, .3); if (k <= 0) return; const y = 600 + i * 84;
        txt(w, W / 2 - 20, y, { size: 52, weight: 900, fam: 'IT', color: '#fff', align: 'right', alpha: k, sb: 14 }); txt(c, W / 2 + 10, y, { size: 36, weight: 700, color: TQ, align: 'left', alpha: k, sb: 14 }); });
    }
    function hud(T) {
      hook3(win2(T, S(1), S(3), .3, .5), T);
      const lg = win2(T, S(6) + .2, S(7) + .3, .3, .3); if (lg > 0) plate(L.langs, W / 2, 1250, 60, lg, { pop: 1 });
      const i3 = win2(T, S(9) - .1, S(10) + .1, .3, .3); if (i3 > 0) pill(L.ie3, W / 2, 1250, i3, { size: 40, color: FC.ie });
      const sp = win2(T, S(22) - .1, S(23) - .05, .3, .3); if (sp > 0) plate(L.speak, W / 2, 1250, 70, sp, { pop: 1, fill: TQ });
      bars(win2(T, S(23) - .1, S(25) - .05, .4, .3), T);
      otg(win2(T, S(25) - .1, S(27) - .05, .4, .3), T);
    }
    return { L, keys, cam, globe, map, hud, rowsAt: [[30, 0], [31, 0], [32, 0], [33, 0]] };
  }
};
