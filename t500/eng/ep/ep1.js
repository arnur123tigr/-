// Тәуелсіздікке 500 жыл · 1: Керей мен Жәнібек · «Қазақ — еркін адам» (1465)
export default {
  nextFrom: ['Бірақ мемлекетке', 'Но государству'],
  cta: 1,
  L: KK => KK ? { title: 'Керей мен Жәнібек', date: '1465', cent: 'XV ғасыр', nextT: 'Тәуке хан · Жеті жарғы' }
              : { title: 'Керей и Жанибек', date: '1465', cent: 'XV век', nextT: 'Тауке-хан · Жеты жаргы' },
  keys: KK => KK ? { g: ['керей', 'жәнібек', 'қазақ', 'еркін', 'шу', 'жетісу', 'хандығы', 'халық', 'ел ', 'бағынбай', 'атымыз', 'мемлекет'], r: ['әбілқайыр', 'ойрат', 'қатал'] }
                 : { g: ['керей', 'жанибек', 'казах', 'свобод', 'шу', 'ханств', 'народ', 'государств', 'не подчин'], r: ['абулхаир', 'ойрат', 'жёстк'] },
  build(G) {
    const { ctx, W, H, KK, C, S, E, WT, P, clamp, lerp, seg, ease, easeOut, easeIO, ap, win2, camTrack, region, curve, territory, arrow, dot, place, person, cloud, dots, big, counter, quote, font, rr, shadow, noShadow } = G;
    const T = (k, r) => [k, r];
    const SYG = [67.05, 44.05], SHU = [73.3, 43.95], KOZ = [74.75, 43.3], TOB = [64.6, 52.6], TUR = [68.25, 43.3], ESEN = [78.3, 42.55], KJ = [68.4, 44.55];
    const RED = region([[57.5, 51.8], [62.5, 54.4], [68, 54.2], [71.6, 51.2], [72.2, 47.6], [70.8, 44.9], [68.8, 43.3], [65.6, 43.5], [61.6, 44.7], [58.4, 46.5], [56.4, 49.4]], .25, 3);
    const MOG = region([[72.6, 46.4], [79.5, 47.6], [86.5, 47], [90, 43.5], [86, 40.3], [78, 40.2], [73.2, 41.2], [71.6, 43.2]], .25, 5);
    const KH = region([[71.2, 45.4], [74, 46.6], [78.2, 46.9], [81.4, 45.6], [80.8, 43.2], [77.6, 42.5], [74.4, 42.4], [72, 42.7], [70.4, 43.8]], .2, 7);
    const ALL = region([[48.5, 48.2], [53.5, 52], [61, 54.6], [70, 55.2], [78.5, 53.6], [84.5, 50.3], [83.2, 46.2], [80.4, 42.8], [74, 42.2], [68, 41.7], [61.5, 43.2], [55.5, 44.6], [51, 45.8]], .3, 9);
    const t0 = S(T('Себебі', 'Причина')), tQat = S(T('Ол қатал', 'Он был')), t57 = S(T('Мың төрт жүз елу', 'Тысяча четыреста пятьдесят')), tWeak = S(T('Хан әлсіреді', 'Хан ослаб'));
    const tK = S(T('Күрес', 'Борьба')), tKJ = S(T('Екі сұлтан', 'Два султана')), tGo = S(T('Олар өз', 'Они забрали')), tMog = S(T('Ол жерді', 'Эти земли')), tFlow = S(T('Ал оларға', 'А к ним'));
    const tDul = S(T('Мұхаммед', 'Мухаммед')), tName = S(T('Оларды', 'Их стали')), tN = S(T('Нәтиже', 'Итог')), tAbl = S(T('Әбілқайыр оларды', 'Абулхаир пошёл')), tAns = S(T('Енді басындағы', 'Теперь ответ'));
    const tNext = G.T_NEXT, tCta = G.T_CTA, tHook2 = S(1);
    const K0 = [
      [0, { lon: 70, lat: 46, z: 13 }], [2.6, { lon: 68.8, lat: 44.6, z: 46 }], [E(1) + .3, { lon: 68.6, lat: 44.4, z: 58, rot: -2 }],
      [S(2) + .2, { lon: 68.4, lat: 44.2, z: 52 }], [G.T_TITLE + .3, { lon: 67.5, lat: 46.2, z: 40 }], [G.T_TITLE_END, { lon: 66.5, lat: 47.2, z: 36 }],
      [t0 + .6, { lon: 64.5, lat: 48.6, z: 31 }], [tQat + .2, { lon: 64.8, lat: 48.2, z: 34, rot: 2 }], [t57 - .2, { lon: 67.5, lat: 45.6, z: 44 }],
      [t57 + 1.6, { lon: 68.6, lat: 44.6, z: 66 }], [tWeak + .3, { lon: 66, lat: 47, z: 32, rot: -1 }], [tK + .3, { lon: 67.5, lat: 45.2, z: 46 }],
      [tKJ + 1.2, { lon: 68.6, lat: 44.6, z: 70 }], [tGo + .4, { lon: 70.2, lat: 44.6, z: 54 }], [tGo + 3.4, { lon: 72.6, lat: 44.2, z: 60, rot: 2 }],
      [tMog + .6, { lon: 76.5, lat: 44.2, z: 34 }], [tFlow - .2, { lon: 75.5, lat: 44.6, z: 36 }], [tFlow + .9, { lon: 71.5, lat: 45.6, z: 30 }],
      [tDul + .3, { lon: 73.2, lat: 44.2, z: 52 }], [tName + .3, { lon: 73.6, lat: 44.4, z: 58, rot: -2 }], [tN + .4, { lon: 75.8, lat: 44.7, z: 36 }],
      [tAbl + .4, { lon: 71, lat: 45.6, z: 30 }], [tAns + .5, { lon: 67.5, lat: 47.6, z: 20 }], [tNext - .2, { lon: 67, lat: 47.5, z: 21 }],
      [tNext + 1.4, { lon: 68.25, lat: 43.6, z: 58 }], [tCta, { lon: 68.3, lat: 43.6, z: 62 }], [G.END, { lon: 68.3, lat: 43.7, z: 66 }],
    ];
    const K = K0.map(([t, c]) => [t, { ...c, z: c.z * (c.z > 25 ? 1.5 : 1) }]);
    const punches = [WT(T('Ол сөз', 'И это'), T('еркін', 'свобод')), t57 + .1, tKJ + .3, WT(T('Мұхаммед', 'Мухаммед'), T('екі', 'двух')), S(T('Мың төрт жүз алпыс', 'Тысяча четыреста шестьдесят')) + .1];
    // the uluses (small green camps) inside Abulkhair's land and the arrows from his seat to them
    const ULUS = [[60.5, 50.2], [63.4, 51.8], [66.6, 51.2], [69.6, 49.4], [62.2, 47.0], [65.8, 46.2], [69.4, 46.9], [59.4, 48.2]];
    const ORDA = [65.4, 48.6];
    const OIRAT = cloud(140, 5, (r, i) => ({ s: [82 + r() * 6, 44.5 + r() * 4], e: [SYG[0] + .4 + r() * 1.6, SYG[1] - .6 + r() * 1.4], t0: t57 + .1 + r() * 1.2, d: 1.8 + r() * .5 }));
    const COL = cloud(90, 11, (r, i) => { const k = i / 90; return { s: [KJ[0] - .6 + r() * 1.2, KJ[1] - .4 + r() * .8], e: [SHU[0] - .8 + r() * 1.6, SHU[1] - .45 + r() * .9], t0: tGo + .2 + k * 1.6, d: 2.6 }; });
    const SRC = [[60, 50], [64, 53], [69, 52.5], [58, 46], [62, 44.5], [66.5, 47.5], [70, 49.8], [64, 49]];
    const FLOW = cloud(240, 23, (r, i) => { const s = SRC[i % SRC.length]; return { s: [s[0] + r() * 2 - 1, s[1] + r() * 1.6 - .8], e: [SHU[0] - 1.6 + r() * 3.6, SHU[1] - .9 + r() * 1.9], t0: tFlow + .1 + r() * 2.6, d: 2.2 + r() * .8 }; });
    const ROUTE = curve(KJ, SHU, -.12), ABL = curve(ORDA, [74.5, 45], .1), ESA = curve(ESEN, [74.2, 43.7], .15);
    const SYR = [[61.2, 46.0], [63, 45.4], [64.9, 44.9], [66.4, 44.6], [67.5, 43.9]];
    function riverLabel(ll, txt, a, rot = 0) { if (a <= 0) return; const p = P(ll[0], ll[1]); ctx.save(); ctx.globalAlpha = a; ctx.translate(p[0], p[1]); ctx.rotate(rot); font(ctx, 30, 700, 'IN');
      ctx.fillStyle = '#3d8fb8'; ctx.textAlign = 'center'; ctx.shadowColor = 'rgba(255,255,255,.95)'; ctx.shadowBlur = 8; ctx.fillText(txt, 0, 0); ctx.restore(); }
    return {
      punches, pops: [tKJ + .1, tMog + .5, tDul + .1, tName + .1], booms: [t57 + 1.4, tN + .2],
      cam: t => camTrack(K, t, punches),
      draw(t) {
        // red: Abulkhair's khanate
        const redA = win2(t, t0 + .2, tAns + .6, .4, .8) * (1 - .55 * ease(seg(t, tWeak, tWeak + 1))) * (1 - .5 * ease(seg(t, tFlow + .8, tFlow + 3)));
        territory([RED], C.foe, { a: redA, grow: { c: ORDA, u: seg(t, t0 + .2, t0 + 1.6), km: 1600 }, fill: .3 + .08 * Math.sin(t * 5) * seg(t, tWeak, tWeak + .5) * (1 - seg(t, tK, tK + .5)) });
        // grey: Moghulistan
        territory([MOG], C.nb, { a: win2(t, tMog + .1, tNext + .5, .5, .8), grow: { c: ESEN, u: seg(t, tMog + .1, tMog + 1.5), km: 1400 }, fill: .28 });
        // green: the new khanate, then the whole steppe
        territory([KH], C.our, { a: win2(t, tN + .2, tNext + 1.2, .4, .6), grow: { c: SHU, u: seg(t, tN + .2, tN + 2), km: 1000 }, fill: .38 });
        territory([ALL], C.our, { a: win2(t, tAns + .3, tNext + 1.2, .4, .6), grow: { c: SHU, u: seg(t, tAns + .3, tAns + 2.4), km: 2600 }, fill: .3 });
        riverLabel([63.6, 45.55], KK ? 'Сырдария' : 'Сырдарья', win2(t, 2.4, t0 + 3, .5, .5) + win2(t, t57, tK + 3, .5, .5), -.28);
        // uluses + red arrows
        const ua = win2(t, tQat - .2, tK + .2, .3, .4);
        ULUS.forEach((u, i) => { const p = P(u[0], u[1]); dot(p[0], p[1], 9, C.our, ua * ap(t, tQat - .2 + i * .08, .25)); });
        ULUS.forEach((u, i) => arrow(curve(ORDA, u, .12, 20), C.foe, easeOut(seg(t, tQat + .3 + i * .12, tQat + 1.1 + i * .12)), { w: 7, a: win2(t, tQat + .2, t57 + .2, .2, .4) }));
        person(ORDA, KK ? 'Әбілқайыр хан' : 'Абулхаир-хан', KK ? 'Көшпелі өзбектер хандығы' : 'Ханство кочевых узбеков', C.foe,
          win2(t, t0 + .9, tKJ + .2, .4, .5) * (1 - .5 * ease(seg(t, tWeak, tWeak + .6))), { side: 'r', pulse: t > tQat ? (t * .8) % 1 : -1 });
        place(TOB, KK ? 'Тобыл' : 'Тобол', win2(t, t0 + .7, t57 - .2, .3, .4), { side: 'r' });
        place(SYG, KK ? 'Сығанақ' : 'Сыгнак', win2(t, t57 - .3, tK + .3, .3, .4), { side: 'l', col: C.foe });
        // 1457: the Oirats crush Abulkhair at Sygnak
        dots(OIRAT, t, C.nb, { a: win2(t, t57 + .1, tWeak + 1.2, .3, .6), r: 5 });
        counter('1457', W / 2, H * .2, win2(t, t57 + .05, tWeak + .2, .25, .3), { size: 110 });
        // Kerey and Zhanibek
        const kjA = win2(t, tKJ + .1, tMog + .3, .35, .5);
        const kjp = ROUTE[Math.round(easeIO(seg(t, tGo + .2, tGo + 3)) * (ROUTE.length - 1))];
        const kjll = t < tGo ? KJ : kjp;
        person([kjll[0] - .1, kjll[1] + .75], KK ? 'Керей' : 'Керей', KK ? 'сұлтан' : 'султан', C.our, kjA * ap(t, tKJ + .1), { side: 'l', size: 38 });
        person([kjll[0] + .1, kjll[1] - .75], KK ? 'Жәнібек' : 'Жанибек', KK ? 'сұлтан' : 'султан', C.our, kjA * ap(t, WT(T('Екі сұлтан', 'Два султана'), T('Жәнібек', 'Жанибек')) - .1), { side: 'r', size: 38 });
        arrow(ROUTE, C.our, easeOut(seg(t, tGo + .1, tGo + 3)), { w: 9, dash: [18, 16], a: win2(t, tGo, tN + .5, .2, .5) });
        dots(COL, t, C.our, { a: win2(t, tGo + .1, tN + .8, .3, .6), r: 5.5 });
        place(SHU, KK ? 'Шу' : 'Шу', win2(t, tMog + .3, tNext, .3, .5), { side: 't', col: C.our });
        place(KOZ, KK ? 'Қозыбасы' : 'Козыбасы', win2(t, tGo + 2.2, tN + .5, .3, .5), { side: 'b', col: C.our });
        // Moghulistan and Esen-Buqa
        person(ESEN, 'Есен-Бұға', KK ? 'Моғолстан ханы' : 'хан Моголистана', C.nb, win2(t, tMog + .5, tDul, .4, .5), { side: 'b', size: 38 });
        if (!KK) {}
        arrow(ESA, C.nb, easeOut(seg(t, S(T('Оған да', 'Ему тоже')) - .1, S(T('Оған да', 'Ему тоже')) + 1)), { w: 9, a: win2(t, tMog + 1, tFlow + .6, .2, .4) });
        // people flow to the Shu from everywhere
        dots(FLOW, t, C.our, { a: win2(t, tFlow, tN + 1.5, .2, .8), r: 5 });
        // Abulkhair's last campaign: the arrow breaks halfway
        const ab = win2(t, tAbl + .1, tAns + .4, .2, .4);
        arrow(ABL, C.foe, .52 * easeOut(seg(t, tAbl + .2, tAbl + 1.6)), { w: 10, head: seg(t, tAbl + .2, S(T('Бірақ жолда', 'Но умер'))) < 1, a: ab });
        if (t > S(T('Бірақ жолда', 'Но умер'))) { const m = ABL[Math.round(.52 * (ABL.length - 1))], p = P(m[0], m[1]), u = ap(t, S(T('Бірақ жолда', 'Но умер')), .25);
          ctx.save(); ctx.globalAlpha = ab * u; ctx.strokeStyle = C.foe; ctx.lineWidth = 12; ctx.lineCap = 'round'; const s = 26 * (1.4 - .4 * u);
          ctx.beginPath(); ctx.moveTo(p[0] - s, p[1] - s); ctx.lineTo(p[0] + s, p[1] + s); ctx.moveTo(p[0] + s, p[1] - s); ctx.lineTo(p[0] - s, p[1] + s); ctx.stroke(); ctx.restore(); }
        place(TUR, KK ? 'Түркістан' : 'Туркестан', ap(t, tNext + .8, .4), { side: 'r', col: C.our, size: 38, pulse: (t * .7) % 1 });
      },
      over(t) {
        // hook
        const ha = win2(t, 2.2, S(2) + .5, .4, .4) * (1 - ease(seg(t, S(2), S(2) + .5)));
        const yk = H * .25 - 300 * easeIO(seg(t, S(2), S(2) + .5));
        big(KK ? [['ҚАЗАҚ', 'n'], ['=', 'n'], ['ЕРКІН', t > WT(1, 'еркін') ? 'y' : 'n'], ['АДАМ', 'n']] : [['КАЗАХ', 'n'], ['=', 'n'], ['СВОБОДНЫЙ', t > WT(1, 'свобод') ? 'y' : 'n']], yk, ha, { size: KK ? 84 : 80, sub: t > tHook2 - .1 ? (KK ? 'халықтың аты = бір сөз' : 'имя народа = одно слово') : null });
        // 200 000
        const dA = win2(t, tDul + .1, tName + .1, .3, .3);
        quote(KK ? '«Тарих-и Рашиди»' : '«Тарих-и Рашиди»', KK ? 'Мұхаммед Хайдар Дулати' : 'Мухаммед Хайдар Дулати', W / 2, H * .17, dA);
        const n = Math.round(200000 * easeOut(seg(t, WT(T('Мұхаммед', 'Мухаммед'), T('екі', 'двух')) - .3, WT(T('Мұхаммед', 'Мухаммед'), T('екі', 'двух')) + .7)) / 1000) * 1000;
        counter(n.toLocaleString('ru-RU').replace(/,/g, ' '), W / 2, H * .31, dA * ap(t, WT(T('Мұхаммед', 'Мухаммед'), T('екі', 'двух')) - .35, .3), { size: 120 });
        // ҚАЗАҚТАР
        big([[KK ? 'ҚАЗАҚТАР' : 'КАЗАХИ', 'g']], H * .22, win2(t, tName + .1, tN - .1, .35, .3), { size: 100, sub: KK ? 'еркін, бағынбайтын' : 'свободные, никому не подчинились' });
        // the khanate 1465
        big([[KK ? 'ҚАЗАҚ ХАНДЫҒЫ' : 'КАЗАХСКОЕ ХАНСТВО', 'n'], ['1465', 'y']], H * .2, win2(t, S(T('Жаңа мемлекет', 'Новое государство')) + .1, tAbl, .35, .3), { size: KK ? 72 : 62 });
        big([[KK ? 'ЕРКІН ЕЛ' : 'СВОБОДНЫЙ НАРОД', 'g']], H * .2, win2(t, tAns + 1.2, tNext + .1, .4, .3), { size: 100 });
      },
    };
  },
};
