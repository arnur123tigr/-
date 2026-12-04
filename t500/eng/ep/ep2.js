// Тәуелсіздікке 500 жыл · 2: Тәуке хан · «Ер адамның өмірі — мың қой» (Жеті жарғы)
export default {
  nextFrom: ['Бірақ Тәуке', 'Но после смерти'],
  cta: 2,
  L: KK => KK ? { title: 'Тәуке хан · Жеті жарғы', date: '1680–1715', cent: 'XVII–XVIII ғасыр', nextT: 'Ордабасы · 1726' }
              : { title: 'Тауке-хан · Жеты жаргы', date: '1680–1715', cent: 'XVII–XVIII век', nextT: 'Ордабасы · 1726' },
  keys: KK => KK ? { g: ['тәуке', 'қазақ', 'заң', 'жеті', 'жарғы', 'төле', 'қазыбек', 'әйтеке', 'би', 'күлтөбе', 'ел ', 'ел.', 'халық', 'мемлекет', 'өз '], r: ['жоңғар', 'жау', 'қауіп', 'барымта', 'ұрыс', 'өлтір'] }
                 : { g: ['тауке', 'казах', 'закон', 'жеты', 'жаргы', 'толе', 'казыбек', 'айтеке', 'би', 'култобе', 'народ', 'государств', 'свои', 'сам'], r: ['джунгар', 'враг', 'угроз', 'барымт', 'вражд', 'убил'] },
  build(G) {
    const { ctx, W, H, KK, C, S, E, WT, P, clamp, lerp, seg, ease, easeOut, easeIO, easeBack, ap, win2, camTrack, region, curve, territory, arrow, dot, ring, place, person, cloud, dots, big, counter, quote, font, rr, shadow, noShadow, hash } = G;
    const T = (k, r) => [k, r];
    const TUR = [68.25, 43.3], KUL = [68.45, 43.12], TOLE = [70.5, 41.9], KAZY = [75.4, 49.4], AIT = [59.5, 47.4];
    const KH = region([[50.5, 47.4], [54.5, 51.4], [61, 53.4], [69.5, 54.4], [77, 53], [81.8, 50.2], [80.6, 46.2], [79, 43.2], [74.4, 42.4], [69.6, 41.4], [64.6, 42.8], [58, 44.4], [52.6, 45.4]], .3, 4);
    const JZ = region([[81.2, 49.6], [86.5, 50.3], [92.5, 48.8], [95.5, 45.4], [92.5, 42.4], [86.5, 42.6], [82, 44], [80.2, 46.6]], .3, 6);
    const tS = S(T('Себебі', 'Причина')), tBar = S(T('Барымта', 'Барымта')), tJz = S(T('Ал шығыста', 'А на востоке')), tUnd = S(T('Бытыраңқы', 'Разрозненный'));
    const tK = S(T('Күрес', 'Борьба')), tTole = S(T('Ұлы жүзден', 'От Старшего')), tKazy = S(T('Орта жүзден', 'От Среднего')), tAit = S(T('Кіші жүзден', 'От Младшего'));
    const tKul = S(T('Олар Күлтөбенің', 'Они собирались')), tJJ = S(T('Жеті жарғы', 'Жеты жаргы')), tArt = S(T('Онда жер', 'Там статьи')), tEx = S(T('Мысалы', 'Например')), t1000 = WT(T('Ер адам үшін', 'За мужчину'), T('мың', 'тысяч'));
    const tN = S(T('Нәтиже', 'Итог')), tQ = S(T('Халық ол', 'Народ назвал')), tAns = S(T('Енді басындағы', 'Теперь ответ')), tNext = G.T_NEXT;
    const K0 = [
      [0, { lon: 69, lat: 45, z: 14 }], [2.6, { lon: 68.4, lat: 43.6, z: 70 }], [E(2) + .3, { lon: 68.3, lat: 43.4, z: 92, rot: -2 }],
      [G.T_TITLE, { lon: 68.6, lat: 43.8, z: 70, rot: 1 }], [G.T_TITLE_END, { lon: 67, lat: 46, z: 40 }],
      [tS + .5, { lon: 65.5, lat: 47.8, z: 34 }], [tBar + 1.5, { lon: 66.5, lat: 47.2, z: 40, rot: -2 }], [tJz + .3, { lon: 76, lat: 46.5, z: 32 }],
      [tUnd - .2, { lon: 82, lat: 46.4, z: 34, rot: 3 }], [tUnd + 1.4, { lon: 70, lat: 45, z: 40 }], [tK + .4, { lon: 68.5, lat: 44.6, z: 44 }],
      [tTole + .4, { lon: 69, lat: 43.2, z: 66 }], [tKazy + .4, { lon: 70.8, lat: 45.6, z: 40 }], [tAit + .4, { lon: 65.5, lat: 45, z: 44 }],
      [tKul + .2, { lon: 68.4, lat: 43.4, z: 110 }], [tArt + .5, { lon: 68.4, lat: 43.3, z: 120, rot: 2 }], [tEx + .2, { lon: 68.4, lat: 43.4, z: 100 }],
      [tN + .3, { lon: 66.5, lat: 47, z: 36 }], [tQ + .5, { lon: 64, lat: 48, z: 42, rot: -2 }], [tAns + .3, { lon: 66, lat: 48, z: 30 }],
      [tNext + .2, { lon: 68, lat: 47, z: 30 }], [tNext + 2, { lon: 70, lat: 43.5, z: 46 }], [G.T_CTA, { lon: 69.5, lat: 43.4, z: 54 }], [G.END, { lon: 69.3, lat: 43.4, z: 58 }],
    ];
    const K = K0.map(([t, c]) => [t, { ...c, z: c.z * (c.z > 25 ? 1.25 : 1) }]);
    const punches = [WT(0, T('мың', 'тысяч')), tTole + .15, tKazy + .15, tAit + .15, tJJ + .1, t1000];
    // camps inside the khanate; feuds = red sparks between them
    const CAMPS = cloud(26, 9, r => [52 + r() * 27, 43.5 + r() * 8.5]).filter(p => p[0] > 54 || p[1] > 46);
    const FEUD = cloud(16, 31, (r, i) => ({ a: CAMPS[i % CAMPS.length], b: CAMPS[(i * 7 + 3) % CAMPS.length], t: r() }));
    const SHEEP = cloud(120, 41, r => ({ s: [TUR[0] + (r() - .5) * 1.6, TUR[1] + (r() - .5) * 1.0], e: [TUR[0] + (r() - .5) * 4, TUR[1] + (r() - .5) * 2.6], t0: 0, d: 1 }));
    const BIS = [[TOLE, KK ? 'Төле би' : 'Толе би', KK ? 'Ұлы жүз' : 'Старший жуз', tTole, 'r'], [KAZY, KK ? 'Қазыбек би' : 'Казыбек би', KK ? 'Орта жүз' : 'Средний жуз', tKazy, 'r'],
                 [AIT, KK ? 'Әйтеке би' : 'Айтеке би', KK ? 'Кіші жүз' : 'Младший жуз', tAit, 'l']];
    const ART = KK ? ['жер', 'отбасы', 'құн', 'ұрлық', 'әскер'] : ['земля', 'семья', 'кун', 'воровство', 'войско'];
    const JZA = [[[86, 46.5], [80.5, 45.2]], [[85, 49], [79, 48.4]], [[84.5, 43.5], [78.6, 43.7]]].map(([a, b]) => curve(a, b, .12));
    const sheepDots = (t, gather, a) => {          // white sheep: scatter (hook) or gather into one flock (1000)
      if (a <= .004) return; ctx.save(); ctx.globalAlpha = a; const rad = 7;
      for (let i = 0; i < SHEEP.length; i++) { const d = SHEEP[i], u = gather;
        const lon = lerp(d.e[0], TUR[0] + Math.cos(i * 2.4) * Math.sqrt(i / 120) * .9, u), lat = lerp(d.e[1], TUR[1] + .9 + Math.sin(i * 2.4) * Math.sqrt(i / 120) * .55, u);
        const p = P(lon + Math.sin(t * 1.5 + i) * .03, lat + Math.cos(t * 1.3 + i) * .02);
        ctx.beginPath(); ctx.arc(p[0], p[1], rad + 2.5, 0, 7); ctx.fillStyle = '#8a94a6'; ctx.fill(); ctx.beginPath(); ctx.arc(p[0], p[1], rad, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); }
      ctx.restore();
    };
    return {
      punches, pops: [tTole + .1, tKazy + .1, tAit + .1, tKul + .1, tArt + .2], booms: [tJz + 1],
      cam: t => camTrack(K, t, punches),
      draw(t) {
        const fe = 1 - ease(seg(t, tN + .2, tN + 2.5));
        territory([KH], C.our, { a: win2(t, tS + .1, G.T_CTA + .2, .5, .5), grow: { c: TUR, u: seg(t, tS + .1, tS + 1.8) }, fill: .3 + .08 * seg(t, tAns, tAns + 1) });
        territory([JZ], C.foe, { a: win2(t, tJz + .3, tK + 2, .4, .6) + win2(t, tNext + .2, G.T_CTA + .2, .4, .4), grow: { c: [90, 46], u: seg(t, tJz + .3, tJz + 1.8) } });
        // feud sparks
        const fa = win2(t, tS + 1.6, tN + 3, .4, .5);
        if (fa > 0) for (const f of FEUD) { const ph = (t * .6 + f.t) % 1, k = Math.sin(ph * Math.PI) * fe, a = P(f.a[0], f.a[1]), b = P(f.b[0], f.b[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          ctx.save(); ctx.globalAlpha = fa * k; ctx.fillStyle = C.foe; ctx.beginPath(); for (let j = 0; j < 10; j++) { const r = j % 2 ? 7 : 18, an = j * Math.PI / 5 + t; ctx.lineTo(m[0] + Math.cos(an) * r, m[1] + Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); }
        const ca = win2(t, tS + 1, tK + .5, .3, .4);
        CAMPS.forEach((c, i) => { const p = P(c[0], c[1]); dot(p[0], p[1], 7, C.our, ca * ap(t, tS + 1 + i * .03, .2)); });
        const words = KK ? ['барымта', 'жер дауы', 'құн дауы'] : ['барымта', 'спор за землю', 'спор за кровь'];
        [[58, 49], [72, 50.5], [63, 45]].forEach((ll, i) => place(ll, words[i], win2(t, tBar + i * .6, tJz + .2, .25, .3), { col: C.foe, side: 't', fg: C.foe }));
        // Jungars
        JZA.forEach((a, i) => arrow(a, C.foe, easeOut(seg(t, tJz + 1.2 + i * .25, tJz + 2.4 + i * .25)), { w: 11, a: win2(t, tJz + 1, tK + .3, .2, .4) }));
        place([88.5, 47.6], KK ? 'Жоңғария' : 'Джунгария', win2(t, tJz + .9, tK + .3, .3, .4), { col: C.foe, side: 'b', size: 38 });
        // Tauke and the three bi
        person(TUR, 'Тәуке хан', KK ? 'Түркістан' : 'Туркестан', C.our, win2(t, WT(T('Бытыраңқы', 'Разрозненный'), T('Тәуке', 'Тауке')) - .1, tKul + .2, .35, .4) + win2(t, tN + .2, tAns + .3, .3, .3), { side: 'r', pulse: (t * .7) % 1 });
        BIS.forEach(([ll, nm, cap, t0, side]) => {
          const u = easeIO(seg(t, t0 + .1, t0 + 1.6)), q = [lerp(ll[0], TUR[0] + (ll[0] - TUR[0]) * .3, u), lerp(ll[1], TUR[1] + (ll[1] - TUR[1]) * .3, u)];
          arrow(curve(ll, TUR, .1), C.our, u * .92, { w: 8, dash: [14, 12], a: win2(t, t0, tKul + .4, .2, .3) });
          person(q, nm, cap, C.our, win2(t, t0, tKul + .3, .3, .3), { side, size: 36 });
        });
        place(KUL, KK ? 'Күлтөбе' : 'Култобе', win2(t, tKul + .4, tN + .3, .3, .4), { col: C.our, side: 'b', size: 38, pulse: (t * .8) % 1 });
        sheepDots(t, easeIO(seg(t, t1000 - .3, t1000 + 1.2)), win2(t, 2.3, S(2) + .9, .4, .5) * (1 - easeIO(seg(t, S(2), S(2) + .9))) + win2(t, t1000 - .4, tN + .4, .3, .4));
        place(TUR, KK ? 'Түркістан' : 'Туркестан', win2(t, 2.6, G.T_TITLE + .5, .4, .4), { col: C.our, side: 'r', size: 38 });
        place([70.3, 42.95], KK ? 'Талас' : 'Талас', win2(t, 2.8, G.T_TITLE, .4, .3), { col: C.waterE, side: 'r', size: 30 });
      },
      over(t) {
        big([['1 ' + (KK ? 'ӨМІР' : 'ЖИЗНЬ'), 'n'], ['=', 'n'], [KK ? '1000 ҚОЙ' : '1000 ОВЕЦ', t > WT(0, T('мың', 'тысяч')) ? 'y' : 'n']], H * .22, win2(t, 2.2, S(2) + .3, .4, .4), { size: 84, sub: t > S(1) ? (KK ? 'бұл заң болған' : 'это был закон') : null });
        // Жеті жарғы + 5 articles around
        const ja = win2(t, tJJ - .1, tN, .35, .35), y = H * .2;
        big([[KK ? 'ЖЕТІ ЖАРҒЫ' : 'ЖЕТЫ ЖАРГЫ', 'g']], y, ja, { size: 100 });
        ART.forEach((w, i) => { const row = i < 3 ? 0 : 1, x = row ? W / 2 + (i - 3.5) * 300 : W / 2 + (i - 1) * 300, yy = y + 150 + row * 90;
          const a = ja * ap(t, tArt + .2 + i * .45, .3); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; font(ctx, 36, 800, 'IT'); const tw = ctx.measureText(w).width;
          shadow(ctx, .2, 14, 4); rr(ctx, x - tw / 2 - 26, yy - 36, tw + 52, 60, 30); ctx.fillStyle = '#fff'; ctx.fill(); noShadow(ctx); ctx.strokeStyle = C.our; ctx.lineWidth = 4; ctx.stroke();
          ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.fillText(w, x, yy + 6); ctx.restore(); });
        counter('1000', W / 2, H * .25, win2(t, t1000 - .1, tN, .25, .3), { size: 140, sub: KK ? 'қой = 1 құн' : 'овец = 1 кун' });
        // the saying
        const qa = win2(t, tQ + .2, tAns, .4, .3);
        if (qa > 0) { ctx.save(); ctx.globalAlpha = qa; const lines = KK ? ['«Қой үстіне бозторғай', 'жұмыртқалаған заман»'] : ['«Время, когда жаворонок', 'нёс яйца на спине овцы»'];
          shadow(ctx, .2, 26, 8); rr(ctx, 90, H * .13, W - 180, 230, 34); ctx.fillStyle = '#fff'; ctx.fill(); noShadow(ctx); rr(ctx, 90, H * .13, 18, 230, [34, 0, 0, 34]); ctx.fillStyle = C.acc; ctx.fill();
          font(ctx, 60, 900, 'IT'); ctx.textAlign = 'center'; ctx.fillStyle = C.ink; lines.forEach((l, i) => ctx.fillText(l, W / 2 + 10, H * .13 + 95 + i * 80)); ctx.restore(); }
        big([[KK ? 'ӨЗ ЗАҢЫ БАР ЕЛ' : 'НАРОД СО СВОИМ ЗАКОНОМ', 'g']], H * .2, win2(t, tAns + 1.2, tNext + .1, .4, .3), { size: KK ? 88 : 66 });
      },
    };
  },
};
