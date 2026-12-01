// Episode 13: «Шөлден мұзға дейін / От пустыни до ледников» (altitude belts of the Ile Alatau)
export default {
  teaser: 3, exag: 10, fine: true, fineK: .5,
  build(G) {
    const { ctx, W, H, KK, C, SH, S, E, WT, IX, P, clamp, lerp, seg, ease, easeOut, easeIO, easeBack, ap, win2, txt, line, pill, mapPill, plate, card, rr, glowDot, place,
      dashPts, arrowPath, arrow, camTrack, rgba, hash, RAD, pathRings, town } = G;
    const L = KK ? {
      hook: 'БІР КҮНДЕ', hook2: '4 МАУСЫМ', hookSize: 130, title: 'Шөлден\nмұзға дейін', sub: 'биіктік белдеулері',
      word: ['БИІКТІК БЕЛДЕУЛЕРІ', '= биіктікке қарай зоналар ауысады'],
      rows: [['100 м', '−0,6 °C'], ['Іле Алатауы', 'Тянь-Шань'], ['Талғар', '4 973 м'], ['Белдеулер', 'дала → орман → шырша → шалғын → мұз']],
      nextT: 'Қазақстанның жартысы\nоңтүстікте', almaty: 'Алматы', kap: 'Қонаев', taukum: 'Тауқұм', talgar: 'Талғар · 4 973 м', km: '≈ 100 км',
      belts: ['Шөл', 'Дала', 'Жапырақты орман', 'Шырша', 'Шалғын', 'Мұздық'], alt: 'биіктік', formula: '1 км = −6 °C', ala: 'Алматы', tal: 'Талғар',
      cities: ['Шымкент', 'Тараз', 'Түркістан', 'Қызылорда'] }
    : {
      hook: '4 СЕЗОНА', hook2: 'ЗА ОДИН ДЕНЬ', hookSize: 140, title: 'От пустыни\nдо ледников', sub: 'высотная поясность',
      word: ['ВЫСОТНАЯ ПОЯСНОСТЬ', '= зоны меняются с высотой'],
      rows: [['100 м', '−0,6 °C'], ['Заилийский Алатау', 'Тянь-Шань'], ['Талгар', '4 973 м'], ['Пояса', 'степь → лес → ель → луга → ледники']],
      nextT: 'Половина Казахстана\nна юге', almaty: 'Алматы', kap: 'Конаев', taukum: 'Таукум', talgar: 'Талгар · 4 973 м', km: '≈ 100 км',
      belts: ['Пустыня', 'Степь', 'Лиственный лес', 'Ель', 'Луга', 'Ледники'], alt: 'высота', formula: '1 км = −6 °C', ala: 'Алматы', tal: 'Талгар',
      cities: ['Шымкент', 'Тараз', 'Туркестан', 'Кызылорда'] };
    const keys = KK ? { g: ['белдеу', 'орман', 'шырша', 'алма', 'дала', 'шалғын', 'тянь', 'алатау', 'талғар'], r: [], o: ['шөл', 'құм', 'жылы', 'жиырма'], b: ['мұз', 'қар', 'суық', 'суын', 'минус'] }
      : { g: ['поясн', 'пояса', 'лес', 'ель', 'яблон', 'степь', 'луга', 'тянь', 'алатау', 'талгар'], r: [], o: ['пустын', 'песчан', 'тепло', 'плюс'], b: ['ледник', 'снег', 'холод', 'минус'] };
    const BC = ['#eec24d', '#b3db73', '#4db848', '#1e7a45', '#a8ee59', '#eef7ff'];
    const HGT = ['≈ 500 м', '700–800 м', '1 000–1 700 м', '1 500–2 800 м', '2 800–3 500 м', '> 3 500 м'];
    const ALM = [76.92, 43.25], TAL = [77.32, 43.1], TAU = [76.95, 44.45], KAP = [77.07, 43.87];
    const K = [
      [0, { lon: 77.0, lat: 43.75, range: .075, tilt: 50, head: 180 }], [S(1), { lon: 77.05, lat: 43.5, range: .06, tilt: 52, head: 176 }],
      [S(2) + .3, { lon: 77.1, lat: 43.6, range: .12, tilt: 40, head: 180 }], [S(4), { lon: 77.1, lat: 43.5, range: .1, tilt: 52, head: 184 }],
      [S(5), { lon: 77.1, lat: 43.4, range: .085, tilt: 56, head: 182 }],
      [S(6) + .3, { lon: 77.1, lat: 43.2, range: .06, tilt: 60, head: 172, ox: -.1 }], [E(8), { lon: 77.1, lat: 43.2, range: .055, tilt: 60, head: 176, ox: -.1 }],
      [S(9) + .3, { lon: 77.05, lat: 43.25, range: .06, tilt: 54, head: 180, ox: .08 }], [S(12), { lon: 77.1, lat: 43.3, range: .07, tilt: 52, head: 188, ox: .08 }],
      [S(13) + .3, { lon: 76.95, lat: 44.3, range: .06, tilt: 40, head: 180, ox: .08 }], [S(14) + .2, { lon: 76.93, lat: 43.3, range: .04, tilt: 46, head: 180, ox: .08 }],
      [S(16) + .2, { lon: 76.98, lat: 43.18, range: .032, tilt: 50, head: 184, ox: .08 }], [S(18) + .2, { lon: 77.05, lat: 43.12, range: .03, tilt: 52, head: 190, ox: .08 }],
      [S(20) + .2, { lon: 77.13, lat: 43.07, range: .032, tilt: 54, head: 196, ox: .08 }], [S(22) + .2, { lon: 77.25, lat: 43.08, range: .036, tilt: 56, head: 192, ox: .08 }],
      [S(24) + .4, { lon: TAL[0], lat: TAL[1], range: .03, tilt: 60, head: 202 }], [E(25), { lon: TAL[0], lat: TAL[1] + .01, range: .04, tilt: 58, head: 210 }],
      [S(26) + .3, { lon: 77.1, lat: 43.3, range: .08, tilt: 52, head: 186 }], [S(29), { lon: 77.1, lat: 43.35, range: .1, tilt: 50, head: 180 }],
      [S(IX.teaser), { lon: 77.0, lat: 43.5, range: .14, tilt: 46, head: 180 }], [S(IX.teaser + 1) + .5, { lon: 72, lat: 44.5, range: 1.6, tilt: 22, head: 330 }],
      [S(IX.next), { lon: 70.5, lat: 45.5, range: 2.0, tilt: 14, head: 360 }], [G.END, { lon: 70.5, lat: 46, range: 2.1, tilt: 12, head: 360 }],
    ];
    const cam = T => camTrack(K, T);
    // which belt is in focus (-1 = all)
    function focus(T) {
      if (T < S(1)) return T < WT(0, 2) ? 0 : T < WT(0, 4) ? 2 : 5;
      for (const [i, b] of [[22, 5], [20, 4], [18, 3], [16, 2], [14, 1], [13, 0]]) if (T >= S(i) - .15 && T < S(23) - .15) return b;
      return -1;
    }
    function globe(T) {
      const u = G.globeMat.uniforms;
      const on = Math.max(win2(T, 0, S(2) + .3, .2, .6), win2(T, S(9) - .2, S(IX.teaser) + 1, .2, .8));
      u.belt.value = on; u.beltF.value = focus(T);
      u.beltH.value = T < S(2) + 1 ? 6000 : lerp(-100, 5400, easeIO(seg(T, S(9), E(9) + .3)));
      u.expo.value = .95;
    }
    function map(T, c) {
      town(ALM, L.almaty, Math.max(win2(T, S(2) - .2, S(5) + .2), win2(T, S(14) - .1, S(16) + .1), win2(T, S(25) - .1, E(25) + .2)), C.acc, { size: 34, dy: -56 });
      // 100 km ruler: desert edge to the summit
      const rl = win2(T, S(2) + .2, S(4) + .3, .4, .4);
      if (rl > 0) { const a = [77.0, 44.1], b = TAL, u = easeOut(seg(T, S(2) + .3, S(2) + 1.5)); const pa = P(a[0], a[1]), pb = P(lerp(a[0], b[0], u), lerp(a[1], b[1], u));
        if (pa[2] && pb[2]) { ctx.save(); ctx.globalAlpha = rl; ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.setLineDash([16, 10]); ctx.shadowColor = '#000'; ctx.shadowBlur = 8;
          ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
        mapPill([lerp(a[0], b[0], .5) + .05, lerp(a[1], b[1], .5)], L.km, rl * ap(T, S(2) + 1.2, .4), { color: '#fff', size: 40, dy: 0 }); }
      mapPill(TAU, L.taukum, win2(T, S(13) + .3, S(14) + .2, .4, .4), { color: BC[0], size: 40, dy: -40 });
      town(KAP, L.kap, win2(T, S(13) + .5, S(14) + .2, .4, .4), '#fff', { size: 30, dy: -50 });
      // the summit
      const tk = Math.max(win2(T, S(22) + .5, S(23) + .2, .4, .3), win2(T, S(24) + .4, E(25) + .3, .4, .4));
      if (tk > 0) { const p = P(TAL[0], TAL[1]); if (p[2]) { glowDot(p[0], p[1], 14, '#bfe6ff', tk); ctx.save(); ctx.globalAlpha = tk; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(p[0], p[1] - 40); ctx.lineTo(p[0] - 14, p[1] - 16); ctx.lineTo(p[0] + 14, p[1] - 16); ctx.closePath(); ctx.fill(); ctx.restore(); }
        mapPill(TAL, L.talgar, tk * ap(T, S(24) + .6, .4), { color: C.cold, size: 40, dy: -90 }); }
      // teaser: the warm south lights up
      const tz = win2(T, S(IX.teaser + 1), G.END, .8, .1);
      if (tz > 0) {
        ctx.save(); ctx.globalAlpha = tz * .5; for (const n of ['Almaty', 'Jambyl', 'Turkistan', 'Kyzylorda']) { pathRings(ctx, SH.kz_obl[n], true); ctx.fillStyle = rgba(C.warm, .55); ctx.fill(); } ctx.restore();
        ctx.save(); ctx.globalAlpha = tz; pathRings(ctx, SH.c_KAZ, true); ctx.strokeStyle = C.acc; ctx.lineWidth = 3.5; ctx.shadowColor = C.acc; ctx.shadowBlur = 16; ctx.stroke(); ctx.restore();
        [[ALM, L.almaty], [[69.6, 42.32], L.cities[0]], [[71.37, 42.9], L.cities[1]], [[68.25, 43.3], L.cities[2]], [[65.5, 44.85], L.cities[3]], [[78.37, 45.0], ''], [[77.07, 43.87], ''], [[68.8, 41.5], ''], [[70.2, 42.6], '']].forEach(([q, n], i) => {
          const k = tz * ap(T, S(IX.teaser + 1) + .6 + i * .18, .3), p = P(q[0], q[1]); if (!p[2] || k <= 0) return; glowDot(p[0], p[1], n ? 11 : 7, '#ffd36b', k);
          if (n) mapPill(q, n, k, { color: C.warm, size: 30, dy: -44 }); });
      }
    }
    // ---------------------------------------------------- HUD pieces
    function thermo(x, y, h, lvl, a, col, lab, val) {        // vertical thermometer: lvl 0..1
      if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 14;
      rr(ctx, x - 22, y - h, 44, h, 22); ctx.fillStyle = 'rgba(10,14,30,.85)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y + 20, 38, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
      const top = y - 14 - (h - 40) * clamp(lvl); rr(ctx, x - 11, top, 22, y + 10 - top, 11); ctx.fillStyle = col; ctx.fill();
      if (lab) txt(lab, x, y + 110, { size: 34, weight: 800, color: '#fff', shadow: 4 });
      if (val) txt(val, x, y - h - 30, { size: 64, weight: 900, fam: 'IT', color: col, shadow: 8 });
      ctx.restore();
    }
    function whyThermo(a, T) {
      if (a <= 0) return; const x = 930, y = 1220, h = 600;
      const lvl = lerp(.9, .12, easeIO(seg(T, S(6) + .3, E(7))));
      const col = G.mixHex(C.warm, C.cold, easeIO(seg(T, S(6) + .3, E(7))));
      thermo(x, y, h, lvl, a, col);
      ctx.save(); ctx.globalAlpha = a;
      txt('+30°', x - 60, y - 10, { size: 40, weight: 900, color: C.warm, align: 'right' }); txt('0°', x - 60, y - h + 40, { size: 40, weight: 900, color: C.cold, align: 'right' });
      txt('0 м', x - 60, y + 34, { size: 26, weight: 700, color: 'rgba(255,255,255,.75)', align: 'right' }); txt('5 000 м', x - 60, y - h + 76, { size: 26, weight: 700, color: 'rgba(255,255,255,.75)', align: 'right' });
      // the climber's marker moving up the scale
      const yy = lerp(y - 20, y - h + 50, easeIO(seg(T, S(6) + .3, E(7))));
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x - 36, yy); ctx.lineTo(x - 54, yy - 12); ctx.lineTo(x - 54, yy + 12); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    function formula(a, T) {
      if (a <= 0) return; const s = lerp(.85, 1, easeBack(seg(T, S(8) + .1, S(8) + .6)));
      ctx.save(); ctx.translate(W / 2, 1230); ctx.scale(s, s); card(0, 0, 720, 170, a, rgba(C.cold, .7));
      txt(L.formula, 0, 30, { size: 92, weight: 900, fam: 'IT', color: '#fff', alpha: a, sb: 20 }); ctx.restore();
    }
    function legend(a, T, f) {        // stacked belts, bottom = desert
      if (a <= 0) return; const x = 34, w = 400, rh = 74, yb = 1290;
      ctx.save(); ctx.globalAlpha = a;
      for (let i = 0; i < 6; i++) {
        const y = yb - (i + 1) * rh, act = f === i, show = ap(T, S(9) + i * .45, .35) * (T < S(12) ? 1 : 1);
        if (show <= 0) continue; ctx.save(); ctx.globalAlpha = a * show * (f < 0 || act ? 1 : .45);
        rr(ctx, x, y + 4, w, rh - 8, 16); ctx.fillStyle = act ? 'rgba(10,14,30,.92)' : 'rgba(10,14,30,.72)'; ctx.fill();
        if (act) { ctx.lineWidth = 4; ctx.strokeStyle = BC[i]; ctx.shadowColor = BC[i]; ctx.shadowBlur = 18; ctx.stroke(); ctx.shadowBlur = 0; }
        rr(ctx, x + 12, y + 16, 40, rh - 32, 8); ctx.fillStyle = BC[i]; ctx.fill();
        txt(L.belts[i], x + 66, y + 34, { size: L.belts[i].length > 12 ? 25 : 29, weight: 800, color: '#fff', align: 'left', shadow: 0 });
        txt(HGT[i], x + 66, y + 60, { size: 22, weight: 700, color: BC[i], align: 'left', shadow: 0 });
        ctx.restore();
      }
      ctx.restore();
      if (f >= 0 && T >= S(13) - .2) { const y = yb - (f + .5) * rh, k = a * ap(T, Math.max(S(13), lastSwitch(T)), .3); icon(f, x + w + 70, y, k, T); }
    }
    function lastSwitch(T) { let t = -1; for (const i of [13, 14, 16, 18, 20, 22]) if (T >= S(i) - .15) t = S(i) - .15; return t; }
    function icon(f, x, y, a, T) {
      if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(1.15, 1.15); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 12;
      if (f === 0) { ctx.fillStyle = BC[0]; ctx.beginPath(); ctx.moveTo(-55, 25); ctx.quadraticCurveTo(-20, -30, 10, 25); ctx.quadraticCurveTo(30, -10, 55, 25); ctx.closePath(); ctx.fill(); }
      if (f === 1) { ctx.strokeStyle = BC[1]; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 12, 28); ctx.quadraticCurveTo(i * 12 + 4, 0, i * 16 + 6 * Math.sin(T * 2 + i), -28 + Math.abs(i) * 5); ctx.stroke(); } }
      if (f === 2) { ctx.fillStyle = '#d8333a'; ctx.beginPath(); ctx.arc(-14, 6, 28, 0, 7); ctx.arc(14, 6, 28, 0, 7); ctx.fill(); ctx.fillStyle = '#4db848'; ctx.beginPath(); ctx.ellipse(14, -30, 16, 8, -.5, 0, 7); ctx.fill();
        ctx.strokeStyle = '#6b4a2b'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(3, -38); ctx.stroke(); }
      if (f === 3) for (const dx of [-26, 22]) { ctx.fillStyle = BC[3]; ctx.strokeStyle = '#7fd19b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(dx, -52); ctx.lineTo(dx - 26, 0); ctx.lineTo(dx - 14, 0); ctx.lineTo(dx - 32, 30); ctx.lineTo(dx + 32, 30); ctx.lineTo(dx + 14, 0); ctx.lineTo(dx + 26, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6b4a2b'; ctx.fillRect(dx - 5, 30, 10, 14); }
      if (f === 4) for (let k = 0; k < 3; k++) { const fx = -36 + k * 36, fy = 12 - (k % 2) * 22; ctx.strokeStyle = '#4db848'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, 40); ctx.stroke();
        ctx.fillStyle = ['#ff7eb6', '#ffd43b', '#9b8cff'][k]; for (let p = 0; p < 5; p++) { ctx.beginPath(); ctx.arc(fx + 10 * Math.cos(p * 1.257), fy + 10 * Math.sin(p * 1.257), 8, 0, 7); ctx.fill(); } ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(fx, fy, 5, 0, 7); ctx.fill(); }
      if (f === 5) { ctx.strokeStyle = '#eef7ff'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.rotate(T * .3); for (let k = 0; k < 6; k++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -44); ctx.moveTo(0, -26); ctx.lineTo(-12, -38); ctx.moveTo(0, -26); ctx.lineTo(12, -38); ctx.stroke(); } }
      ctx.restore();
    }
    function twoThermo(a, T) {
      if (a <= 0) return; card(W / 2, 1060, 760, 600, a, rgba(C.acc, .5));
      const u = easeIO(seg(T, S(25) + .2, S(25) + 1.6));
      thermo(W / 2 - 180, 1220, 420, lerp(.2, .8, u), a, C.warm, L.ala, '+20°');
      thermo(W / 2 + 180, 1220, 420, lerp(.2, .22, u), a * ap(T, WT(25, 5), .3), C.cold, L.tal, '−5°');
    }
    function hud(T) {
      whyThermo(win2(T, S(6) - .1, S(9) + .2, .4, .4), T);
      formula(win2(T, S(8), S(9) + .3, .3, .4), T);
      legend(Math.max(win2(T, S(9) + .2, S(10) - .1, .3, .3), win2(T, S(12) + .2, S(23), .3, .3)), T, focus(T));
      twoThermo(win2(T, S(25) - .1, S(26) - .05, .4, .3), T);
    }
    return { L, keys, cam, globe, map, hud, rowsAt: [[29, 0], [30, 0], [31, 0], [32, 0]] };
  }
};
