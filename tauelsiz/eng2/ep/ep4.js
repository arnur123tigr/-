import { chibi } from './chibi.js';
// Тәуелсіздікке жол · 4: «1410 оқтұмсық · Четвёртая ядерная держава»
export default {
  sprites: ['missile','officer'],
  bgs: ['silo'],
  teaser: 3,
  heads: [[/Лиссабон\.$/, 'Нәтиже', 'Итог']],
  build(G) {
    const { ctx, W, H, KK, C, SH, S, E, WT, IX, P, clamp, lerp, seg, ease, easeOut, easeIO, easeBack, ap, win2, txt, line, pill, mapPill, plate, card, rr, glowDot, place,
      dashPts, arrowPath, arrow, camTrack, rgba, hash, territory, town, counter, portrait, stamp, fillR, strokeR, gcArc, arc3, burst, dim, font, fmt } = G;
    const L = KK ? {
      hook: '№4', hookSize: 220, title: '1410 оқтұмсық', sub: '1992–1995', cent: 'XX ғ.',
      rows: [['1410', 'әлемде 4-орын'], ['1992', 'Лиссабон хаттамасы'], ['1995', 'соңғы оқтұмсық әкетілді'], ['1994', '«Сапфир», уран АҚШ-қа']],
      nextT: 'Шекара',
      rank: [['1', 'Ресей'], ['2', 'АҚШ'], ['3', 'Украина'], ['4', 'Қазақстан']], war: 'оқтұмсық', mis: 'зымыран',
      der: 'Державинск', zha: 'Жаңғызтөбе', cha: 'Шаған', keep: 'САҚТАУ', drop: 'БАС ТАРТУ', poly: 'Семей полигоны', lis: 'Лиссабон хаттамасы · 23.05.1992',
      rus: 'Ресейге', y95: '1995', sap: '«САПФИР»', secret: 'ҚҰПИЯ', ulb: 'Өскемен · Үлбі зауыты', oak: 'Ок-Ридж, АҚШ', y94: '1994', self: ['ӨЗІ', 'БАС ТАРТТЫ'] }
    : {
      hook: '№4', hookSize: 220, title: '1410 боеголовок', sub: '1992–1995', cent: 'XX век',
      rows: [['1410', '4-е место в мире'], ['1992', 'Лиссабонский протокол'], ['1995', 'вывезена последняя боеголовка'], ['1994', '«Сапфир», уран в США']],
      nextT: 'Граница',
      rank: [['1', 'Россия'], ['2', 'США'], ['3', 'Украина'], ['4', 'Казахстан']], war: 'боеголовок', mis: 'ракеты',
      der: 'Державинск', zha: 'Жангизтобе', cha: 'Чаган', keep: 'ОСТАВИТЬ', drop: 'ОТКАЗАТЬСЯ', poly: 'Семипалатинский полигон', lis: 'Лиссабонский протокол · 23.05.1992',
      rus: 'в Россию', y95: '1995', sap: '«САПФИР»', secret: 'СЕКРЕТНО', ulb: 'Усть-Каменогорск · Ульбинский завод', oak: 'Ок-Ридж, США', y94: '1994', self: ['ОТКАЗАЛСЯ', 'САМ'] };
    const keys = KK ? { g: ['қазақстан', 'бас тарт', 'лиссабон', 'келісім', 'шекара', 'өзі'], r: ['ядролық', 'оқтұмсық', 'зымыран', 'шахта', 'бомбалау', 'жарылыс', 'полигон', 'уран', 'қауіпті', 'құпия', 'кср'],
                       o: ['төртінші', 'мың төрт', 'жүз төрт', 'сапфир', 'алты жүз'] }
      : { g: ['казахстан', 'отказ', 'лиссабон', 'договор', 'граница', 'сам'], r: ['ядерн', 'боеголов', 'ракет', 'шахт', 'бомбард', 'взрыв', 'полигон', 'уран', 'опасн', 'секретн', 'ссср'],
          o: ['четвёрт', 'тысяча четыреста', 'сто четыре', 'сапфир', 'шестисот'] };
    const w = (i, a, b) => WT(i, KK ? a : b);
    const DER = [66.32, 51.1], ZHA = [81.17, 49.2], CHA = [80.6, 50.6], POL = [78.1, 50.1], LIS = [-9.14, 38.72], ALM = [76.93, 43.25], OSK = [82.61, 49.95], OAK = [-84.27, 36.01], RU = [50, 55.5];
    let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const DOTS = Array.from({ length: 104 }, (_, i) => { const c = i < 52 ? DER : ZHA, a = rnd() * 6.283, r = Math.sqrt(rnd());
      return { q: [c[0] + Math.cos(a) * r * 1.1, c[1] + Math.sin(a) * r * .6], t: rnd(), ph: rnd() * 6.28 }; });
    // ---------------------------------------------------------------- camera
    const K = [
      [0, { lon: 70, lat: 48, range: 1.9, tilt: 12 }], [S(1), { lon: 69, lat: 48.5, range: 2.1, tilt: 10, oy: -.06 }], [S(3), { lon: 68, lat: 48, range: 2.3, tilt: 8 }],
      [E(5) + .3, { lon: 67, lat: 48, range: 2.1, tilt: 10 }], [S(7) + .3, { lon: 66, lat: 52, range: 3.4, tilt: 6 }], [S(8) + .3, { lon: 72, lat: 49, range: 1.7, tilt: 14, oy: -.04 }],
      [S(10) + .3, { lon: 66.4, lat: 50.6, range: .45, tilt: 34 }], [WT(10, -1) - .2, { lon: 72, lat: 50, range: 1.3, tilt: 20 }], [WT(10, -1) + .5, { lon: 80.9, lat: 49.4, range: .45, tilt: 34 }],
      [S(11) + .4, { lon: 80.4, lat: 50.2, range: .4, tilt: 36, head: 8 }], [S(12), { lon: 72, lat: 48, range: 2.0, tilt: 12 }], [S(14), { lon: 75, lat: 47, range: 1.9, tilt: 16, head: 8 }],
      [S(16) + .3, { lon: 76, lat: 49, range: 1.2, tilt: 20 }], [S(17) + .3, { lon: 78, lat: 50, range: .55, tilt: 32 }],
      [S(18) + .3, { lon: 32, lat: 46, range: 4.4, tilt: 4 }], [S(20), { lon: 38, lat: 47, range: 4.2, tilt: 4 }], [S(20) + .8, { lon: 65, lat: 51, range: 2.4, tilt: 10 }],
      [S(22) + .3, { lon: 73, lat: 50, range: 1.6, tilt: 18 }], [S(23) + .3, { lon: 76, lat: 49, range: 1.8, tilt: 14 }],
      [S(25) + .3, { lon: 82.5, lat: 49.8, range: .5, tilt: 34 }], [S(26) + .2, { lon: -10, lat: 74, range: 4.8, tilt: 2 }], [S(27) - .3, { lon: 0, lat: 72, range: 4.8, tilt: 2 }],
      [S(27) + .4, { lon: 67, lat: 48, range: 2.1, tilt: 10 }], [S(28), { lon: 67, lat: 48, range: 2.2, tilt: 8 }], [S(IX.teaser), { lon: 67, lat: 48, range: 2.2, tilt: 8 }],
      [G.END, { lon: 64, lat: 48.5, range: 2.4, tilt: 10 }],
    ];
    const cam = T => camTrack(K, T);
    // ---------------------------------------------------------------- map
    const ARC_L = gcArc(ALM, LIS, 70, .1), ARC_O = gcArc(OSK, OAK, 100, .14);
    const KZRIM = SH.c_KAZ.slice().sort((a, b) => b.length - a.length)[0];
    function plane(x, y, s, a, rot = -.6) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = '#fff'; ctx.shadowColor = C.warn; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * .12, -s * .2); ctx.lineTo(s, s * .15); ctx.lineTo(s * .1, s * .1); ctx.lineTo(s * .12, s * .7); ctx.lineTo(s * .35, s * .9); ctx.lineTo(0, s * .82);
      ctx.lineTo(-s * .35, s * .9); ctx.lineTo(-s * .12, s * .7); ctx.lineTo(-s * .1, s * .1); ctx.lineTo(-s, s * .15); ctx.lineTo(-s * .12, -s * .2); ctx.closePath(); ctx.fill(); ctx.restore(); }
    function map(T, c) {
      const us = win2(T, S(6) - .2, S(8), .4, .8); if (us > 0) strokeR(SH.ussr, C.warn, us * (1 - seg(T, S(7) + .4, S(8))), 6, 22, [26, 14]);
      // Kazakhstan: dark at first, green once the arms are gone
      const gr = easeIO(seg(T, w(27, 6, 7), w(27, 6, 7) + 1.6));
      territory([{ rings: SH.c_KAZ, col: gr > .5 ? C.key : '#8a2a1a', a: 1, hi: gr > .5 ? C.keyHi : '#ffb39f' }], lerp(.22, .95, gr), { glow: lerp(.05, .35, gr), rim: .9 });
      // the warheads: red dots at the silos; they fly to Russia one by one, then the shafts are blown up
      const da = win2(T, .2, S(23), .3, .4) * (1 - .0);
      if (da > 0) { const sz = clamp(6 / c.range, 4, 14); ctx.save(); ctx.globalCompositeOperation = 'lighter';
        for (const d of DOTS) {
          const t0 = S(20) + .2 + d.t * (E(21) - S(20) - .4), u = easeIO(seg(T, t0, t0 + 1.4)), boom = seg(T, S(22) + d.t * .8, S(22) + d.t * .8 + .3);
          const lon = lerp(d.q[0], RU[0], u), lat = lerp(d.q[1], RU[1], u), p = P(lon, lat); if (!p[2]) continue;
          const pop = ap(T, .3 + d.t * .5, .2), f = .7 + .3 * Math.sin(T * 6 + d.ph);
          glowDot(p[0], p[1], sz * 3, C.warn, da * pop * f * (1 - u * .9));
          ctx.globalAlpha = da * pop * (1 - u); ctx.fillStyle = '#ffd0c0'; ctx.fillRect(p[0] - sz / 4, p[1] - sz / 4, sz / 2, sz / 2);
          if (u >= 1 && boom > 0 && boom < 1) { const q = P(d.q[0], d.q[1]); if (q[2]) burst(q[0], q[1], 20 * Math.sin(Math.PI * boom), da); }
        }
        ctx.restore(); }
      const sh = clamp(win2(T, S(10) - .1, S(12), .3, .4) + win2(T, S(22) - .1, S(23), .3, .4));
      if (sh > 0) { town(DER, L.der, sh * ap(T, WT(10, -3) - .3, .3), C.warn, { size: 34 }); town(ZHA, L.zha, sh * ap(T, WT(10, -1) - .2, .3), C.warn, { size: 34, dy: 60 }); }
      const ch = win2(T, S(11) - .1, S(12), .3, .4);
      if (ch > 0) { town(CHA, L.cha, ch, C.warn, { size: 34 }); for (let i = 0; i < 4; i++) { const p = P(CHA[0] + .25 + i * .22, CHA[1] - .2 - (i % 2) * .15); if (p[2]) plane(p[0], p[1], 22, ch * ap(T, S(11) + .2 + i * .15, .3)); } }
      // the test site
      const po = win2(T, S(17) - .2, S(18) + .2, .4, .4);
      if (po > 0) { const p = P(POL[0], POL[1]); if (p[2]) { glowDot(p[0], p[1], 260 * po, '#ff5a1f', .7 * po * (.85 + .15 * Math.sin(T * 5))); glowDot(p[0], p[1], 90 * po, '#ffe27a', .6 * po); }
        mapPill(POL, L.poly, po, { color: C.warn, size: 38, dy: -90 }); }
      // Lisbon
      const li = win2(T, S(18) - .1, S(20) + .3, .4, .4);
      if (li > 0) { arc3(ARC_L, easeIO(seg(T, S(18) + .2, S(18) + 1.8)), C.key, li, 7); town(LIS, 'Лиссабон', li * ap(T, S(18) + 1.6, .3), C.key, { size: 32, dy: 50 });
        mapPill([-6, 44], L.lis, li * ap(T, S(19), .3), { size: 34, color: C.key, dy: 0 }); }
      const ru = win2(T, S(20) + .3, S(22), .4, .4); if (ru > 0) mapPill(RU, '→ ' + L.rus, ru, { size: 36, color: C.warn, dy: -50 });
      // Sapphire: Ulba plant -> Oak Ridge
      const ul = win2(T, S(25) - .1, S(27) + .2, .4, .4); if (ul > 0) town(OSK, L.ulb, ul, C.acc, { size: 32 });
      const oa = win2(T, S(26) - .1, S(27) + .3, .3, .4);
      if (oa > 0) { arc3(ARC_O, easeIO(seg(T, S(26) + .2, E(26))), C.warn, oa, 7); town(OAK, L.oak, oa * ap(T, E(26) - .2, .3), C.warn, { size: 32, dy: 50 }); }
      // teaser: white posts run along the border
      const tz = win2(T, S(IX.teaser + 1) - .3, G.END + 9, .4, 0);
      if (tz > 0) { const n = 70, u = easeIO(seg(T, S(IX.teaser + 1) - .2, S(IX.teaser + 1) + 2.4)); for (let i = 0; i < n * u; i++) { const q = KZRIM[Math.floor(i / n * KZRIM.length)], p = P(q[0], q[1]); if (!p[2]) continue;
          ctx.save(); ctx.globalAlpha = tz; ctx.fillStyle = '#fff'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 8; ctx.fillRect(p[0] - 2.5, p[1] - 18, 5, 18); ctx.restore(); } }
    }
    const mixC = u => u > .5 ? C.key : C.warn;
    // ---------------------------------------------------------------- panels
    function hud(T) {
      const rk = win2(T, S(1) - .1, S(3), .4, .3);
      if (rk > 0) { card(W / 2, 1140, 640, 330, rk, rgba(C.warn, .5)); L.rank.forEach(([n, nm], i) => { const a = rk * ap(T, S(1) + i * .3, .3), y = 1020 + i * 76, me = i === 3;
          txt(n, W / 2 - 240, y, { size: 50, weight: 900, fam: 'IT', color: me ? C.acc : 'rgba(255,255,255,.6)', alpha: a, shadow: 0, align: 'left' });
          txt(nm, W / 2 - 170, y, { size: me ? 50 : 44, weight: me ? 900 : 700, fam: 'IT', color: me ? C.acc : '#fff', alpha: a, shadow: 0, align: 'left' }); }); }
      const c1 = win2(T, S(8) - .1, S(10) - .05, .3, .3); if (c1 > 0) { counter(T, 1410, S(8), S(8) + 1.4, W / 2, 1110, 150, C.warn, c1); txt(L.war, W / 2, 1175, { size: 44, weight: 800, alpha: c1 }); }
      const c2 = win2(T, S(9) - .1, S(10) - .05, .3, .3); if (c2 > 0) { counter(T, 104, S(9), S(9) + 1.0, W / 2, 1300, 90, '#fff', c2); txt(L.mis, W / 2, 1345, { size: 34, weight: 700, alpha: c2, color: 'rgba(255,255,255,.75)' }); }
      // the choice: split screen
      const ch = win2(T, S(15) - .1, S(16) + .3, .35, .4);
      if (ch > 0) { ctx.save(); ctx.globalAlpha = ch * .55; ctx.fillStyle = C.warn; ctx.fillRect(0, 900, W / 2 - 4, 420); ctx.fillStyle = C.key; ctx.fillRect(W / 2 + 4, 900, W / 2 - 4, 420); ctx.restore();
        txt(L.keep, W / 4, 1135, { size: 70, weight: 900, fam: 'IT', alpha: ch * ap(T, WT(15, 0), .3) }); txt(L.drop, W * 3 / 4, 1135, { size: KK ? 62 : 58, weight: 900, fam: 'IT', alpha: ch * ap(T, w(15, -4, -1), .3) });
        txt('?', W / 2, 1150, { size: 120, weight: 900, fam: 'IT', color: C.acc, alpha: ch }); }
      // countdown 1410 -> 0
      const cd = win2(T, S(20) - .1, S(22) + .2, .3, .4);
      if (cd > 0) { const u = easeIO(seg(T, S(20) + .2, E(21) - .2)); txt(fmt(1410 * (1 - u)), W / 2, 1250, { size: 140, weight: 900, fam: 'IT', color: u >= 1 ? C.key : C.warn, alpha: cd, ls: 2 });
        const y5 = cd * ap(T, WT(21, 1), .3); if (y5 > 0) pill(L.y95, W / 2, 1340, y5, { size: 40, color: C.key }); }
      const sp = win2(T, S(23) + .2, S(25) - .05, .3, .3);
      if (sp > 0) { txt(L.sap, W / 2, 1120, { size: 120, weight: 900, fam: 'IT', color: C.cold, alpha: sp * ap(T, WT(24, -1) - .1, .3), sb: 30 }); stamp(L.secret, W / 2 + 120, 1260, sp * ap(T, S(23) + .2, .2), C.warn, { size: 56, rot: -10 }); }
      const kg = win2(T, w(25, 3, 7) - .3, S(26) + .3, .3, .3); if (kg > 0) { counter(T, 600, w(25, 3, 7) - .3, w(25, 3, 7) + .8, W / 2, 1250, 110, C.acc, kg, { pre: '~', suf: KK ? ' кг' : ' кг', step: 10 }); }
      const y4 = win2(T, S(26) + .2, S(27) - .05, .3, .3); if (y4 > 0) plate(L.y94, W / 2, 1250, 72, y4, { fill: C.warn, color: '#fff', pop: 1 });
      const sf = win2(T, w(27, 6, 7), S(28) - .05, .35, .3);
      if (sf > 0) { const s = lerp(1.2, 1, easeOut(seg(T, w(27, 6, 7), w(27, 6, 7) + .5))); ctx.save(); ctx.translate(W / 2, 1140); ctx.scale(s, s);
        txt(L.self[0], 0, 0, { size: 110, weight: 900, fam: 'IT', color: C.key, alpha: sf, sb: 30 }); txt(L.self[1], 0, 104, { size: 100, weight: 900, fam: 'IT', alpha: sf, sb: 30 }); ctx.restore(); }
    }
    const CB = chibi(G, {
      bg: [['silo', S(22) - .1, S(23) + .3]],
      fg: [['missile', S(9), S(11) - .2, 200, 460], ['missile', S(9) + .2, S(11) - .2, 880, 460], ['officer', S(14), S(16), 540, 420]]
    });
    return { L, keys, cam, map, hud: T => { CB.bg(T); hud(T); CB.fg(T); }, rowsAt: [[29, 0], [30, 0], [31, 0], [32, 0]] };
  }
};
