// Тәуелсіздікке 500 жыл · 7 (финал): Қайрат Рысқұлбеков · «Жиырма жаста — ату жазасы» (1986–1988)
export default {
  nextFrom: ['Бес жүз жыл', 'Пятьсот лет'],
  noNext: true,
  closeAt: ['Толығырақ', 'Переходите'],
  cta: 7,
  L: KK => KK ? { title: 'Қайрат Рысқұлбеков', date: '1966–1988', cent: 'XX ғасыр', nextT: '' }
              : { title: 'Кайрат Рыскулбеков', date: '1966–1988', cent: 'XX век', nextT: '' },
  keys: KK => KK ? { g: ['қайрат', 'жастар', 'студент', 'жұмысшы', 'плакат', 'халық', 'тәуелсіздік', 'біз', 'жол', 'қазақстан'], r: ['мәскеу', 'сот', 'ату', 'әскер', 'милиция', 'күшпен', 'ұсталды', 'жапты', 'түрме', 'ресми', 'өлімін'] }
                 : { g: ['кайрат', 'молодёж', 'студент', 'рабоч', 'плакат', 'народ', 'независим', 'мы', 'путь', 'казахстан'], r: ['москв', 'суд', 'расстрел', 'войск', 'милици', 'разогнали', 'задержан', 'повесили', 'тюрьм', 'официальн', 'смерть'] },
  build(G) {
    const { ctx, W, H, KK, C, SH, S, E, P, unP, clamp, lerp, seg, ease, easeOut, easeIO, ap, win2, camTrack, region, curve, territory, arrow, dot, ring, place, person, cloud, dots, big, counter, quote, font, rr, shadow, noShadow, noise1 } = G;
    const T = (k, r) => [k, r];
    const SC = 8, ALM = [76.95, 43.25], SQ = [76.945, 43.238], MOS = [37.62, 55.75], SEM = [80.25, 50.41];
    const t0 = S(T('Себебі', 'Причина')), t86 = S(T('Мың тоғыз жүз сексен алтыншы', 'Тысяча девятьсот восемьдесят шестой')), tMos = S(T('Мәскеу', 'Москва')), tNever = S(T('Ол бұрын', 'Этот человек')), tAsk = S(T('Халықтан ешкім', 'Народ никто'));
    const tK = S(T('Күрес', 'Борьба')), t17 = S(T('Он жетінші', 'Семнадцатое')), tYouth = S(T('Жастар', 'Молодёжь')), tStud = S(T('Студенттер', 'Студенты')), tKai = S(T('Араларында', 'Среди них'));
    const tNoArm = S(T('Олардың қолында', 'У них не')), tPlac = S(T('Тек плакат', 'Только плакаты')), tArmy = S(T('Ал оларға', 'А против')), t18 = S(T('Он сегізінші', 'Восемнадцатое')), tClear = S(T('Алаң күшпен', 'Площадь разогнали'));
    const tThou = S(T('Мыңдаған', 'Тысячи')), tBlame = S(T('Қайратқа', 'На Кайрата')), tSent = S(T('Сот — ату', 'Суд — расстрел')), tCh = S(T('Кейін жазаны', 'Потом приговор')), tSem = S(T('Оны Семей', 'Его отправили'));
    const tN = S(T('Нәтиже', 'Итог')), t88 = S(T('Мың тоғыз жүз сексен сегіз', 'Тысяча девятьсот восемьдесят восьмой')), tDie = S(T('Қайрат камерада', 'Кайрат погиб')), t22 = S(T('Жиырма екі', 'В двадцать два'));
    const tOff = S(T('Ресми', 'Официально')), tBel = S(T('Бірақ оған', 'Но многие')), tInd = S(T('Бірақ бес', 'Но через пять')), tAns = S(T('Енді басындағы', 'Теперь ответ')), tSaid = S(T('Ол халықтан сұрау', 'Он сказал'));
    const tSee = S(T('Ол тәуелсіздікті', 'Он не увидел')), tWe = S(T('Ал біз', 'А мы')), t500 = S(T('Бес жүз', 'Пятьсот')), tOne = S(T('Бір жол', 'Один путь')), tFree = S(T('Тәуелсіздік', 'Независимость')), tCta = G.T_CTA;
    const K0 = [
      [0, { lon: 74, lat: 46, z: 14 }], [2.4, { lon: 76.4, lat: 44, z: 40 }], [E(1), { lon: 76.95, lat: 43.3, z: 150 }], [S(2) + .3, { lon: 76.95, lat: 43.28, z: 190 }],
      [G.T_TITLE + .2, { lon: 76.95, lat: 43.3, z: 170 }], [G.T_TITLE_END, { lon: 70, lat: 48, z: 15 }],
      [tMos + 1.6, { lon: 60, lat: 49.5, z: 14 }], [tNever + .2, { lon: 76.95, lat: 43.3, z: 120 }], [tAsk + .4, { lon: 76.95, lat: 43.3, z: 140 }],
      [tK + .3, { lon: 76.945, lat: 43.24, z: 260, rot: -3 }], [tKai + .4, { lon: 76.945, lat: 43.235, z: 330 }], [tArmy + .3, { lon: 76.945, lat: 43.24, z: 270 }],
      [tClear + .3, { lon: 76.945, lat: 43.24, z: 300, rot: 2 }], [tBlame + .3, { lon: 76.945, lat: 43.24, z: 330 }], [tCh + .3, { lon: 77.6, lat: 46.6, z: 46 }],
      [tSem + 1.2, { lon: 79.6, lat: 48.4, z: 52 }], [tN + .3, { lon: 80.25, lat: 50.45, z: 120 }], [t22 + .5, { lon: 80.25, lat: 50.45, z: 150 }], [tBel + .6, { lon: 80.25, lat: 50.45, z: 130 }],
      [tInd + .4, { lon: 67, lat: 47.6, z: 22 }], [tAns, { lon: 66.5, lat: 47.6, z: 21 }], [tSaid + .3, { lon: 65.5, lat: 47.4, z: 25 }], [tWe + .4, { lon: 65, lat: 47.4, z: 24 }],
      [t500, { lon: 66, lat: 47.6, z: 22 }], [tCta, { lon: 67, lat: 48, z: 16 }], [G.END, { lon: 67, lat: 48, z: 14 }],
    ];
    const K = K0.map(([t, c]) => [t, { ...c, z: c.z * (c.z > 25 ? 1.2 : 1) }]);
    const punches = [S(2) + .1, tAsk + .2, tKai + .4, tSent + .1, tInd + .6];
    // crowd on the square: green dots stream in from all sides
    const CROWD = cloud(170, 17, r => { const an = r() * 6.283, d = (.18 + r() * .25) * SC; return { s: [SQ[0] + Math.cos(an) * d * 1.5, SQ[1] + Math.sin(an) * d], e: [SQ[0] + (r() - .5) * .1 * SC, SQ[1] + (r() - .5) * .055 * SC], t0: tYouth + r() * 2.2, d: 2.2 }; });
    const SCAT = CROWD.map((d, i) => { const an = (i * 2.399) % 6.283; return { s: d.e, e: [d.e[0] + Math.cos(an) * .22 * SC, d.e[1] + Math.sin(an) * .13 * SC], t0: tClear + (i % 13) * .07, d: 1.4, fade: tClear + 1.2 + (i % 17) * .08 }; });
    const LINES = [];
    for (let s = 0; s < 4; s++) for (let j = 0; j < 12; j++) { const side = [[0, 1], [0, -1], [1, 0], [-1, 0]][s], off = (j - 5.5) / 5.5;
      const far = [SQ[0] + (side[0] * .2 + side[1] * off * .1) * SC, SQ[1] + (side[1] * .12 + side[0] * off * .06) * SC], near = [SQ[0] + (side[0] * .085 + side[1] * off * .07) * SC, SQ[1] + (side[1] * .045 + side[0] * off * .04) * SC];
      LINES.push({ s: far, e: near, t0: tArmy + .2 + j * .02, d: 3.6 }); }
    const LINES2 = LINES.map(d => ({ s: d.e, e: [lerp(d.e[0], SQ[0], .55), lerp(d.e[1], SQ[1], .55)], t0: tClear, d: 1.6 }));
    const PLAC = cloud(9, 23, r => [SQ[0] + (r() - .5) * .08 * SC, SQ[1] + (r() - .5) * .045 * SC]);
    const SNOW = cloud(150, 61, r => ({ x: r(), y: r(), s: 2 + r() * 5, v: .25 + r() * .6, ph: r() * 6.28 }));
    const KAI = KK ? 'Қайрат' : 'Кайрат';
    // the series path: one pill per episode, joined into 1991
    const PATH = [[[72.5, 44.6], KK ? '1465 · Керей мен Жәнібек' : '1465 · Керей и Жанибек'], [[68.25, 43.3], KK ? 'Тәуке хан' : 'Тауке-хан'], [[69.5, 42.0], KK ? '1726 · Ордабасы' : '1726 · Ордабасы'],
      [[66.4, 52.2], KK ? 'Абылай хан' : 'Абылай-хан'], [[71.4, 51.2], KK ? 'Кенесары' : 'Кенесары'], [[51.4, 48.6], KK ? 'Махамбет' : 'Махамбет'], [ALM, KK ? '1986 · Қайрат' : '1986 · Кайрат']];
    const winter = t => .55 * (1 - seg(t, G.T_TITLE_END - .4, G.T_TITLE_END + .6)) + win2(t, tN - .3, tInd + 1.6, 1.2, 1.4);
    const knif = (ll, a) => { if (a <= .004) return; const p = P(ll[0], ll[1]); ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(p[0], p[1], 46, 0, 7); ctx.strokeStyle = C.foe; ctx.lineWidth = 7; ctx.setLineDash([14, 9]); ctx.lineDashOffset = -Date.now() * 0; ctx.stroke(); ctx.restore(); };
    return {
      punches, pops: [S(0) + .4, tKai + .4, tSent + .1, tInd + .6, tFree + .1], booms: [tClear + .2],
      cam: t => camTrack(K, t, punches),
      draw(t) {
        // winter: soft white veil on the map (not darkening)
        const wv = winter(t); if (wv > 0) { ctx.save(); ctx.globalAlpha = .34 * Math.min(1, wv); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
        const all = win2(t, 1.6, G.END, .5, .4);
        // Kazakhstan outline, green fill at independence
        territory(SH.kaz, C.nb, { a: all * .55 * (1 - seg(t, tInd, tInd + 1)), fill: .05, land: false });
        territory(SH.kaz, C.our, { a: ap(t, tInd + .3, .4), fill: .38, land: false, grow: { c: ALM, u: seg(t, tInd + .3, tInd + 3) } });
        // hook: Kairat, 20, sentence
        place(ALM, KK ? 'Алматы' : 'Алматы', win2(t, 2.2, t0 + .4, .3, .3) + win2(t, tMos + 1.2, tK + .3, .3, .3), { col: C.our, side: 'b', size: 38 });
        // Moscow -> Almaty, Kolbin
        const ma = win2(t, tMos - .1, tAsk + .8, .3, .4);
        place(MOS, KK ? 'Мәскеу' : 'Москва', ma, { col: C.foe, side: 'r', size: 38 });
        arrow(curve(MOS, ALM, -.16), C.foe, easeIO(seg(t, tMos + .1, tMos + 2.2)), { w: 12, a: ma });
        place([76.95, 43.55], KK ? 'Колбин' : 'Колбин', win2(t, tMos + 2, tK + .3, .3, .3), { col: C.foe, side: 't', size: 40, edge: C.foe });
        // the square
        place([SQ[0], SQ[1] + .085 * SC], KK ? 'Брежнев алаңы' : 'площадь Брежнева', win2(t, tK + .2, tBlame + .4, .3, .3), { col: C.ink, side: 't', size: 38 });
        dots(CROWD, t, C.our, { a: win2(t, tYouth - .1, tClear + .1, .3, .05), r: 7 });
        dots(SCAT, t, C.our, { a: win2(t, tClear, tBlame + .6, .05, .4), r: 7 });
        dots(LINES, t, C.foe, { a: win2(t, tArmy + .1, tClear + .1, .3, .05), r: 7.5 });
        dots(LINES2, t, C.foe, { a: win2(t, tClear, tBlame + .8, .05, .4), r: 7.5 });
        PLAC.forEach((ll, i) => { const a = win2(t, tPlac + i * .08, tClear + .2, .25, .3); if (a <= 0) return; const p = P(ll[0], ll[1]); ctx.save(); ctx.globalAlpha = a; ctx.translate(p[0], p[1] - 34 - 4 * Math.sin(t * 5 + i)); ctx.rotate(Math.sin(t * 3 + i) * .08);
          ctx.strokeStyle = C.grey2; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 30); ctx.stroke(); shadow(ctx, .2, 6, 2); ctx.fillStyle = '#fff'; ctx.fillRect(-24, -18, 48, 30); noShadow(ctx); ctx.restore(); });
        // Kairat marker: hook -> crowd -> Semey
        const sq2 = [SQ[0] + .012 * SC, SQ[1] - .006 * SC];
        let kpos = ALM; if (t > tK) kpos = sq2; if (t > tCh) { const u = easeIO(seg(t, tSem, tSem + 2.4)); kpos = [lerp(sq2[0], SEM[0], u), lerp(sq2[1], SEM[1], u)]; }
        const kcap = t < G.T_TITLE_END ? (KK ? '20 жас' : '20 лет') : t < tN ? (KK ? 'студент' : 'студент') : (KK ? '22 жас' : '22 года');
        const ka = (win2(t, S(0) + .2, G.T_TITLE_END, .35, .3) + win2(t, tKai + .2, tInd + .4, .35, .6)) * (1 - .75 * seg(t, tDie + .4, tDie + 2.2));
        person(kpos, KAI, kcap, C.our, ka, { side: 'r', size: 44, pulse: t > tKai && t < tDie ? (t * .9) % 1 : -1 });
        place([77.4, 42.9], KK ? 'АТУ ЖАЗАСЫ' : 'РАССТРЕЛ', win2(t, S(1) + .3, G.T_TITLE_END, .3, .3), { col: C.foe, side: 'r', size: 40, edge: C.foe });
        knif(kpos, win2(t, tBlame + .2, tCh + .6, .3, .4));
        place([sq2[0], sq2[1] - .07 * SC], KK ? '1987 · ату жазасы' : '1987 · расстрел', win2(t, tSent, tCh + .5, .3, .3), { col: C.foe, side: 'b', size: 38, edge: C.foe });
        // Almaty -> Semey (prison)
        const sa = win2(t, tSem - .2, tInd + .4, .3, .5);
        arrow(curve(ALM, SEM, .08), C.nb, easeIO(seg(t, tSem, tSem + 2.4)), { w: 8, dash: [16, 12], head: false, a: sa });
        place(SEM, KK ? 'Семей' : 'Семей', sa, { col: C.nb, side: 'l', size: 38 });
        place([SEM[0] - .1, SEM[1] - .35], KK ? 'түрме' : 'тюрьма', win2(t, tSem + 1.6, tInd + .3, .3, .3), { col: C.nb, side: 'b', size: 34, edge: C.nb });
        place([SEM[0] + .1, SEM[1] + .3], KK ? 'ресми нұсқа' : 'официальная версия', win2(t, tOff + .2, tInd + .3, .3, .3), { col: C.ink, side: 't', size: 34 });
        if (t > tBel - .2 && t < tInd + .4) { const p = P(SEM[0] + .62, SEM[1] + .3), a = win2(t, tBel, tInd + .3, .3, .3); ctx.save(); ctx.globalAlpha = a * (.7 + .3 * Math.round((Math.sin(t * 8) + 1) / 2)); shadow(ctx, .25, 14, 4); ctx.beginPath(); ctx.arc(p[0], p[1] - 30, 38, 0, 7); ctx.fillStyle = C.foe; ctx.fill(); noShadow(ctx); font(ctx, 54, 900, 'IT'); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText('?', p[0], p[1] - 11); ctx.restore(); }
        // the series path → 1991
        const pa = win2(t, tSaid - .3, tCta + .3, .4, .5);
        if (pa > 0) {
          const pts = PATH.map(p => p[0]); const lineU = easeIO(seg(t, tSaid, tWe + .8));
          const poly = []; pts.forEach((q, i) => { if (i) poly.push(...curve(pts[i - 1], q, .12).slice(1)); else poly.push(q); });
          const ast = [71.45, 51.15]; poly.push(...curve(pts[pts.length - 1], ast, -.15).slice(1));
          arrow(poly, C.our, lineU, { w: 7, dash: [14, 10], head: false, a: pa });
          PATH.forEach(([ll, nm], i) => place(ll, nm, pa * ap(t, tSaid - .2 + i * .42, .3), { col: C.our, side: [ 'b', 'l', 'b', 'l', 't', 't', 'r' ][i], size: 32 }));
          place(ast, '16.12.1991', pa * ap(t, tWe + .6, .35), { col: C.acc, side: 'r', size: 46, edge: C.our });
        }
        place([ALM[0], ALM[1] - .9], KK ? '1996 · Халық Қаһарманы' : '1996 · Народный Герой', win2(t, tOne, tCta + .2, .3, .3), { col: C.acc, side: 'b', size: 32 });
      },
      over(t) {
        big([[KK ? 'ХАЛЫҚТАН' : 'НАРОД', 'n'], [KK ? 'СҰРАМАДЫ' : 'НЕ СПРОСИЛИ', 'r']], H * .2, win2(t, tAsk + .1, tK, .3, .3), { size: 76 });
        counter('1986', W / 2, H * .2, win2(t, t86, tMos + 1.2, .25, .3), { size: 110 });
        big([['17', 'y'], [KK ? 'ЖЕЛТОҚСАН' : 'ДЕКАБРЯ', 'n']], H * .2, win2(t, t17, tStud, .3, .3), { size: 80 });
        big([['18', 'y'], [KK ? 'ЖЕЛТОҚСАН' : 'ДЕКАБРЯ', 'n']], H * .2, win2(t, t18, tThou, .3, .3), { size: 80 });
        big([[KK ? 'МЫҢДАҒАН' : 'ТЫСЯЧИ', 'r'], [KK ? 'ҰСТАЛДЫ' : 'ЗАДЕРЖАНЫ', 'n']], H * .2, win2(t, tThou, tBlame + .3, .3, .3), { size: 76 });
        counter('21.05.1988', W / 2, H * .2, win2(t, t88 + .2, tDie + 1.6, .25, .3), { size: 92 });
        big([['22', 'g'], [KK ? 'ЖАС' : 'ГОДА', 'n']], H * .2, win2(t, t22, tOff, .3, .3), { size: 90 });
        big([['16.12.1991', 'y']], H * .2, win2(t, tInd + 1.4, tAns, .3, .3), { size: 96, sub: KK ? 'Қазақстан — тәуелсіз' : 'Казахстан независим' });
        big([[KK ? 'ТӘУЕЛСІЗДІККЕ' : 'ТӘУЕЛСІЗДІККЕ', 'n'], ['500', 'y'], [KK ? 'ЖЫЛ' : 'ЖЫЛ', 'g']], H * .2, win2(t, t500, tCta - .2, .35, .3), { size: 62 });
      },
      top(t) {
        // falling snow
        const wv = winter(t); if (wv <= .02) return;
        ctx.save(); for (const f of SNOW) { const y = ((f.y + t * f.v * .12) % 1) * (H + 40) - 20, x = (f.x + .02 * Math.sin(t * .8 + f.ph)) * W;
          ctx.globalAlpha = Math.min(1, wv) * .85; ctx.beginPath(); ctx.arc(x, y, f.s, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.globalAlpha *= .35; ctx.strokeStyle = '#9fb3c8'; ctx.lineWidth = 1; ctx.stroke(); }
        ctx.restore();
      },
    };
  },
};
