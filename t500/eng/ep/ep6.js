// Тәуелсіздікке 500 жыл · 6: Исатай мен Махамбет · «Қылыштан бетер қорыққан өлең» (1836–1838)
export default {
  nextFrom: ['Ал жүз елу', 'А через'],
  cta: 6,
  L: KK => KK ? { title: 'Исатай мен Махамбет', date: '1836–1838', cent: 'XIX ғасыр', nextT: 'Қайрат Рысқұлбеков · 1986' }
              : { title: 'Исатай и Махамбет', date: '1836–1838', cent: 'XIX век', nextT: 'Кайрат Рыскулбеков · 1986' },
  keys: KK => KK ? { g: ['исатай', 'махамбет', 'батыр', 'ақын', 'өлең', 'көтеріліс', 'халық', 'есет', 'көтібар', 'тірі', 'сөз', 'студент'], r: ['жәңгір', 'хан', 'ресей', 'жазалаушы', 'зеңбірек', 'сатқын', 'патша', 'салық'] }
                 : { g: ['исатай', 'махамбет', 'батыр', 'поэт', 'стих', 'восстан', 'народ', 'есет', 'котибар', 'живы', 'слово', 'студент'], r: ['жангир', 'хан', 'росси', 'карательн', 'пушк', 'предател', 'царск', 'налог'] },
  build(G) {
    const { ctx, W, H, KK, C, S, E, P, clamp, lerp, seg, ease, easeOut, easeIO, ap, win2, camTrack, region, curve, territory, arrow, dot, ring, place, person, cloud, dots, big, counter, quote, font, rr, shadow, noShadow, hash } = G;
    const T = (k, r) => [k, r];
    const URDA = [47.43, 48.8], NAR = [48.6, 47.7], AKB = [54.9, 50.6], ORB = [55.1, 51.77], URL = [51.37, 51.23], ATR = [51.92, 47.1], EMB = [56.6, 48.3], YRG = [61.3, 48.6], ALM = [76.95, 43.24];
    const BOK = region([[46.3, 48.9], [47.6, 50.1], [49.6, 50.7], [51.0, 50.7], [51.5, 49.6], [51.6, 48.2], [51.4, 47.2], [49.8, 46.6], [48.2, 46.5], [47.2, 47.0], [46.6, 47.9]], .12, 4);
    const ESZ = region([[53.6, 49.4], [57.6, 49.6], [61.4, 49.4], [62.4, 47.8], [60, 46.8], [56, 46.6], [53.8, 47.4]], .2, 8);
    const RUSN = region([[30, 52.6], [44.5, 51.6], [47, 51.2], [50.5, 51.6], [55, 52.1], [60, 52.6], [70, 55], [90, 55], [90, 70], [30, 70]], .3, 3);
    const t0 = S(T('Себебі', 'Причина')), tBok = S(T('Еділ мен', 'Между Волгой')), tJan = S(T('Ханы', 'Её хан')), tLand = S(T('Ең жақсы', 'Лучшие')), tTax = S(T('Ал халыққа', 'А народу'));
    const tK = S(T('Күрес', 'Борьба')), t36 = S(T('Мың сегіз жүз отыз алты', 'Тысяча восемьсот тридцать шестой')), tIsa = S(T('Батыр Исатай', 'Батыр Исатай')), tMah = S(T('Қасында', 'Рядом'));
    const tPoem = S(T('Махамбеттің өлеңдері', 'Стихи Махамбета')), tHorse = S(T('Өлең естіген', 'Кто слышал')), t37 = S(T('Мың сегіз жүз отыз жеті', 'В тысяча восемьсот тридцать седьмом'));
    const tHelp = S(T('Бірақ хан', 'Но хан')), tOtr = S(T('Зеңбірегі', 'Пришёл')), t38 = S(T('Мың сегіз жүз отыз сегіз', 'Тысяча восемьсот тридцать восьмой')), tIdie = S(T('Исатай шайқаста', 'Исатай погиб'));
    const tMf = S(T('Махамбет тағы', 'Махамбет боролся')), t46 = S(T('Мың сегіз жүз қырық алты', 'В тысяча восемьсот сорок шестом'));
    const tN = S(T('Нәтиже', 'Итог')), tWest = S(T('Бірақ батыстағы', 'Но борьба')), tEset = S(T('Кіші жүзде', 'В Младшем')), tPeace = S(T('Ақыры', 'В итоге'));
    const tAns = S(T('Енді басындағы', 'Теперь ответ')), tAlive = S(T('Махамбет өлді', 'Махамбет погиб')), tWord = S(T('Короче', 'Короче')), tNext = G.T_NEXT;
    const K0 = [
      [0, { lon: 52, lat: 49, z: 12 }], [2.4, { lon: 49.5, lat: 48.6, z: 22 }], [E(1), { lon: 49, lat: 48.6, z: 60 }], [S(2) + .3, { lon: 49, lat: 48.7, z: 75 }],
      [G.T_TITLE + .2, { lon: 49, lat: 48.7, z: 70 }], [G.T_TITLE_END, { lon: 49.2, lat: 48.6, z: 60 }],
      [tJan + .3, { lon: 48.4, lat: 48.6, z: 85, rot: -2 }], [tLand + .4, { lon: 49.2, lat: 48.2, z: 80 }], [tTax + .5, { lon: 49.2, lat: 48.2, z: 72 }],
      [tK + .3, { lon: 49.2, lat: 48.2, z: 72 }], [tIsa + .5, { lon: 48.8, lat: 47.9, z: 105 }], [tPoem + .3, { lon: 49.4, lat: 48.2, z: 80 }],
      [t37 + .4, { lon: 48.2, lat: 48.5, z: 95, rot: 2 }], [tHelp + .3, { lon: 51, lat: 49.8, z: 48 }], [tOtr + 1, { lon: 52, lat: 50, z: 46 }],
      [t38 + .6, { lon: 54.4, lat: 50.4, z: 105 }], [tMf + .3, { lon: 52.5, lat: 48.6, z: 55 }], [t46 + .6, { lon: 52.4, lat: 48, z: 75 }],
      [tN + .2, { lon: 53.5, lat: 48.6, z: 45 }], [tEset + .5, { lon: 57.4, lat: 48.2, z: 58 }], [tPeace + .5, { lon: 57.2, lat: 48.8, z: 66 }],
      [tAns + .3, { lon: 53, lat: 48.6, z: 30 }], [tWord + .6, { lon: 54, lat: 48.6, z: 26 }],
      [tNext + .2, { lon: 56, lat: 47.8, z: 26 }], [tNext + 2.6, { lon: 75, lat: 44.2, z: 36 }], [G.END, { lon: 76.4, lat: 43.6, z: 40 }],
    ];
    const K = K0.map(([t, c]) => [t, { ...c, z: c.z * (c.z > 41 ? 2.3 : c.z > 25 ? 1.2 : 1) }]);
    const punches = [S(2) + .1, tIsa + .2, t38 + .3, tWord + .2];
    const POEM = 'Ереуіл атқа ер салмай…', POEM_SUB = KK ? 'Махамбет Өтемісұлы' : '«Не оседлав боевого коня…» — Махамбет';
    // aul dots: spread over the orda, pushed into the sands on «land» line
    const AUL = cloud(70, 21, r => { const s = [46.9 + r() * 4.2, 46.9 + r() * 3.4]; return { s, e: [NAR[0] + (r() - .5) * 2.2, NAR[1] + (r() - .5) * 1.1], t0: tLand + .6 + r() * 1.4, d: 2.2 }; });
    const PLOTS = cloud(16, 5, (r, i) => ({ ll: [i < 8 ? 50.6 + r() * .9 : 46.9 + r() * 1.3, i < 8 ? 47.4 + r() * 3 : 47.4 + r() * 2.6], t: tLand + .2 + i * .1 }));
    const REB = cloud(150, 33, r => ({ s: [NAR[0] + (r() - .5) * 2.6, NAR[1] + (r() - .5) * 1.2], e: [URDA[0] + .3 + (r() - .5) * 1.2, URDA[1] - .2 + (r() - .5) * .7], t0: t37 + r() * 1.2, d: 2.4 }));
    const ESD = cloud(90, 44, r => ({ s: [EMB[0] + (r() - .5) * 5, EMB[1] + (r() - .5) * 2], e: [57.6 + (r() - .5) * 3.4, 48.1 + (r() - .5) * 1.4], t0: tEset + r() * 1.2, d: 2 }));
    // sparks for the answer: from the centre to all over the map
    const SPK = cloud(140, 55, r => { const an = r() * 6.283, d = 2 + r() * 22; return { s: [53, 48.6], e: [53 + Math.cos(an) * d * 1.3, 48.6 + Math.sin(an) * d * .55], t0: tAlive + .3 + r() * 1.6, d: 2.2 }; });
    const MAHP = [[49.2, 47.9], [51.2, 48.7], [53.4, 49.2], [52.2, 47.8], [53.6, 47.6], [52.6, 48.0]];
    const mahPos = t => { if (t < tMf) return [49.6, 47.6]; const u = clamp((t - tMf) / (t46 + .6 - tMf)) * (MAHP.length - 1), i = Math.min(MAHP.length - 2, Math.floor(u)), f = easeIO(u - i); return [lerp(MAHP[i][0], MAHP[i + 1][0], f), lerp(MAHP[i][1], MAHP[i + 1][1], f)]; };
    function cannon(ll, a) { if (a <= .004) return; const p = P(ll[0], ll[1]); ctx.save(); ctx.globalAlpha = a; ctx.translate(p[0], p[1]);
      shadow(ctx, .2, 8, 2); rr(ctx, -26, -22, 52, 44, 12); ctx.fillStyle = '#fff'; ctx.fill(); noShadow(ctx);
      ctx.fillStyle = C.foe; ctx.save(); ctx.rotate(-.35); rr(ctx, -16, -6, 30, 11, 5); ctx.fill(); ctx.restore(); ctx.beginPath(); ctx.arc(-4, 8, 8, 0, 7); ctx.fill(); ctx.restore(); }
    return {
      punches, pops: [tJan + .2, tIsa + .2, tMah + .2, tEset + .3, tPeace + .4], booms: [tOtr + .6, t38 + .4],
      cam: t => camTrack(K, t, punches),
      draw(t) {
        const all = win2(t, 1.6, G.T_CTA + .2, .5, .4);
        territory([RUSN], C.foe, { a: all * win2(t, tHelp - .2, tAns + .3, .5, .6) * .9, fill: .18 });
        territory([BOK], C.our, { a: all * win2(t, tBok, tN + .8, .4, .6), fill: .26 + .1 * seg(t, tK, tK + 1), grow: { c: [49, 48.6], u: seg(t, tBok, tBok + 1.6) } });
        territory([ESZ], C.our, { a: win2(t, tEset + .2, tAns + .4, .4, .5), grow: { c: EMB, u: seg(t, tEset + .2, tEset + 1.8) }, fill: .32 });
        place([46.1, 49.8], KK ? 'Еділ' : 'Волга', win2(t, 2, tLand, .4, .3) + win2(t, tBok, tTax, .3, .3) * 0, { col: C.waterE, side: 'l', size: 34 });
        place([51.6, 49.9], KK ? 'Жайық' : 'Урал', win2(t, 2, tLand, .4, .3), { col: C.waterE, side: 'r', size: 34 });
        place([50.4, 45.4], KK ? 'Каспий' : 'Каспий', win2(t, 1.8, S(2) + .3, .4, .3), { col: C.waterE, side: 'r', size: 34 });
        place([49.1, 49.7], KK ? 'Бөкей Ордасы' : 'Букеевская Орда', win2(t, tBok + .6, tLand + .4, .3, .3), { col: C.our, side: 't', size: 40 });
        // the khan
        const ja = win2(t, tJan + .1, tAns, .35, .4);
        const jpos = t < t37 + 1 ? URDA : [lerp(URDA[0], 46.6, easeIO(seg(t, t37 + 1, t37 + 2.6))), lerp(URDA[1], 49.6, easeIO(seg(t, t37 + 1, t37 + 2.6)))];
        person(jpos, KK ? 'Жәңгір хан' : 'хан Жангир', KK ? 'Бөкей Ордасының ханы' : 'хан Букеевской Орды', C.foe, ja * (1 - seg(t, tN, tN + .6)), { side: 'l', size: 40 });
        place(URDA, KK ? 'Хан ордасы' : 'Ханская ставка', win2(t, t37 - .1, tHelp + .4, .3, .3), { col: C.foe, side: 'b', size: 36 });
        // land plots + auls pushed into the sands
        PLOTS.forEach(o => { const a = win2(t, o.t, tK + .3, .25, .4); if (a <= 0) return; const p = P(o.ll[0], o.ll[1]); ctx.save(); ctx.globalAlpha = a * all; shadow(ctx, .15, 6, 2); ctx.fillStyle = '#fff'; ctx.fillRect(p[0] - 17, p[1] - 17, 34, 34); noShadow(ctx); ctx.fillStyle = C.foe; ctx.fillRect(p[0] - 12, p[1] - 12, 24, 24); ctx.restore(); });
        dots(AUL, t, C.our, { a: win2(t, tLand - .2, tPoem + .2, .3, .4), r: 6 });
        place(NAR, KK ? 'Нарын құмы' : 'Пески Нарын', win2(t, tLand + 2.2, tK + .4, .3, .3), { col: C.nb, side: 'b', size: 32 });
        if (t > tTax - .1 && t < tK + .4) { (KK ? ['салық', 'салық', 'салық'] : ['налог', 'налог', 'налог']).forEach((w, i) => { const ll = [[48.0, 48.0], [49.3, 47.3], [50.0, 48.2]][i]; place(ll, w, win2(t, tTax + i * .35, tK + .3, .2, .3), { col: C.foe, side: 't', size: 32, edge: C.foe }); }); }
        // the poem waves: Makhambet's rings, auls light up
        const ia = win2(t, tIsa + .1, tIdie + .9, .35, .5) * (1 - .8 * seg(t, tIdie + .2, tIdie + 1));
        const ipos = t < t37 ? [48.4, 47.8] : t < tHelp + 1 ? [lerp(48.4, URDA[0] + .3, easeIO(seg(t, t37, t37 + 2.4))), lerp(47.8, URDA[1] - .3, easeIO(seg(t, t37, t37 + 2.4)))] : [lerp(URDA[0] + .3, AKB[0], easeIO(seg(t, tHelp + 1, t38 + .6))), lerp(URDA[1] - .3, AKB[1], easeIO(seg(t, tHelp + 1, t38 + .6)))];
        const mpos = t < tMf ? [ipos[0] + .9, ipos[1] - .45] : mahPos(t);
        if (t > tPoem && t < t37 + .5) { const pm = P(mpos[0], mpos[1]); for (let k = 0; k < 4; k++) { const u = ((t - tPoem) * .55 + k / 4) % 1; ring(pm[0], pm[1], 30 + u * 520, C.our, (1 - u) * .8 * win2(t, tPoem, t37 + .5, .3, .4)); } }
        const LIT = cloud(40, 9, r => [46.9 + r() * 4.4, 46.9 + r() * 3.4]);
        LIT.forEach((ll, i) => { const p = P(ll[0], ll[1]), d = Math.hypot(ll[0] - mpos[0], (ll[1] - mpos[1]) * 1.6); const on = ap(t, tPoem + .3 + d * .5, .3) * win2(t, tPoem, t37 + 1, .2, .5); if (on > 0) dot(p[0], p[1], 7, C.our, on); });
        dots(REB, t, C.our, { a: win2(t, t37, tOtr + 1.6, .3, .5), r: 6 });
        person(ipos, KK ? 'Исатай' : 'Исатай', KK ? 'батыр' : 'батыр', C.our, ia, { side: 'l', size: 42, pulse: t > tK && t < tIdie ? (t * .9) % 1 : -1 });
        const ma = win2(t, tMah + .1, t46 + 1.4, .35, .5);
        const blink = t > tMf && t < t46 + .5 ? .55 + .45 * Math.round((Math.sin(t * 7) + 1) / 2) : 1;
        person(mpos, KK ? 'Махамбет' : 'Махамбет', KK ? 'ақын' : 'поэт', C.our, ma * blink * (1 - .8 * seg(t, t46 + .5, t46 + 1.3)), { side: 'r', size: 42 });
        // punitive force from the north with cannons
        const ra = win2(t, tHelp + .2, tN + .3, .3, .5);
        [[[URL[0] - .4, URL[1] + 1.6], [49.6, 49.4]], [[ORB[0] - 1.5, ORB[1] + .4], [52.6, 50.2]], [[ORB[0], ORB[1] + .2], [AKB[0] + .1, AKB[1] + .2]]].forEach(([a, b], i) => arrow(curve(a, b, .1), C.foe, easeOut(seg(t, tHelp + .4 + i * .3, tOtr + .9 + i * .3)), { w: 13, a: ra }));
        place(URL, KK ? 'Орал' : 'Уральск', win2(t, tHelp + .2, tN, .3, .3), { col: C.foe, side: 'r', size: 32 });
        place(ORB, KK ? 'Орынбор' : 'Оренбург', win2(t, tHelp + .2, tN, .3, .3), { col: C.foe, side: 'r', size: 32 });
        [[50.3, 50.0], [52.0, 50.8], [54.0, 51.1]].forEach((ll, i) => cannon(ll, win2(t, tOtr + .4 + i * .25, t38 + 1.8, .25, .4)));
        place([50.9, 50.6], KK ? 'жазалаушы отряд' : 'карательный отряд', win2(t, tOtr + .2, t38 + .4, .3, .3), { col: C.foe, side: 't', size: 34, edge: C.foe });
        place(AKB, KK ? 'Ақбұлақ · 1838' : 'Акбулак · 1838', win2(t, t38 + .2, tMf + .6, .3, .3), { col: C.foe, side: 'r', size: 38 });
        if (t > tIdie && t < tIdie + 1.6) { const p = P(AKB[0], AKB[1]), u = seg(t, tIdie, tIdie + 1.6); ring(p[0], p[1], 40 + u * 140, C.foe, 1 - u); }
        // Eset
        dots(ESD, t, C.our, { a: win2(t, tEset, tAns + .4, .3, .4), r: 5.5 });
        person(EMB, KK ? 'Есет батыр' : 'Есет-батыр', '1847–1858', C.our, win2(t, tEset + .4, tAns + .5, .35, .4), { side: 'r', size: 42 });
        place([55, 47.0], KK ? 'Жем' : 'Эмба', win2(t, tWest + .8, tPeace + .6, .3, .3), { col: C.waterE, side: 'l', size: 32 });
        place(YRG, KK ? 'Ырғыз' : 'Иргиз', win2(t, tWest + 1.1, tPeace + .6, .3, .3), { col: C.ink, side: 'r', size: 32 });
        const pa = win2(t, tPeace, tAns + .3, .3, .4);
        arrow(curve([57.6, 53.4], [57.8, 50.6], .02), C.foe, easeOut(seg(t, tPeace, tPeace + 1.2)), { w: 14, a: pa });
        place([57.8, 50.1], KK ? 'келісім · 1858' : 'мир · 1858', win2(t, tPeace + 1.2, tAns + .3, .3, .3), { col: '#fff', side: 'r', size: 38, edge: C.our });
        // answer: poem sparks
        dots(SPK, t, C.our, { a: win2(t, tAlive + .2, tNext + .8, .3, .6), r: 6 });
        place(ALM, KK ? 'Алматы' : 'Алматы', ap(t, tNext + 2, .4), { col: C.our, side: 'r', size: 40 });
      },
      over(t) {
        const ty = Math.round(POEM.length * clamp((t - S(1) + .4) / 2.4));
        quote(POEM.slice(0, Math.max(1, ty)), POEM_SUB, W / 2, H * .22, win2(t, S(1) - .4, G.T_TITLE, .3, .3));
        quote(POEM, KK ? 'өлең әлі тірі' : 'стихи живы', W / 2, H * .22, win2(t, tAlive - .1, tNext, .3, .3));
        counter('1836', W / 2, H * .2, win2(t, t36, tIsa + 1.4, .25, .3), { size: 110 });
        counter('1837', W / 2, H * .2, win2(t, t37, t37 + 2.4, .25, .3), { size: 110 });
        counter('1846', W / 2, H * .2, win2(t, t46 + .3, tN, .25, .3), { size: 110 });
        big([[KK ? 'ҚЫЛЫШ' : 'САБЛЯ', 'r'], ['<', 'n'], [KK ? 'СӨЗ' : 'СЛОВО', 'g']], H * .33, win2(t, tWord + .3, tNext, .3, .3), { size: 84 });
      },
    };
  },
};
