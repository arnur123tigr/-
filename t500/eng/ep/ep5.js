// Тәуелсіздікке 500 жыл · 5: Кенесары · «Басы әлі табылған жоқ» (1837–1847)
export default {
  nextFrom: ['Бірақ Кенесарыдан', 'Но ещё до'],
  cta: 5,
  L: KK => KK ? { title: 'Кенесары хан', date: '1837–1847', cent: 'XIX ғасыр', nextT: 'Исатай мен Махамбет' }
              : { title: 'Кенесары-хан', date: '1837–1847', cent: 'XIX век', nextT: 'Исатай и Махамбет' },
  keys: KK => KK ? { g: ['кенесары', 'абылай', 'хан', 'қазақ', 'үш жүз', 'мемлекет', 'әскер', 'салық', 'елші', 'көтеріліс', 'рух', 'астана', 'тобыл', 'сырдария', 'жетісу'], r: ['ресей', 'қоқан', 'бекініс', 'жойды', 'кесіп', 'бөлді', 'омбы', 'петербург'] }
                 : { g: ['кенесары', 'абылай', 'хан', 'казах', 'жуз', 'государств', 'арми', 'налог', 'посл', 'восстан', 'дух', 'астан', 'тобол', 'сырдарь', 'жетысу'], r: ['росси', 'коканд', 'крепост', 'упразднил', 'отрубили', 'раздели', 'омск', 'петербург'] },
  build(G) {
    const { ctx, W, H, KK, C, S, E, WT, P, clamp, lerp, seg, ease, easeOut, easeIO, ap, win2, camTrack, region, curve, territory, arrow, dot, ring, place, person, cloud, dots, big, counter, font, rr, shadow, noShadow } = G;
    const T = (k, r) => [k, r];
    const SPB = [30.3, 59.94], OMB = [73.37, 54.98], AKM = [71.43, 51.17], KOK = [69.39, 53.28], KAR = [75.47, 49.41], KEN = [69.8, 49.6], KEK = [74.9, 42.75], AST = [71.45, 51.15], TOB = [64.6, 52.8], SYR = [65.5, 44.9];
    const STEP = region([[50.5, 47.4], [54.5, 51.2], [61, 53.6], [69, 54.6], [76, 53.2], [81.6, 50.6], [80.4, 46.4], [78.6, 44], [74, 43.6], [70, 42.6], [64.6, 43.2], [58, 44.6], [52.6, 45.6]], .25, 5);
    const KENZ = region([[61.5, 53.2], [69, 54.2], [75.5, 52.6], [77.5, 49], [74, 46], [69, 44.4], [65.6, 44.2], [62.6, 46.6], [61, 50]], .25, 6);
    const ZHET = region([[73.6, 44.6], [78, 45.6], [80, 44], [78.6, 42.6], [75, 42.4], [73.2, 43]], .15, 7);
    const RUSN = region([[10, 54.2], [50, 52.4], [55, 51.6], [61, 54.2], [69, 55.2], [76, 53.8], [82, 51.4], [90, 51.5], [150, 52], [150, 78], [10, 78]], .3, 2);
    const KOQ = region([[64.5, 42.6], [69.4, 43.2], [74, 43.4], [76.4, 41.6], [73, 39.6], [69, 39.8], [65, 40.6]], .2, 3);
    const OKR = [[[58, 53], [62, 46]], [[63, 54], [67, 44]], [[68, 54.6], [70.5, 44.6]], [[73, 54], [74.5, 45]], [[55, 49], [79, 49]], [[60, 51.5], [78, 51.8]], [[57, 46.5], [76, 46.6]]];
    const FORT0 = [[51.37, 51.23], [55.1, 51.77], [58.6, 51.2], [61.6, 54.0], [65.5, 54.9], [69.15, 54.87], [73.37, 54.98], [76.6, 52.4], [80.25, 50.41], [82.6, 49.95]];
    const FORT1 = [[AKM, KK ? 'Ақмола' : 'Акмола'], [KOK, KK ? 'Көкшетау' : 'Кокшетау'], [KAR, KK ? 'Қарқаралы' : 'Каркаралы'], [[66.4, 52.2], ''], [[63.6, 50.3], ''], [[77.5, 47.4], '']];
    const t0 = S(T('Себебі', 'Причина')), t22 = S(T('Мың сегіз жүз жиырма екі', 'Тысяча восемьсот двадцать второй')), tKishi = S(T('Кейін Кіші', 'Потом и')), tOkr = S(T('Даланы', 'Степь')), tLand = S(T('Жерді', 'Земли'));
    const tKen = S(T('Абылай ханның', 'Внук')), tK = S(T('Күрес', 'Борьба')), t37 = S(T('Мың сегіз жүз отыз жеті', 'Тысяча восемьсот тридцать седьмой')), tAkm = S(T('Мың сегіз жүз отыз сегіз', 'В тысяча восемьсот тридцать восьмом'));
    const t41 = S(T('Мың сегіз жүз қырық бір', 'В тысяча восемьсот сорок первом')), tLast = S(T('Соңғы', 'Последний')), tState = S(T('Ол реально', 'Он реально')), tArmy = S(T('Әскер', 'Армия'));
    const tTen = S(T('Он жыл', 'Десять лет')), tTwo = S(T('Екі жақтан', 'С двух')), tRet = S(T('Ақыры', 'В итоге')), tN = S(T('Нәтиже', 'Итог')), tDie = S(T('Кекілік', 'В горах')), tHead = S(T('Оның басын кесіп', 'Ему отрубили'));
    const tAns = S(T('Енді басындағы', 'Теперь ответ')), tSearch = S(T('Қазақстан бүгін', 'Казахстан до')), tSpirit = S(T('Ал оның рухы', 'А его дух')), tNext = G.T_NEXT;
    const K0 = [
      [0, { lon: 66, lat: 50, z: 10 }], [2.6, { lon: 60, lat: 52, z: 12 }], [E(1), { lon: 52, lat: 53, z: 12.5 }], [S(2) + .4, { lon: 69, lat: 49, z: 30 }],
      [G.T_TITLE + .2, { lon: 69.6, lat: 49.4, z: 40 }], [G.T_TITLE_END, { lon: 67, lat: 49, z: 30 }],
      [tOkr + .4, { lon: 66, lat: 49.5, z: 32, rot: 2 }], [tLand + .4, { lon: 71.5, lat: 51.2, z: 50 }], [tKen + .4, { lon: 69.8, lat: 49.8, z: 56 }],
      [tK + .3, { lon: 69.8, lat: 49.8, z: 64 }], [tAkm + .4, { lon: 71.4, lat: 51.2, z: 110, rot: -2 }], [t41 + .4, { lon: 70, lat: 49.8, z: 50 }],
      [tState + .4, { lon: 69.8, lat: 49.6, z: 70 }], [tTen + .3, { lon: 67, lat: 49, z: 30 }], [tRet + .5, { lon: 74.6, lat: 43.6, z: 56 }],
      [tDie + .6, { lon: 74.9, lat: 42.9, z: 120 }], [tHead + .4, { lon: 60, lat: 51, z: 12 }], [tSearch + .6, { lon: 45, lat: 56, z: 13 }],
      [tSpirit + .4, { lon: 71.45, lat: 51.2, z: 120 }], [tNext + .2, { lon: 70, lat: 50, z: 50 }], [tNext + 2.2, { lon: 52, lat: 48.5, z: 40 }], [G.END, { lon: 51.6, lat: 48.5, z: 44 }],
    ];
    const K = K0.map(([t, c]) => [t, { ...c, z: c.z * (c.z > 25 ? 1.2 : 1) }]);
    const punches = [S(1) + .2, tLast + .1, tAkm + .4, tDie + .3];
    const hookP = curve([68, 43.4], SPB, -.14), endP = [...curve(KEK, OMB, .1), ...curve(OMB, SPB, -.1).slice(1)];
    const ARMY = cloud(160, 9, r => ({ s: [KEN[0] + (r() - .5) * 12, KEN[1] + (r() - .5) * 7], e: [KEN[0] + (r() - .5) * 2.4, KEN[1] - .3 + (r() - .5) * 1.4], t0: tK + r() * 1.6, d: 2.4 }));
    const RETR = cloud(140, 12, r => ({ s: [KEN[0] + (r() - .5) * 2.4, KEN[1] + (r() - .5) * 1.4], e: [KEK[0] + (r() - .5) * 2, KEK[1] + .5 + (r() - .5) * .8], t0: tRet + r() * 1.2, d: 2.8 }));
    function qmark(ll, a, blink = 0) { if (a <= .004) return; const p = P(ll[0], ll[1]); ctx.save(); ctx.globalAlpha = a * (1 - blink * (.5 + .5 * Math.sin(Date.now() * 0))); ctx.translate(p[0], p[1] - 96);
      shadow(ctx, .25, 18, 6); ctx.beginPath(); ctx.arc(0, 0, 50, 0, 7); ctx.fillStyle = C.foe; ctx.fill(); noShadow(ctx); font(ctx, 70, 900, 'IT'); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText('?', 0, 25); ctx.restore(); }
    return {
      punches, pops: [tKen + .2, tLast + .1, tArmy + .1, tDie + .2, tSpirit + .3], booms: [tAkm + .5, tTwo + .3],
      cam: t => camTrack(K, t, punches),
      draw(t) {
        const all = win2(t, 1.8, G.T_CTA + .2, .5, .4);
        territory([RUSN], C.foe, { a: all * .9, fill: .2 });
        territory([STEP], C.our, { a: all, fill: .3 * (1 - .4 * seg(t, tOkr, tOkr + 1) * (1 - seg(t, tK, tK + 1))) });
        territory([KENZ], C.our, { a: win2(t, tTen + .1, tRet + 1.5, .4, .6), grow: { c: KEN, u: seg(t, tTen + .1, tTen + 1.8) }, fill: .36 });
        territory([KOQ], C.nb, { a: win2(t, tTwo, tN + .5, .4, .5), fill: .38 });
        territory([ZHET], C.our, { a: win2(t, tRet + .4, tHead + .3, .4, .4), fill: .4 });
        // okrugs: red cutting lines
        const oa = win2(t, tOkr - .1, tK + .4, .3, .5);
        OKR.forEach((l, i) => arrow(curve(l[0], l[1], .02, 12), C.foe, easeOut(seg(t, tOkr + i * .15, tOkr + .9 + i * .15)), { w: 5, dash: [12, 10], head: false, a: oa }));
        // forts
        const fort = (ll, a, burn = 0) => { if (a <= .004) return; const p = P(ll[0], ll[1]); ctx.save(); ctx.globalAlpha = a; shadow(ctx, .2, 8, 2); ctx.fillStyle = '#fff'; ctx.fillRect(p[0] - 13, p[1] - 13, 26, 26); noShadow(ctx);
          ctx.fillStyle = burn > 0 ? `rgb(255,${Math.round(140 + 60 * Math.sin(t * 20))},40)` : C.foe; ctx.fillRect(p[0] - 9, p[1] - 9, 18, 18);
          if (burn > 0) { ctx.globalAlpha = a * burn; for (let j = 0; j < 5; j++) { ctx.fillStyle = j % 2 ? C.acc : '#ff7a2f'; ctx.beginPath(); ctx.moveTo(p[0] - 16 + j * 8, p[1] - 10); ctx.quadraticCurveTo(p[0] - 12 + j * 8, p[1] - 40 - 20 * Math.abs(Math.sin(t * 9 + j)), p[0] - 8 + j * 8, p[1] - 10); ctx.fill(); } }
          ctx.restore(); };
        FORT0.forEach((f, i) => fort(f, all * ap(t, 2 + i * .08, .3)));
        FORT1.forEach(([f, nm], i) => { const burnA = i === 0 ? seg(t, tAkm + .6, tAkm + 1.2) * (1 - seg(t, tAkm + 3, tAkm + 4)) : 0, gone = i === 0 ? seg(t, tAkm + 3, tAkm + 4) : 0;
          fort(f, all * ap(t, tLand + i * .25, .3) * (1 - gone), burnA); if (nm) place(f, nm, win2(t, tLand + i * .25, tK + .2, .3, .3) + (i === 0 ? win2(t, tAkm, t41, .3, .3) : 0), { side: i === 2 ? 'r' : 'l', col: C.foe, size: 32 }); });
        place([71.5, 53.6], KK ? 'Орта жүз · 1822' : 'Средний жуз · 1822', win2(t, t22 + .2, tOkr + .3, .3, .3), { col: C.foe, side: 't', size: 34 });
        place([57.6, 49.4], KK ? 'Кіші жүз · 1824' : 'Младший жуз · 1824', win2(t, tKishi, tOkr + .3, .3, .3), { col: C.foe, side: 't', size: 34 });
        // Kenesary
        const ka = win2(t, tKen + .2, tDie + .9, .35, .5) * (1 - .7 * seg(t, tDie + .3, tDie + .9));
        const kpos = t < tRet ? KEN : [lerp(KEN[0], KEK[0], easeIO(seg(t, tRet, tRet + 2.6))), lerp(KEN[1], KEK[1] + .5, easeIO(seg(t, tRet, tRet + 2.6)))];
        dots(ARMY, t, C.our, { a: win2(t, tK, tRet + .3, .3, .3), r: 5.5 });
        dots(RETR, t, C.our, { a: win2(t, tRet, tDie + .6, .2, .5), r: 5.5 });
        person(kpos, 'Кенесары', t > t41 ? (KK ? 'соңғы қазақ ханы' : 'последний казахский хан') : (KK ? 'Абылайдың немересі' : 'внук Абылая'), C.our, ka, { side: 'r', size: 42, pulse: t > tK && t < tDie ? (t * .9) % 1 : -1 });
        const pc = P(kpos[0], kpos[1]);
        (KK ? ['әскер', 'салық', 'елші'] : ['армия', 'налоги', 'послы']).forEach((w, i) => {
          const an = -2.3 + i * 1.05, ll = G.unP(pc[0] + Math.cos(an) * 230, pc[1] + Math.sin(an) * 200);
          place(ll, w, win2(t, tArmy + i * .5, tTen + .3, .3, .3), { col: C.our, side: 't', size: 36, edge: C.our }); });
        place(TOB, KK ? 'Тобыл' : 'Тобол', win2(t, tTen + .5, tRet + .5, .3, .3), { col: C.our, side: 'r', size: 34 });
        place(SYR, KK ? 'Сырдария' : 'Сырдарья', win2(t, tTen + .8, tRet + .5, .3, .3), { col: C.our, side: 'l', size: 34 });
        [[[66, 57], [66, 51]], [[74, 57], [72.5, 51.6]], [[59, 56], [61, 50.5]]].forEach(([a, b], i) => arrow(curve(a, b, .05), C.foe, easeOut(seg(t, tTwo + i * .2, tTwo + 1.2 + i * .2)), { w: 12, a: win2(t, tTwo, tRet + .4, .2, .4) }));
        [[[70, 40.5], [69.5, 44.6]], [[66.5, 41], [65.6, 44.6]]].forEach(([a, b], i) => arrow(curve(a, b, .05), C.nb, easeOut(seg(t, tTwo + .5 + i * .2, tTwo + 1.6 + i * .2)), { w: 12, a: win2(t, tTwo, tRet + .4, .2, .4) }));
        place([76.8, 43.2], KK ? 'Іле Алатауы' : 'Заилийский Алатау', win2(t, tRet + .8, tN + .3, .3, .3), { col: C.nb, side: 'r', size: 32 });
        place(KEK, KK ? 'Кекілік-Сеңгір' : 'Кекилик-Сенгир', win2(t, tDie, tHead + .5, .3, .3), { col: C.foe, side: 'b', size: 36 });
        // the head: south -> Petersburg (hook), Kekilik -> Omsk -> Petersburg (result)
        const ha = win2(t, 2.4, S(2) + .5, .2, .4);
        arrow(hookP, C.foe, easeIO(seg(t, 2.5, E(0) + .3)), { w: 9, dash: [16, 12], a: ha });
        const ea = win2(t, tHead, tSpirit + .2, .2, .4);
        arrow(endP, C.foe, easeIO(seg(t, tHead + .1, tHead + 3)), { w: 9, dash: [16, 12], a: ea });
        place(OMB, KK ? 'Омбы' : 'Омск', win2(t, tHead + .8, tSpirit + .2, .3, .3), { col: C.foe, side: 'r', size: 36 });
        place(SPB, KK ? 'Санкт-Петербург' : 'Санкт-Петербург', ha + win2(t, tHead + 1.6, tSpirit + .2, .3, .3), { col: C.foe, side: 'r', size: 40 });
        qmark(SPB, win2(t, E(0) - .3, S(2) + .5, .3, .4) + win2(t, tHead + 2.6, tSpirit + .2, .3, .3) * (.6 + .4 * Math.round((Math.sin(t * 8) + 1) / 2)));
        // Astana monument
        place(AST, KK ? 'Астана' : 'Астана', win2(t, tSpirit, G.T_NEXT + .8, .3, .3), { col: C.our, side: 'b', size: 38 });
        person(AST, KK ? 'Кенесары ескерткіші' : 'Памятник Кенесары', null, C.our, win2(t, tSpirit + .5, G.T_NEXT + .8, .3, .3), { side: 't', size: 38 });
        place([51.4, 49.5], KK ? 'Жайық' : 'Урал', ap(t, tNext + 1.8, .4), { col: C.waterE, side: 'r', size: 36 });
      },
      over(t) {
        big([[KK ? 'БАСЫ' : 'ГОЛОВА', 'n'], ['?', 'r']], H * .2, win2(t, S(1) - .1, G.T_TITLE, .3, .3), { size: 90, sub: KK ? 'әлі күнге табылған жоқ' : 'до сих пор не найдена' });
        counter('1837', W / 2, H * .2, win2(t, t37, tAkm, .25, .3), { size: 110 });
        big([[KK ? 'СОҢҒЫ ХАН' : 'ПОСЛЕДНИЙ ХАН', 'n'], ['1841', 'y']], H * .2, win2(t, t41 + .2, tState + .2, .35, .3), { size: KK ? 84 : 72 });
        counter('1847', W / 2, H * .2, win2(t, S(T('Мың сегіз жүз қырық жеті', 'Тысяча восемьсот сорок седьмой')), tHead, .25, .3), { size: 110 });
      },
    };
  },
};
