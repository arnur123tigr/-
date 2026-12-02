import { chibi } from './chibi.js';
// Тәуелсіздікке жол · 1: «Желтоқсан 1986 · 18 минут»
export default {
  sprites: ['student_m','soldier'],
  bgs: ['square'],
  teaser: 2,
  imgs: ['kunaev', 'kolbin', 'ryskulbekov'],
  build(G) {
    const { ctx, W, H, KK, C, SH, S, E, WT, IX, P, clamp, lerp, seg, ease, easeOut, easeIO, easeBack, ap, win2, txt, line, pill, mapPill, plate, card, rr, glowDot, place,
      dashPts, arrowPath, arrow, camTrack, rgba, hash, territory, town, counter, portrait, stamp, fillR, strokeR, noise1 } = G;
    const L = KK ? {
      hook: '18 МИНУТ', hookSize: 170, title: 'Желтоқсан', sub: '16–18.12.1986', cent: 'XX ғ.',
      rows: [['17–18.12.1986', 'Желтоқсан көтерілісі'], ['Колбин', 'Қонаевтың орнына'], ['Брежнев алаңы', 'қазір Республика алаңы'], ['Қ. Рысқұлбеков', 'өлім жазасына кесілді']],
      nextT: 'Егемендік', nextD: '1990',
      alm: 'Алматы', msk: 'Мәскеу', uly: 'Ульяновск', sem: 'Семей', kar: 'Қарағанды', tal: 'Талдықорған', zhe: 'Жезқазған',
      kun: ['Дінмұхамед\nҚонаев', 'Қазақ КСР Компартиясының\nбірінші хатшысы'], kol: ['Геннадий\nКолбин', 'Ульяновск обкомынан'],
      rys: ['Қайрат\nРысқұлбеков', 'Желтоқсан қаһарманы\n1966–1988'], day: ['БІР КҮН ДЕ', 'ЖҰМЫС ІСТЕМЕГЕН'], lang: 'Тілін білмейді', land: 'Жерін білмейді',
      sq: 'Брежнев алаңы · қазір Республика алаңы', dem: 'Талап: өз басшымыз', nat: 'ҰЛТШЫЛДЫҚ', years: '25 жыл', army: 'әскер', decree: 'Мәскеу шешімі' }
    : {
      hook: '18 МИНУТ', hookSize: 170, title: 'Желтоксан', sub: '16–18.12.1986', cent: 'XX век',
      rows: [['17–18.12.1986', 'Декабрьские события'], ['Колбин', 'вместо Кунаева'], ['Площадь Брежнева', 'сейчас площадь Республики'], ['К. Рыскулбеков', 'приговорён к смерти']],
      nextT: 'Суверенитет', nextD: '1990',
      alm: 'Алматы', msk: 'Москва', uly: 'Ульяновск', sem: 'Семей', kar: 'Караганда', tal: 'Талдыкорган', zhe: 'Жезказган',
      kun: ['Динмухамед\nКунаев', 'Первый секретарь\nЦК Компартии КазССР'], kol: ['Геннадий\nКолбин', 'Из Ульяновского обкома'],
      rys: ['Кайрат\nРыскулбеков', 'Герой Желтоксана\n1966–1988'], day: ['НИ ДНЯ', 'НЕ РАБОТАЛ ЗДЕСЬ'], lang: 'Не знал языка', land: 'Не знал земли',
      sq: 'Пл. Брежнева · сейчас пл. Республики', dem: 'Требование: свой руководитель', nat: 'НАЦИОНАЛИЗМ', years: '25 лет', army: 'войска', decree: 'Решение Москвы' };
    const keys = KK ? { g: ['он жеті', 'он сегіз', 'он алты', 'желтоқсан', 'алматы', 'жастар', 'студент', 'қазақстан', 'тәуелсіздік', 'рысқұлбеков', 'қонаев', 'қаһарман', 'республика', 'өз '],
                       r: ['мәскеу', 'колбин', 'әскер', 'ұсталды', 'сотталды', 'өлім', 'ұлтшыл', 'қорқыныш', 'қаза'] }
      : { g: ['семнадцат', 'восемнадцат', 'шестнадцат', 'декабр', 'алмат', 'молод', 'студент', 'казахстан', 'независим', 'рыскулбеков', 'кунаев', 'герой', 'свой'],
          r: ['москв', 'колбин', 'войск', 'задерж', 'осуд', 'смерт', 'национал', 'страх', 'погиб'] };
    const ALM = [76.93, 43.25], SQ = [76.945, 43.238], MSK = [37.62, 55.75], ULY = [48.4, 54.32], SEM = [80.25, 50.41], KAR = [73.1, 49.8], TAL = [78.37, 45.0], ZHE = [67.71, 47.8];
    // ---------------------------------------------------------------- camera
    const K = [
      [0, { lon: 76.93, lat: 43.1, range: .06, tilt: 48, head: -12 }], [S(1), { lon: 76.9, lat: 43.3, range: .14, tilt: 40, head: -4 }],
      [S(2) + .2, { lon: 72, lat: 54, range: 3.7, tilt: 6 }], [S(3) - .2, { lon: 70, lat: 53, range: 3.4, tilt: 8 }],
      [S(4) + .4, { lon: 72, lat: 47, range: 1.7, tilt: 14 }], [E(5) + .3, { lon: 68, lat: 48, range: 2.0, tilt: 10 }],
      [S(7), { lon: 69, lat: 47, range: 2.05, tilt: 12, oy: -.07 }], [S(8) + .2, { lon: 57, lat: 51, range: 2.75, tilt: 10, oy: -.07 }],
      [S(9) + .3, { lon: 62, lat: 49.5, range: 2.35, tilt: 12, oy: -.07 }], [S(10) + .6, { lon: 67, lat: 48, range: 2.1, tilt: 14, oy: -.05 }],
      [S(13), { lon: 70, lat: 47, range: 2.2, tilt: 12 }], [S(15) - .1, { lon: 75, lat: 46, range: 2.0, tilt: 18, head: 10 }],
      [S(16) + .2, { lon: 76.94, lat: 43.18, range: .3, tilt: 38, head: 0 }], [S(17) + .4, { lon: 76.945, lat: 43.2, range: .085, tilt: 46, head: -6 }],
      [E(19), { lon: 76.945, lat: 43.21, range: .1, tilt: 44, head: 6 }],
      [S(20) + .5, { lon: 73, lat: 46.3, range: 1.25, tilt: 22 }], [E(21), { lon: 73, lat: 46.6, range: 1.3, tilt: 22, head: 4 }],
      [S(22) + .5, { lon: 76.945, lat: 43.2, range: .09, tilt: 46, head: -4 }], [E(24), { lon: 76.945, lat: 43.21, range: .11, tilt: 42, head: 8 }],
      [S(25) + .2, { lon: 77.5, lat: 45, range: .8, tilt: 24, oy: -.07 }], [S(26) + .5, { lon: 78.6, lat: 47, range: 1.0, tilt: 20, oy: -.07 }],
      [S(27) + .3, { lon: 68, lat: 48, range: 2.2, tilt: 10 }], [S(30), { lon: 67.5, lat: 48, range: 2.05, tilt: 9 }],
      [S(31), { lon: 67, lat: 48, range: 2.1, tilt: 8 }], [S(IX.teaser), { lon: 67, lat: 48, range: 2.3, tilt: 8 }], [G.END, { lon: 64, lat: 48.5, range: 2.4, tilt: 10 }],
    ];
    const cam = T => camTrack(K, T);
    // ---------------------------------------------------------------- the crowd on the square
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const KM = 1 / 111.2, KX = KM / Math.cos(43.24 * Math.PI / 180);
    const CROWD = Array.from({ length: 520 }, (_, i) => {
      const a = rnd() * 6.283, r0 = 34 + rnd() * 46, r1 = Math.sqrt(rnd()) * (i < 300 ? 8 : 13);
      return { s: [SQ[0] + Math.cos(a) * r0 * KX, SQ[1] + Math.sin(a) * r0 * KM], e: [SQ[0] + Math.cos(a + .3) * r1 * KX, SQ[1] + Math.sin(a + .3) * r1 * KM * .8],
        t: i < 300 ? rnd() * 1.6 : 2 + rnd() * 2.4, off: rnd(), die: rnd() };
    });
    const TROOP = Array.from({ length: 150 }, (_, i) => {
      const a = (i / 150) * 6.283 + rnd() * .04, r0 = 48 + rnd() * 16, r1 = 16 + rnd() * 2.5;
      return { s: [SQ[0] + Math.cos(a) * r0 * KX, SQ[1] + Math.sin(a) * r0 * KM], e: [SQ[0] + Math.cos(a) * r1 * KX, SQ[1] + Math.sin(a) * r1 * KM * .8], d: rnd() * .6 };
    });
    function crowd(T, c) {
      const a = win2(T, S(16) + .3, S(25) - .1, .6, .6); if (a <= 0) return;
      const t0 = S(17) - .2, sz = clamp(.7 / c.range, 3, 10);
      const squeeze = easeIO(seg(T, S(22) + .3, S(23) + .4));
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (const d of CROWD) {
        const u = easeIO(seg(T, t0 + d.t, t0 + d.t + 2.2)); if (u <= 0) continue;
        const k = lerp(1, .55, squeeze), lon = lerp(d.s[0], SQ[0] + (d.e[0] - SQ[0]) * k, u), lat = lerp(d.s[1], SQ[1] + (d.e[1] - SQ[1]) * k, u);
        const gone = seg(T, S(23) + d.die * (E(24) - S(23)), S(23) + d.die * (E(24) - S(23)) + .4);
        const p = P(lon, lat); if (!p[2]) continue; ctx.globalAlpha = a * clamp(u * 3) * (1 - .85 * gone);
        glowDot(p[0], p[1], sz * 2.2, C.key, .8); ctx.fillStyle = gone > .5 ? '#3b5a48' : C.keyHi; ctx.fillRect(p[0] - sz / 3, p[1] - sz / 3, sz / 1.5, sz / 1.5);
      }
      ctx.restore();
      const tr = ap(T, S(22) - .1, .4) * a;
      if (tr > 0) for (const d of TROOP) {
        const u = easeIO(seg(T, S(22) + d.d, S(22) + d.d + 1.8)), kk = lerp(1, .62, squeeze), ex = SQ[0] + (d.e[0] - SQ[0]) * kk, ey = SQ[1] + (d.e[1] - SQ[1]) * kk, lon = lerp(d.s[0], ex, u), lat = lerp(d.s[1], ey, u), p = P(lon, lat); if (!p[2]) continue;
        ctx.save(); ctx.globalAlpha = tr; glowDot(p[0], p[1], sz * 2.4, C.warn, .7);
        const s = sz * 1.2; ctx.translate(p[0], p[1]); ctx.beginPath(); ctx.moveTo(-s, -s); ctx.lineTo(s, -s); ctx.lineTo(s, s * .3); ctx.lineTo(0, s * 1.2); ctx.lineTo(-s, s * .3); ctx.closePath();
        ctx.fillStyle = C.warn; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
      }
    }
    // a jagged crack across the Soviet Union, starting in Almaty
    const CR = (() => { const key = [ALM, [70, 47], [62, 50.5], [52, 53.5], [44, 55.3], MSK, [33, 57], [28, 59]], o = [];
      for (let i = 0; i < key.length - 1; i++) for (let k = 0; k < 10; k++) { const t = k / 10, a = key[i], b = key[i + 1];
        o.push([lerp(a[0], b[0], t) + noise1(i * 10 + k) * .9, lerp(a[1], b[1], t) + noise1(i * 10 + k + 50) * .7]); }
      o.push(key[key.length - 1]); return o; })();
    const BRAN = [[[62, 50.5], [60, 46], [57, 44]], [[52, 53.5], [55, 58], [57, 62]], [[70, 47], [74, 52], [80, 55]]].map(b => arrowPath(b[0], b[2], .1, 12));
    function crack(T) {
      const a = win2(T, S(2) + .3, S(4) + .4, .3, .5); if (a <= 0) return; const u = easeOut(seg(T, S(2) + .3, S(2) + 2.2));
      for (const [col, w, bl] of [[C.warn, 12, 26], ['#fff2c8', 4, 10]]) {
        ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.shadowColor = col; ctx.shadowBlur = bl; ctx.lineJoin = 'miter';
        const n = Math.max(2, Math.round(CR.length * u)); ctx.beginPath(); CR.slice(0, n).forEach((q, i) => { const p = P(q[0], q[1]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
        BRAN.forEach((b, j) => { const v = seg(u, .4 + j * .15, .8 + j * .1); if (v <= 0) return; const m = Math.max(2, Math.round(b.length * v)); ctx.lineWidth = w * .55;
          ctx.beginPath(); b.slice(0, m).forEach((q, i) => { const p = P(q[0], q[1]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); });
        ctx.restore();
      }
    }
    // ---------------------------------------------------------------- map
    const ARR_MSK = arrowPath(MSK, [76.4, 43.7], -.16, 50), ULY_ALM = arrowPath(ULY, ALM, -.12, 60);
    const pulses = [[ALM, KAR], [ALM, TAL], [ALM, ZHE]].map(([a, b]) => arrowPath(a, b, .12, 40));
    function map(T, c) {
      // Soviet Union red
      const us = win2(T, S(2) + .1, S(4) + .5, .5, .6);
      territory([{ rings: SH.ussr, col: C.warn, a: 1 }], us * .9, { glow: .25, rim: .8 });
      crack(T);
      // Kazakhstan outline in green (most of the video), full green at the end
      const kzA = clamp(win2(T, S(4) + .2, S(15) + .3, .6, .6) + win2(T, S(20), S(22), .4, .4) + win2(T, S(25) + .3, G.END + 9, .6, 0));
      const fullG = easeIO(seg(T, WT(30, 8), WT(30, 8) + 1.6));
      territory([{ rings: SH.c_KAZ, col: C.key, a: 1, rim: 1, hi: C.keyHi }], kzA * lerp(.35, 1, fullG), { glow: lerp(.15, .4, fullG), rim: .9, color: lerp(.55, .9, fullG) });
      // Almaty
      const al = clamp(win2(T, S(3) - .1, S(7), .4, .4) + win2(T, S(8) + .3, S(13), .4, .4) + win2(T, S(20), E(21) + .5, .4, .4) + win2(T, S(25) + .3, S(27) + .2, .4, .4));
      if (al > 0) town(ALM, L.alm, al, C.key, { size: 34 });
      // Moscow decides
      const ms = win2(T, S(8) - .1, S(10) + .5, .4, .5);
      if (ms > 0) { town(MSK, L.msk, ms, C.warn, { size: 36 }); arrow(ARR_MSK, easeOut(seg(T, WT(8, 2), WT(8, 2) + 1.2)), C.warn, ms, 10);
        const hit = ap(T, WT(8, 2) + 1.15, .25) * (1 - seg(T, WT(8, 2) + 1.4, WT(8, 2) + 2.4)); if (hit > 0) { const p = P(ALM[0], ALM[1]); if (p[2]) glowDot(p[0], p[1], 140 * hit, C.warn, .9 * hit); } }
      // Kolbin flies in from Ulyanovsk
      const ul = win2(T, S(9) - .1, S(10) + .6, .4, .5);
      if (ul > 0) { town(ULY, L.uly, ul, C.warn, { size: 34, dy: -56 }); dashPts(ULY_ALM, easeIO(seg(T, S(9) + .1, S(9) + 1.8)), ul, '#fff', 6); }
      // the square
      crowd(T, c);
      const sq = win2(T, S(17) - .1, S(20) + .2, .4, .4); if (sq > 0) mapPill([SQ[0], SQ[1] + .3], L.sq, sq, { size: 32, color: C.key, dy: 0 });
      const dm = win2(T, S(19) - .1, S(20) + .2, .35, .4); if (dm > 0) mapPill([SQ[0], SQ[1] - .26], L.dem, dm, { size: 36, color: C.acc, dy: 0 });
      const ar = win2(T, S(22) + .2, S(23), .35, .4); if (ar > 0) mapPill([SQ[0], SQ[1] + .3], L.army, ar, { size: 38, color: C.warn, dy: 0 });
      // the protest spreads
      const sp = win2(T, S(20) - .1, S(22) + .2, .4, .5);
      if (sp > 0) { pulses.forEach((pts, i) => { const t0 = S(20) + .5 + i * .3, u = (T - t0) % 1.6 / 1.6;
          if (T > t0) { arrow(pts, easeOut(seg(T, t0, t0 + 1)), C.key, sp * .9, 7); const q = pts[Math.round(u * (pts.length - 1))], p = P(q[0], q[1]); if (p[2]) glowDot(p[0], p[1], 34, C.keyHi, sp * (1 - u)); } });
        [[KAR, L.kar, 0], [TAL, L.tal, 1], [ZHE, L.zhe, 2]].forEach(([q, n, j]) => { const k = sp * ap(T, WT(21, j) - .1, .3); if (k > 0) town(q, n, k, C.key, { size: 34, dy: j === 1 ? 56 : -56 }); }); }
      // to Semey prison
      const se = win2(T, S(26) - .1, S(27) + .2, .4, .4);
      if (se > 0) { town(SEM, L.sem, se, C.warn, { size: 36 }); dashPts(arrowPath(ALM, SEM, -.1, 50), easeIO(seg(T, S(26), S(26) + 1.8)), se, '#fff', 6); }
    }
    // ---------------------------------------------------------------- panels
    function hud(T) {
      // the plenum timer 00:00 -> 18:00
      const tm = win2(T, .2, S(4) - .1, .4, .3);
      if (tm > 0) { const u = easeIO(seg(T, .4, S(2) - .2)), mm = Math.floor(u * 18), ss = Math.floor((u * 18 - mm) * 60) % 60;
        const s = String(mm).padStart(2, '0') + ':' + (u >= 1 ? '00' : String(ss).padStart(2, '0'));
        ctx.save(); ctx.globalAlpha = tm; rr(ctx, W / 2 - 190, 500, 380, 120, 24); ctx.fillStyle = C.pill; ctx.fill(); ctx.strokeStyle = rgba(C.warn, .7); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
        txt(s, W / 2, 590, { size: 92, weight: 800, fam: 'IT', color: u >= 1 ? C.warn : '#fff', alpha: tm, shadow: 0, ls: 4 }); }
      // Kunaev, Kolbin
      const ku = win2(T, S(7) - .1, S(9) - .05, .4, .3);
      portrait('kunaev', L.kun[0], L.kun[1], ku, { fade: easeIO(seg(T, WT(8, 3), WT(8, 3) + 1)) });
      if (ku > 0) { const y = ap(T, WT(7, 2), .4) * ku; if (y > 0) pill('≈ ' + L.years, W - 190, 1300, y, { size: 36, color: C.key }); }
      const dc = win2(T, WT(8, 2) - .1, S(9) - .05, .3, .3); if (dc > 0) stamp(L.decree, W / 2 + 150, 900, dc, C.warn, { size: 44, rot: -8 });
      portrait('kolbin', L.kol[0], L.kol[1], win2(T, S(9) - .05, S(10) + .55, .4, .3), { edge: rgba(C.warn, .6), capCol: C.warnHi });
      const bd = win2(T, S(10) + .4, S(13) - .1, .4, .3);
      if (bd > 0) { const s = lerp(1.2, 1, easeOut(seg(T, S(10) + .4, S(10) + .9)));
        ctx.save(); ctx.translate(W / 2, 1120); ctx.scale(s, s); txt(L.day[0], 0, 0, { size: 96, weight: 900, fam: 'IT', color: C.warn, alpha: bd, sb: 30 });
        txt(L.day[1], 0, 96, { size: KK ? 70 : 76, weight: 900, fam: 'IT', alpha: bd, sb: 30 }); ctx.restore();
        pill('✗ ' + L.lang, W / 2 - 220, 1300, bd * ap(T, WT(12, 0), .3), { size: 34, color: C.warn }); pill('✗ ' + L.land, W / 2 + 220, 1300, bd * ap(T, WT(12, -1), .3), { size: 34, color: C.warn }); }
      // arrests
      const cn = win2(T, S(23) - .1, S(25) - .1, .3, .4);
      if (cn > 0) { counter(T, 8500, S(23), S(23) + 1.8, W / 2, 1250, 130, C.warn, cn, { suf: '+', step: 50 }); }
      portrait('ryskulbekov', L.rys[0], L.rys[1], win2(T, S(25) - .1, S(27) - .1, .4, .3), { y: 1150 });
      // nationalism stamp, then it cracks
      const st = win2(T, S(28) + .3, S(30) - .1, .1, .4);
      if (st > 0) stamp(L.nat, W / 2, 1060, st, C.warn, { size: KK ? 96 : 92, crack: easeOut(seg(T, WT(29, 1), WT(29, 1) + .9)) });
      // the same date, five years later
      const dt = win2(T, WT(30, 3), S(31) - .05, .4, .3);
      if (dt > 0) { line([['16.12.1986', '#fff', ap(T, WT(30, 3), .4)], ['  →  ', C.acc, ap(T, WT(30, 6), .4)], ['16.12.1991', C.key, ap(T, WT(30, 8), .4)]], W / 2, 1250, { size: 70, weight: 900 }); }
    }
    const CB = chibi(G, {
      bg: [['square', S(15) - .1, S(17) + .4]],
      fg: [['student_m', S(17), S(24) + .3, 170, 380], ['student_m', S(17) + .25, S(24) + .3, 380, 360], ['student_m', S(18), S(22) + .2, 590, 380],
        ['soldier', S(22), S(24) + .3, 790, 400], ['soldier', S(22) + .3, S(24) + .3, 960, 380]]
    });
    return { L, keys, cam, map, hud: T => { CB.bg(T); hud(T); CB.fg(T); }, rowsAt: [[32, 0], [33, 0], [33, -1], [34, 0]] };
  }
};
