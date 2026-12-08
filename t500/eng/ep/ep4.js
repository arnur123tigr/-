// Тәуелсіздікке 500 жыл · 4: Абылай хан · «Екі империяның ортасында»
export default {
  nextFrom: ['Бірақ Абылайдан', 'Но после Абылая'],
  cta: 4,
  L: KK => KK ? { title: 'Абылай хан', date: '1711–1781', cent: 'XVIII ғасыр', nextT: 'Кенесары хан' }
              : { title: 'Абылай-хан', date: '1711–1781', cent: 'XVIII век', nextT: 'Кенесары-хан' },
  keys: KK => KK ? { g: ['абылай', 'қазақ', 'хан', 'үш жүз', 'ел ', 'еркін', 'ақыл', 'батыр', 'дала', 'елші', 'сауда', 'түркістан', 'ясауи', 'біріктi', 'бірікті'], r: ['ресей', 'цин', 'жоңғар', 'тұтқын', 'бекініс', 'алып', 'қару', 'жойды'] }
                 : { g: ['абылай', 'казах', 'хан', 'жуз', 'степь', 'ум', 'батыр', 'посл', 'торговал', 'туркестан', 'ясави', 'объедин', 'страна', 'своей'], r: ['росси', 'цин', 'джунгар', 'плен', 'крепост', 'гигант', 'оружие', 'уничтож', 'упраздн'] },
  build(G) {
    const { ctx, W, H, KK, C, S, E, WT, P, clamp, lerp, seg, ease, easeOut, easeIO, easeBack, ap, win2, camTrack, region, curve, territory, arrow, dot, ring, place, person, cloud, dots, big, counter, font, rr, shadow, noShadow, noise1 } = G;
    const T = (k, r) => [k, r];
    const ABY = [69.5, 51.6], SPB = [30.3, 59.94], PEK = [116.4, 39.9], TUR = [68.25, 43.3], ORB = [55.1, 51.77], OMB = [73.37, 54.98], KUL = [81.3, 43.92], TAS = [69.28, 41.31];
    const RUS = region([[24, 49], [36, 47], [45, 46.5], [50, 50.6], [55, 51.6], [61, 54.2], [69, 55.2], [76, 53.6], [82, 51.2], [88, 51.5], [97, 51], [106, 52], [125, 50], [150, 52], [150, 78], [10, 78], [10, 50]], .3, 2);
    const QING = region([[80.8, 49.4], [86, 49.9], [92, 48.6], [102, 47.5], [112, 45], [118, 47], [126, 49.5], [134, 48], [132, 40], [122, 22], [100, 20], [88, 27], [78, 34.5], [73.6, 38.6], [75.6, 40.6], [80, 42.6], [80.4, 45.4]], .3, 3);
    const JZ = region([[80.8, 49.4], [86, 49.9], [92, 48.6], [95.4, 45.2], [92.4, 42.6], [86, 42.4], [81.6, 43.6], [80.4, 46.4]], .3, 4);
    const KZ0 = region([[50.5, 47.4], [54.5, 51.2], [61, 53.6], [69, 54.6], [76, 53.2], [81.6, 50.6], [80.4, 46.4], [78.6, 44], [74, 43.6], [70, 42.6], [64.6, 43.2], [58, 44.6], [52.6, 45.6]], .25, 5);
    const SOUTH = region([[66, 43.8], [72, 44.4], [79.8, 45.4], [80.2, 42.8], [76, 42.3], [71, 41], [68.4, 41.6], [66.2, 42.6]], .2, 6);
    const ULY = region([[67.6, 45], [72.2, 46.4], [80, 47.2], [80.6, 44], [76, 42.3], [71, 41], [68.4, 41.6], [66.6, 43]], .2, 7);
    const ORTA = region([[62.4, 48.2], [64.2, 53.6], [69, 54.6], [76, 53.2], [81.6, 50.6], [80.6, 47.4], [72.2, 46.8], [67.6, 45.4], [64.4, 46.2]], .2, 8);
    const KISHI = region([[50.5, 47.4], [54.5, 51.2], [58.2, 52.2], [63.8, 53.2], [61.8, 48.2], [63.8, 46], [66.6, 43.4], [64, 43.2], [58, 44.6], [52.6, 45.6]], .2, 9);
    const FORTS = [[51.9, 47.1], [51.37, 51.23], [ORB[0], ORB[1]], [58.6, 51.2], [61.6, 54.0], [65.5, 54.9], [69.15, 54.87], [OMB[0], OMB[1]], [75.3, 53.5], [76.6, 52.4], [77.95, 51.7], [80.25, 50.41], [82.6, 49.95]];
    const t0 = S(T('Себебі', 'Причина')), tFort = S(T('Солтүстіктен', 'С севера')), tQ = S(T('Шығыста', 'На востоке')), tBorder = S(T('Енді оның', 'Теперь её')), tTwo = S(T('Екі алып', 'Два гиганта'));
    const tK = S(T('Күрес', 'Борьба')), tYoung = S(T('Абылай жастайынан', 'Абылай с юности')), tCapt = S(T('Жоңғар тұтқынында', 'Даже побывал')), tMind = S(T('Бірақ ол', 'Но воевал'));
    const tEnv = S(T('Ресейге елші', 'Отправлял послов')), tTrade = S(T('Екеуімен', 'Торговал')), tSwing = S(T('Бір империя', 'Давила')), tWar = S(T('Ал қырғыздармен', 'А воюя'));
    const tN = S(T('Нәтиже', 'Итог')), tKhan = S(T('Түркістанда', 'В Туркестане')), tUnite = S(T('Үш жүз', 'Три жуза')), tAns = S(T('Енді басындағы', 'Теперь ответ')), tPaper = S(T('Абылайдың', '«Подчинение»')), tNext = G.T_NEXT;
    const K0 = [
      [0, { lon: 70, lat: 50, z: 9 }], [2.6, { lon: 72, lat: 50, z: 13 }], [E(1), { lon: 72, lat: 50, z: 13.5 }], [S(2) + .3, { lon: 68, lat: 48.5, z: 34 }],
      [G.T_TITLE + .2, { lon: 68, lat: 48.5, z: 38 }], [G.T_TITLE_END, { lon: 66, lat: 51, z: 26 }],
      [tFort + .4, { lon: 64, lat: 52, z: 30 }], [tQ + .3, { lon: 84, lat: 46, z: 28 }], [tBorder + .6, { lon: 82, lat: 46, z: 36, rot: 2 }], [tTwo + .3, { lon: 72, lat: 50, z: 14 }],
      [tK + .3, { lon: 72, lat: 50, z: 26 }], [tYoung + .5, { lon: 70.5, lat: 51, z: 46 }], [tCapt + .5, { lon: 76, lat: 49, z: 30 }], [tMind + .5, { lon: 69.5, lat: 51.4, z: 56 }],
      [tEnv + .4, { lon: 70, lat: 50, z: 22 }], [tSwing + .3, { lon: 71, lat: 49, z: 20 }], [tWar + .5, { lon: 72, lat: 45, z: 32 }],
      [tN + .3, { lon: 69, lat: 44.5, z: 40 }], [tKhan + 1, { lon: 68.25, lat: 43.4, z: 130, rot: -2 }], [tUnite + .5, { lon: 66, lat: 48, z: 30 }],
      [tAns + .4, { lon: 72, lat: 50, z: 13 }], [tNext + .3, { lon: 72, lat: 50, z: 14 }], [tNext + 2, { lon: 67, lat: 50.5, z: 30 }], [G.END, { lon: 67, lat: 50.5, z: 33 }],
    ];
    const K = K0.map(([t, c]) => [t, { ...c, z: c.z * (c.z > 25 ? 1.2 : 1) }]);
    const punches = [S(2) + .1, tYoung + .2, tKhan + .5, S(T('Мың жеті жүз жетпіс', 'Тысяча семьсот семьдесят')) + .1];
    const toS = curve(ABY, SPB, -.12), toP = curve(ABY, PEK, .12);
    const CAR = [[ABY, ORB, -.1], [ABY, OMB, .12], [ABY, KUL, .1]].map(([a, b, k]) => curve(a, b, k));
    const sh = (rings, dx, dy) => rings.map(r => r.map(q => [q[0] + dx, q[1] + dy]));
    function letter(pts, u, a, burn = 0) {          // a white letter flying along a curve, burning at the end
      if (a <= .004) return; const i = Math.min(pts.length - 1, Math.round(clamp(u) * (pts.length - 1))), p = P(pts[i][0], pts[i][1]);
      ctx.save(); ctx.globalAlpha = a * (1 - burn); ctx.translate(p[0], p[1]); ctx.rotate(Math.sin(u * 9) * .15); const k = 1 + burn * .4; ctx.scale(k, k);
      shadow(ctx, .3, 14, 4); rr(ctx, -34, -24, 68, 48, 6); ctx.fillStyle = burn > 0 ? `rgb(255,${Math.round(255 - 120 * burn)},${Math.round(255 - 200 * burn)})` : '#fff'; ctx.fill(); noShadow(ctx);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-34, -24); ctx.lineTo(0, 4); ctx.lineTo(34, -24); ctx.stroke(); ctx.strokeRect(-34, -24, 68, 48);
      if (burn > 0) { for (let j = 0; j < 7; j++) { const x = -30 + j * 10, h = 20 + 26 * Math.abs(noise1(j * 3 + u * 40)); ctx.fillStyle = j % 2 ? C.acc : C.foe; ctx.beginPath(); ctx.moveTo(x - 6, -20); ctx.quadraticCurveTo(x, -20 - h * 1.5 * burn, x + 6, -20); ctx.fill(); } }
      ctx.restore();
    }
    return {
      punches, pops: [tYoung + .1, tCapt + .3, tKhan + .8], booms: [tQ + .6],
      cam: t => camTrack(K, t, punches),
      draw(t) {
        const all = win2(t, 1.6, G.T_CTA + .2, .5, .4);
        // scales: the empires lean in and out in turn
        const sw = seg(t, tSwing - .2, tWar + .2), osc = Math.sin(sw * Math.PI * 3) * (1 - Math.abs(sw * 2 - 1) * .3) * (sw > 0 && sw < 1 ? 1 : 0);
        const tight = ease(seg(t, tTwo, tTwo + 1)) * (1 - ease(seg(t, tK, tK + 1))) + ease(seg(t, tNext + .5, tNext + 2));
        territory(sh([RUS], 0, -1.2 * tight - 1.4 * Math.max(0, osc)), C.rus, { a: all, fill: .34 });
        const jq = ease(seg(t, tQ + .4, tQ + 2));                                     // Jungaria taken by the Qing
        territory(sh([QING], -1.6 * tight - 2 * Math.max(0, -osc), 0), C.qing, { a: all, fill: .38 });
        territory([JZ], C.foe, { a: all * (1 - jq), fill: .34 });
        const one = easeIO(seg(t, tUnite + .1, tUnite + 1.4));
        const kz = win2(t, 1.8, G.T_CTA + .2, .5, .4);
        territory([KZ0], C.our, { a: kz * (1 - .7 * one * 0), fill: .32 + .1 * one, rim: 1 });
        territory([SOUTH], C.our, { a: kz * ap(t, tWar + .2, .4), grow: { c: [70, 44], u: seg(t, tWar + .2, tWar + 2) }, fill: .34 });
        const z3 = win2(t, tN + .2, tUnite + 1.2, .5, .6);
        territory([ULY], '#2BB673', { a: z3 * (1 - one), fill: .25 }); territory([ORTA], '#1E8E5A', { a: z3 * (1 - one), fill: .25 }); territory([KISHI], '#5CCB8F', { a: z3 * (1 - one), fill: .25 });
        place(SPB, KK ? 'Петербург' : 'Петербург', win2(t, 2.6, S(2) + .5, .3, .3) + win2(t, tAns + .2, tNext + .3, .3, .3), { col: C.rus, side: 'r', size: 40 });
        place(PEK, KK ? 'Пекин' : 'Пекин', win2(t, 2.8, S(2) + .5, .3, .3) + win2(t, tAns + .2, tNext + .3, .3, .3), { col: C.qing, side: 'l', size: 40 });
        place([60, 60], KK ? 'Ресей империясы' : 'Российская империя', win2(t, 2.6, tK, .4, .4) + win2(t, tAns + .3, tNext + .3, .3, .3), { col: C.rus, side: 'r', size: 36 });
        place([100, 38], KK ? 'Цин империясы' : 'Империя Цин', win2(t, 2.8, tK, .4, .4) + win2(t, tAns + .3, tNext + .3, .3, .3), { col: C.qing, side: 'l', size: 36 });
        // the two letters
        const la = win2(t, 2.4, S(2) + .3, .2, .3);
        letter(toS, easeIO(seg(t, 2.4, E(0))), la); letter(toP, easeIO(seg(t, 2.6, E(0) + .2)), la);
        arrow(toS, '#ffffff', easeIO(seg(t, 2.4, E(0))), { w: 6, dash: [10, 10], head: false, a: la * .9 });
        arrow(toP, '#ffffff', easeIO(seg(t, 2.6, E(0) + .2)), { w: 6, dash: [10, 10], head: false, a: la * .9 });
        const lb = win2(t, tPaper - .1, tNext + .2, .2, .3), burn = seg(t, tPaper + 1, tPaper + 2.4);
        letter(toS, .5 * easeIO(seg(t, tPaper - .1, tPaper + 1)), lb, burn); letter(toP, .5 * easeIO(seg(t, tPaper - .1, tPaper + 1)), lb, burn);
        // forts
        const fa = win2(t, tFort, G.T_CTA + .2, .3, .4);
        FORTS.forEach((f, i) => { const p = P(f[0], f[1]), a = fa * ap(t, tFort + .2 + i * .18, .25); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; shadow(ctx, .2, 8, 2);
          ctx.fillStyle = '#fff'; ctx.fillRect(p[0] - 13, p[1] - 13, 26, 26); noShadow(ctx); ctx.fillStyle = C.rus; ctx.fillRect(p[0] - 9, p[1] - 9, 18, 18); ctx.restore(); });
        [[[96, 47], [83.5, 47.2]], [[100, 43], [81.6, 44]]].forEach(([a, b], i) => arrow(curve(a, b, .08), C.qing, easeOut(seg(t, tBorder + i * .3, tBorder + 1.3 + i * .3)), { w: 12, a: win2(t, tBorder, tK + .3, .2, .4) }));
        place([83.2, 47.2], KK ? 'Тарбағатай' : 'Тарбагатай', win2(t, tBorder + .8, tK, .3, .4), { col: C.qing, side: 'b', size: 32 });
        place([81.2, 43.9], KK ? 'Іле' : 'Или', win2(t, tBorder + 1, tK, .3, .4), { col: C.qing, side: 'b', size: 32 });
        // Abylai
        const aa = win2(t, tYoung, tN + .3, .35, .4);
        person(ABY, KK ? 'Абылай' : 'Абылай', KK ? 'сұлтан, батыр' : 'султан, батыр', C.our, aa, { side: 'r', size: 42, pulse: t > tMind ? (t * .9) % 1 : -1 });
        if (t > tMind && t < tN) { const p = P(ABY[0], ABY[1]), u = (t * .6) % 1; ctx.save(); ctx.globalAlpha = aa * .5; ctx.strokeStyle = C.our; ctx.lineWidth = 3;
          for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(p[0], p[1], 60 + k * 70, 0, 7); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.arc(p[0], p[1], 200, u * 6.28, u * 6.28 + .5); ctx.closePath(); ctx.fillStyle = rgbaG(.25); ctx.fill(); ctx.restore(); }
        const cp = curve(ABY, [85, 46.5], .15), ca = win2(t, tCapt, tMind + .3, .2, .3), cu = seg(t, tCapt + .1, tCapt + 1.8);
        arrow(cp, C.our, cu < .5 ? cu * 2 : 1, { w: 8, dash: [14, 12], head: false, a: ca, from: cu > .5 ? (cu - .5) * 2 : 0 });
        place([85, 46.5], KK ? 'тұтқын' : 'плен', win2(t, tCapt + .6, tMind + .3, .3, .3), { col: C.foe, side: 't', fg: C.foe, size: 34 });
        CAR.forEach((c, i) => arrow(c, C.our, easeOut(seg(t, (i < 2 ? tEnv : WT(T('Цинге', 'И в Цин'), T('цин', 'цин'))) + .1 + i * .2, (i < 2 ? tEnv : tTrade) + 1.6 + i * .2)), { w: 10, dash: [16, 12], a: win2(t, tEnv, tSwing + .3, .2, .4) }));
        place(ORB, KK ? 'Орынбор' : 'Оренбург', win2(t, tEnv + .9, tSwing + .3, .3, .3), { col: C.rus, side: 'l', size: 34 });
        place(OMB, KK ? 'Омбы' : 'Омск', win2(t, tEnv + 1.1, tSwing + .3, .3, .3), { col: C.rus, side: 'r', size: 34 });
        place(KUL, KK ? 'Құлжа' : 'Кульджа', win2(t, tTrade - .2, tSwing + .3, .3, .3), { col: C.qing, side: 'r', size: 34 });
        place(TAS, KK ? 'Ташкент' : 'Ташкент', win2(t, tWar + .8, tN + .2, .3, .3), { col: C.our, side: 'r', size: 34 });
        // khan at Turkistan, the white felt
        const ka = win2(t, tKhan + .2, tUnite + .6, .3, .4);
        if (ka > 0) { const p = P(TUR[0], TUR[1]), u = ap(t, WT(T('Түркістанда', 'В Туркестане'), T('ақ', 'бел')) - .1, .5); ctx.save(); ctx.globalAlpha = ka * u;
          ctx.beginPath(); ctx.ellipse(p[0], p[1] + 8, 120 * (1 + .1 * Math.sin(t * 3)), 46, 0, 0, 7); ctx.fillStyle = '#fff'; shadow(ctx, .25, 30, 6); ctx.fill(); noShadow(ctx);
          ctx.strokeStyle = C.acc; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); }
        place(TUR, KK ? 'Түркістан · Ясауи кесенесі' : 'Туркестан · мавзолей Ясави', win2(t, tKhan + .1, tUnite + .5, .3, .4), { col: C.our, side: 't', size: 34 });
        person(TUR, KK ? 'Абылай хан' : 'Абылай-хан', null, C.our, win2(t, tKhan + .8, tUnite + .5, .3, .4), { side: 'r', size: 42 });
      },
      over(t) {
        big([['«' + (KK ? 'БАҒЫНАМЫН' : 'ПОДЧИНЯЮСЬ') + '»', 'n'], ['×2', 'y']], H * .2, win2(t, 2.4, S(2), .4, .3), { size: 84 });
        big([[KK ? 'ЕШҚАЙСЫСЫНА' : 'НИ ОДНОЙ', 'g']], H * .2, win2(t, S(1) + .2, G.T_TITLE, .3, .3), { size: 84, sub: KK ? 'бағынбады' : 'не подчинился' });
        big([[KK ? '2 АЛЫП' : '2 ГИГАНТА', 'n'], ['+', 'n'], [KK ? 'ДАЛА' : 'СТЕПЬ', 'g']], H * .2, win2(t, tTwo, tK - .1, .3, .3), { size: 80 });
        big([[KK ? 'ҚЫЛЫШ' : 'САБЛЯ', 'n'], ['+', 'n'], [KK ? 'АҚЫЛ' : 'УМ', 'g']], H * .2, win2(t, tMind + .2, tEnv, .3, .3), { size: 88 });
        big([[KK ? 'ХАН' : 'ХАН', 'g'], ['1771', 'y']], H * .2, win2(t, S(T('Мың жеті жүз жетпіс', 'Тысяча семьсот семьдесят')) - .1, tUnite + .2, .35, .3) + win2(t, tKhan + 2.2, tUnite + .2, .3, .3) * 0, { size: 96 });
        const pa = win2(t, tPaper + .4, tNext + .1, .35, .3);
        if (pa > 0) { ctx.save(); ctx.globalAlpha = pa; const y = H * .16; shadow(ctx, .2, 26, 8); rr(ctx, 80, y, W - 160, 250, 34); ctx.fillStyle = '#fff'; ctx.fill(); noShadow(ctx);
          ctx.textAlign = 'center'; font(ctx, 52, 900, 'IT'); ctx.fillStyle = C.grey2 || '#5B6577';
          ctx.fillStyle = '#5B6577'; ctx.fillText(KK ? 'ҚАҒАЗДА — БАҒЫНЫШТЫ' : 'НА БУМАГЕ — ПОДЧИНЁН', W / 2, y + 100);
          const u = ap(t, tPaper + 1.6, .4); ctx.globalAlpha = pa * u; ctx.fillStyle = C.our; ctx.fillText(KK ? 'ІС ЖҮЗІНДЕ — ЕРКІН' : 'НА ДЕЛЕ — СВОБОДЕН', W / 2, y + 190); ctx.restore(); }
      },
    };
    function rgbaG(a) { return `rgba(43,182,115,${a})`; }
  },
};
