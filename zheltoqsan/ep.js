// Желтоқсанға 40 жыл · «Бұл тек Алматыда болған жоқ» — the protest wave across the republic, 17–25.12.1986.
// Light day map (t500 engine) + stickmen standing on the map. All times come from the voiceover (vo/kk.json).
const _ld = src => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
const ARCH = Object.fromEntries(await Promise.all(['crowd_02', 'crowd_03', 'crowd_08', 'crowd_10', 'crowd_11', 'doc_newspaper_17dec1986_kolbin', 'kairat_01_tradeunion_card_photo', 'myrzakul_01_1986_mugshot_currenttime', 'trial_01_kkwiki']
  .map(async k => [k.split('_').slice(0, 2).join('_'), await _ld(`img/arch/${k}.jpg`)])));
export default {
  nextFrom: 'Павлодарда', noNext: true, noTitle: true, ownCta: true, style: 1,
  L: () => ({ title: '', date: '', cent: '', nextT: '' }),
  keys: () => ({ g: ['жастар', 'алаң', 'көтеріліс', 'азаттық', 'толқын', 'егемендіг', 'жастарымыз', 'қазақ', 'студент', 'мария', 'ошақ', 'жамбыл', 'шымкент', 'талдықорған', 'шамалған', 'сарыөзек', 'қарағанды', 'жезқазған', 'арқалық', 'көкшетау', 'павлодар', 'алға', 'бүкіл', 'аман'],
                 r: ['мәскеу', 'колбин', 'өлім', 'ату', 'түрме', 'таяқ', 'шығарып', 'саяси', 'қырағы', 'жоғалт', 'жоқ', 'азайтыл', 'сұрамай', 'кесілді', 'қаза'] }),
  build(G) {
    const { ctx, W, H, C, SH, S, E, WT, P, clamp, lerp, seg, ease, easeOut, easeIO, easeBack, ap, win2, camTrack, curve, arrow, dot, ring, place, big, counter, font, rr, shadow, noShadow, noise1, hash, camZ } = G;
    const INK = C.ink, GR = C.our, RD = C.foe, YE = C.acc;
    // ------------------------------------------------------------ places (1986)
    const PT = [
      ['Алматы', [76.945, 43.238]], ['Жамбыл', [71.37, 42.9]], ['Шымкент', [69.59, 42.32]], ['Талдықорған', [78.37, 45.02]],
      ['Шамалған', [76.62, 43.37]], ['Сарыөзек', [77.93, 44.36]], ['Қарағанды', [73.1, 49.8]], ['Жезқазған', [67.71, 47.8]],
      ['Арқалық', [66.91, 50.25]], ['Көкшетау', [69.39, 53.28]], ['Павлодар', [76.95, 52.29]], ['Алға', [57.33, 49.9]]];
    const ALM = PT[0][1], MOS = [37.62, 55.75], SEM = [80.25, 50.41];
    const s1 = S('Бәріміз'), tQ = WT('Бәріміз', 'қырық'), SATF = T => 1 - easeIO(seg(T, tQ - .3, tQ + 1.1));
    this.sat = SATF;
    const _s1 = 0, sWave = S('Бірақ сол'), sWhy = S('Себебі он'), sNext = S('Ертеңіне'), sWant = S('Олардың'), sTol = S('Толқын'),
      sSouth = S('Оңтүстікте'), sZhet = S('Жетісуда'), sMar = S('Мұнда'), sQ = S('«Қазақ жастары'), sAul = S('Алматының'), sCen = S('Орталықта'), sNorth = S('Солтүстікте'),
      sWest = S('Тіпті'), sRes = S('Нәтижесінде'), sLess = S('Бірақ бұл'), sPav = S('Павлодарда'), sWhy2 = S('Себебі — «саяси'), sAll = S('Сондықтан'),
      sDeath = S('Ал өлім'), sKai = S('Біреуін'), sKai2 = S('Ол мың'), sMyr = S('Ал екіншісі'), sMyr2 = S('Ол үш'), sMem = S('Еліміздің'), sCta = G.T_CTA, END = G.END;
    const tNo = -100;   // the hook question was cut (Arunur 08.12)
    const TL = [WT('Бәріміз', 'Алматыда'), WT('Оңтүстікте', 'Жамбыл'), WT('Оңтүстікте', 'Шымкент'), WT('Жетісуда', 'Талдықорған'), WT('Алматының', 'Шамалған'), WT('Алматының', 'Сарыөзек'),
      WT('Орталықта', 'Қарағанды'), WT('Орталықта', 'Жезқазған'), WT('Орталықта', 'Арқалық'), WT('Солтүстікте', 'Көкшетау'), WT('Солтүстікте', 'Павлодар'), WT('Тіпті', 'Алға')];
    const t10 = WT('Бірақ сол', 'оннан'), tTitle = WT('Бірақ сол', 'жастары'), tPlen = WT('Себебі он', 'Мәскеу'), t2500 = WT('Нәтижесінде', 'екі'), tKolbin = WT('Павлодарда', 'Колбин'),
      tExp = WT('Павлодарда', 'институттан'), tSem = WT('Ол мың', 'Семей'), tDied = WT('Ол мың', 'қаза'), t345 = WT('Ол үш', 'үш'), t20 = WT('Ол үш', 'кейін');
    // ------------------------------------------------------------ camera
    const WIDE = { lon: 67.4, lat: 48.6, z: 36, cy: .4 };
    const K = [
      [0, { lon: 70, lat: 45, z: 27 }], [tQ - .1, WIDE], [TL[0] + .9, { lon: 76.945, lat: 43.25, z: 300 }], [sWave, { lon: 76.945, lat: 43.25, z: 330 }],
      [sWave + 1.5, WIDE], [sWhy - .2, { ...WIDE, z: 38 }], [sWhy + 1.4, { lon: 57, lat: 50.5, z: 17 }], [sNext - .5, { lon: 58.5, lat: 50, z: 18 }],
      [sNext + .9, { lon: 76.945, lat: 43.25, z: 290 }], [sWant + .2, { lon: 76.945, lat: 43.25, z: 250 }], [sTol + .2, { lon: 76.945, lat: 43.6, z: 90 }],
      [TL[1] + .1, { lon: 71.2, lat: 42.7, z: 150 }], [TL[2] + .2, { lon: 69.9, lat: 42.4, z: 160 }], [TL[3] + .2, { lon: 78.3, lat: 44.85, z: 150 }],
      [sMar + .5, { lon: 78.37, lat: 45.0, z: 300 }], [sQ + 2, { lon: 78.37, lat: 44.98, z: 330 }], [sAul - .1, { lon: 78.37, lat: 44.98, z: 300 }],
      [TL[4] - .1, { lon: 77.25, lat: 43.85, z: 200 }], [sCen - .3, { lon: 77.3, lat: 43.9, z: 210 }],
      [TL[6] + .1, { lon: 70.6, lat: 49.3, z: 52 }], [sNorth - .3, { lon: 70.2, lat: 49.5, z: 55 }], [TL[9] + .1, { lon: 73.1, lat: 52.6, z: 58 }],
      [sWest - .1, { lon: 72.5, lat: 52.3, z: 58 }], [sWest + .9, { lon: 59.5, lat: 50.2, z: 60 }], [TL[11] + .1, { lon: 57.4, lat: 49.95, z: 150 }], [sRes - .2, { lon: 57.4, lat: 49.95, z: 160 }],
      [sRes + 1.2, WIDE], [sPav - .3, { ...WIDE, z: 38 }], [sPav + 1.2, { lon: 76.95, lat: 52.33, z: 290 }], [sAll - .3, { lon: 76.95, lat: 52.33, z: 320 }],
      [sAll + 1.3, WIDE], [sDeath - .3, { ...WIDE, z: 38 }], [sDeath + 1.1, { lon: 76.945, lat: 43.3, z: 260 }], [sKai2, { lon: 76.945, lat: 43.3, z: 280 }],
      [tSem + .8, { lon: 78.6, lat: 46.9, z: 62 }], [sMyr - .1, { lon: 78.6, lat: 46.9, z: 66 }], [sMyr + 1, { lon: 76.945, lat: 43.3, z: 270 }],
      [sMem - .1, { lon: 76.945, lat: 43.3, z: 240 }], [sMem + 3.3, { ...WIDE, z: 34 }], [END, { ...WIDE, z: 32 }]];
    const punches = [TL[0] + .1, t10 + .05, tPlen + .2, TL[11], t2500, t345];
    // ------------------------------------------------------------ stickmen
    const kerchief = '#FFFFFF';
    // a stickman whose feet stand at (x, y); h = full height in px. o: col, pose, t, ph, a, girl, dir, name, nameCol, hold (placard), arm (pointing)
    function stick(x, y, h, o = {}) {
      const a = o.a ?? 1; if (a <= .01 || h < 6) return; const t = o.t || 0, ph = o.ph || 0, pose = o.pose || 'stand', dir = o.dir || 1;
      const lw = Math.max(2.2, h * .038), run = pose === 'run' || pose === 'walk', sw = pose === 'run' ? .62 : pose === 'walk' ? .34 : 0, f = pose === 'run' ? 11 : 7;
      const s = Math.sin(t * f + ph), by = run ? -Math.abs(s) * h * .035 : pose === 'raise' ? -Math.max(0, Math.sin(t * 4 + ph)) * h * .03 : 0;
      ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); const k = o.pop ?? 1; ctx.scale(k, k);
      ctx.beginPath(); ctx.ellipse(0, 0, h * .2, h * .05, 0, 0, 7); ctx.fillStyle = 'rgba(31,42,68,.2)'; ctx.fill();
      ctx.translate(0, by); ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = lw;
      const hip = [0, -h * .42], neck = [0, -h * .74], sh = [0, -h * .7], hr = h * .115, hc = [0, -h * .74 - hr * 1.05];
      const leg = (ang) => { ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); const kx = Math.sin(ang) * h * .21, ky = Math.cos(ang) * h * .21; ctx.lineTo(kx, hip[1] + ky); ctx.lineTo(Math.sin(ang * .7) * h * .42 * (run ? 1 : .55) + (run ? 0 : Math.sign(ang) * h * .02), 0); ctx.stroke(); };
      if (run) { leg(sw * s); leg(-sw * s); } else { leg(.16); leg(-.16); }
      if (o.girl) { ctx.beginPath(); ctx.moveTo(-h * .015, neck[1] + h * .05); ctx.lineTo(h * .14, hip[1] + h * .1); ctx.lineTo(-h * .14, hip[1] + h * .1); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); }
      else { ctx.beginPath(); ctx.moveTo(neck[0], neck[1]); ctx.lineTo(hip[0], hip[1]); ctx.stroke(); }
      const arm = (ang, L = .3) => { ctx.beginPath(); ctx.moveTo(sh[0], sh[1]); const ex = Math.sin(ang) * h * L * .5, ey = Math.cos(ang) * h * L * .5; ctx.lineTo(ex, sh[1] + ey); ctx.lineTo(Math.sin(ang * 1.05) * h * L, sh[1] + Math.cos(ang * 1.05) * h * L); ctx.stroke(); return [Math.sin(ang * 1.05) * h * L, sh[1] + Math.cos(ang * 1.05) * h * L]; };
      let hand = null;
      if (pose === 'wave') { arm(-.35 * dir); hand = arm(dir * (2.55 + .35 * Math.sin(t * 9 + ph))); }
      else if (pose === 'raise') { arm(2.7 + .12 * Math.sin(t * 4 + ph)); arm(-2.7 - .12 * Math.sin(t * 4 + ph + 1)); }
      else if (pose === 'hold') { hand = arm(2.95); arm(-2.75); }
      else if (pose === 'point') { arm(-.3 * dir); hand = arm(dir * 1.6, .36); }
      else if (pose === 'write') { arm(dir * (.95 + .12 * Math.sin(t * 14 + ph)), .26); arm(dir * .7, .24); }
      else if (run) { arm(-sw * s * 1.1 + .15); arm(sw * s * 1.1 - .15); }
      else { arm(.38); arm(-.38); }
      ctx.beginPath(); ctx.arc(hc[0], hc[1], hr, 0, 7); ctx.fillStyle = o.col || GR; ctx.fill(); ctx.stroke();
      if (o.girl) {   // braid + kerchief
        ctx.beginPath(); ctx.moveTo(-dir * hr * .8, hc[1] + hr * .4); ctx.quadraticCurveTo(-dir * hr * 1.5, hc[1] + hr * 1.6, -dir * hr * 1.05, hc[1] + hr * 2.6); ctx.stroke();
        for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-dir * hr * (1.25 - i * .08), hc[1] + hr * (1.1 + i * .55), lw * .55, 0, 7); ctx.fillStyle = INK; ctx.fill(); }
        ctx.beginPath(); ctx.arc(hc[0], hc[1], hr * 1.08, Math.PI * 1.02, Math.PI * 1.98); ctx.lineTo(hr * .7, hc[1] + hr * .2); ctx.lineTo(-hr * .7, hc[1] + hr * .2); ctx.closePath(); ctx.fillStyle = kerchief; ctx.fill(); ctx.lineWidth = lw * .7; ctx.stroke(); ctx.lineWidth = lw;
      }
      if (pose === 'hold' && hand) { ctx.beginPath(); ctx.moveTo(hand[0], hand[1]); ctx.lineTo(hand[0], hand[1] - h * .12); ctx.stroke(); shadow(ctx, .15, 6, 2); rr(ctx, hand[0] - h * .2, hand[1] - h * .38, h * .4, h * .27, h * .03); ctx.fillStyle = '#fff'; ctx.fill(); noShadow(ctx); ctx.lineWidth = lw * .7; ctx.stroke(); }
      if (o.name) {
        const fs = Math.max(30, Math.min(46, h * .25)); G.slabel(0, hc[1] - hr - 22 - fs * .6, o.name, fs);
      }
      ctx.restore();
    }
    // a group of stickmen around a map point. members: {dx, dy (px at zRef), h, t0, from (dx,dy start: run in), pose, col, girl}
    const popK = (t, t0) => t < t0 ? 0 : easeBack(seg(t, t0, t0 + .5));
    function group(ll, M, zRef, t, a, o = {}) {
      if (a <= .01) return; const p = P(ll[0], ll[1]); const s = clamp(Math.pow(camZ() / zRef, .72), .14, 1.7), hs = clamp(Math.pow(camZ() / zRef, .5), .3, 1.5);
      if (p[0] < -300 || p[0] > W + 300 || p[1] < -300 || p[1] > H + 300) return;
      const L = M.filter(m => t >= m.t0 && (!m.t1 || t < m.t1 + .4)).map(m => {
        const u = m.from ? easeIO(seg(t, m.t0, m.t0 + (m.d || .9))) : 1; const dx = m.from ? lerp(m.from[0], m.dx, u) : m.dx, dy = m.from ? lerp(m.from[1], m.dy, u) : m.dy;
        const moving = m.from && u < 1;
        return { m, x: p[0] + dx * s, y: p[1] + dy * s, pose: o.still ? 'stand' : moving ? 'run' : (m.pose2 && t > m.tp2 ? m.pose2 : m.pose || 'stand'), dir: moving ? Math.sign((m.dx - m.from[0]) || 1) : m.dir || 1,
          a: m.t1 ? 1 - seg(t, m.t1, m.t1 + .4) : 1, pop: m.from ? 1 : popK(t, m.t0) };
      }).sort((q, r) => q.y - r.y);
      for (const q of L) stick(q.x, q.y, q.m.h * hs, { col: q.m.col || GR, pose: q.pose, t, ph: q.m.ph || 0, a: a * q.a, girl: q.m.girl, dir: q.dir, pop: q.pop });
    }
    const rnd = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
    function crowd(n, seed, t0, spread, o = {}) {   // members in an ellipse, some run in from outside
      const r = rnd(seed); return Array.from({ length: n }, (_, i) => { const an = r() * 6.283, d = Math.sqrt(r()); const dx = Math.cos(an) * d * spread, dy = Math.sin(an) * d * spread * .45 + (o.dy || 0);
        const fa = an + (r() - .5) * .5, far = spread * (1.6 + r() * .8);
        return { dx, dy, h: (o.h || 70) * (.85 + r() * .3), ph: r() * 6, t0: t0 + (o.stag || .5) * r(), pose: o.pose || (r() < .35 ? 'wave' : 'stand'), from: o.runIn ? [Math.cos(fa) * far, Math.sin(fa) * far * .45] : null, d: .7 + r() * .5,
          pose2: o.pose2, tp2: o.tp2, girl: r() < (o.girls ?? .3), dir: r() < .5 ? 1 : -1 }; });
    }
    // ------------------------------------------------------------ groups
    const SQ = crowd(46, 7, TL[0] - .2, 270, { h: 104, runIn: true, stag: 1.3, pose2: 'raise', tp2: sNext + .6 });
    SQ[3].pose = SQ[11].pose = 'hold'; SQ[3].pose2 = SQ[11].pose2 = 'hold';
    const smallG = (i, n, seed, h = 96, spread = 95) => crowd(n, seed, TL[i] + .05, spread, { h, runIn: true, stag: .5, dy: -6 });
    const GRP = PT.map((_, i) => i === 0 ? SQ : smallG(i, i === 3 ? 6 : i >= 4 && i <= 5 ? 4 : 5, 31 + i * 7, i === 11 ? 104 : 94));
    const GZ = [300, 150, 150, 150, 200, 200, 52, 52, 52, 58, 58, 150];
    // Maria and the people who run to her
    const MAR = [78.37, 45.02];
    const MARC = crowd(16, 91, sMar + .5, 290, { h: 96, runIn: true, stag: 1.6, girls: .4 }).concat(crowd(14, 93, sQ + .6, 370, { h: 92, runIn: true, stag: 2.2, girls: .4 }));
    MARC.forEach(m => { if (Math.hypot(m.dx, m.dy * 2) < 120) { m.dx += Math.sign(m.dx || 1) * 120; } });
    // tiny groups for the wide shots (3 each)
    const TINY = PT.map((_, i) => [-24, 0, 24].map((dx, j) => ({ dx, dy: j === 1 ? -4 : 2, h: 50, t0: 0, ph: i + j, pose: 'stand', girl: j === 2 })));
    // network lines between neighbours
    const NET = [[0, 4], [0, 5], [5, 3], [0, 1], [1, 2], [0, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 6], [8, 11], [3, 10]];
    // ------------------------------------------------------------ helpers
    function pill(ll, name, a, o = {}) { place(ll, name, a, { size: 36, ...o }); }
    function subPill(ll, text, a, side = 'b', dy = 62) { if (a <= .01) return; const p = P(ll[0], ll[1]); ctx.save(); ctx.globalAlpha *= a; font(ctx, 26, 700, 'SR'); const tw = ctx.measureText(text).width;
      G.slabel(p[0] + (side === 'r' ? 28 + tw / 2 : 0), p[1] + dy + 18, text, 26, { col: '#E9DCC4' }); ctx.restore(); }
    function light(i, t, a = 1, quiet = false) {          // green point + ring wave + name
      const t0 = TL[i]; if (t < t0 - .05 || a <= .01) return; const p = P(PT[i][1][0], PT[i][1][1]); const u = t - t0;
      ctx.save(); ctx.globalAlpha *= a;
      for (let k = 0; k < (quiet ? 1 : 2); k++) { const v = (u - k * .35) / 1.4; if (v > 0 && v < 1) ring(p[0], p[1], 14 + easeOut(v) * 140, GR, (1 - v) * .9); }
      if (u > 1.4 && !quiet) { const v = ((u - 1.4) * .6) % 1; ring(p[0], p[1], 14 + v * 34, GR, (1 - v) * .5); }
      const k = easeBack(seg(t, t0, t0 + .3)); dot(p[0], p[1], 11 * k, GR); ctx.restore();
    }
    const PINK = '#2B2118', PRED = '#B3282D', PGRN = '#2E7D46';
    function textCard(lines, y, a, o = {}) {     // a parchment scroll card (reference style). lines: [[ [text, colour], ... ], ...]
      if (a <= .01) return; const s = o.size || 58; ctx.save(); ctx.globalAlpha *= a; font(ctx, s, 700, 'SR');
      const map = c => c === RD ? PRED : c === GR ? PGRN : c === INK || !c ? PINK : c === C.grey2 ? '#6B5A45' : c;
      const lw = lines.map(l => l.reduce((w, p) => w + ctx.measureText(p[0]).width, 0) + s * .25 * (l.length - 1)); const mw = Math.max(...lw), lh = s * 1.2, h = lh * lines.length + s * .8;
      const k = .8 + .2 * easeBack(a); ctx.translate(W / 2, y); ctx.scale(k, k * (.6 + .4 * easeOut(a)));
      const x0 = -mw / 2 - s * .75, w = mw + s * 1.5;
      ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10; rr(ctx, x0, -h / 2, w, h, 10); ctx.fillStyle = '#EADBB8'; ctx.fill(); noShadow(ctx);
      const gr = ctx.createLinearGradient(0, -h / 2, 0, h / 2); gr.addColorStop(0, 'rgba(120,85,40,.18)'); gr.addColorStop(.15, 'rgba(120,85,40,0)'); gr.addColorStop(.85, 'rgba(120,85,40,0)'); gr.addColorStop(1, 'rgba(120,85,40,.22)'); ctx.fillStyle = gr; ctx.fill();
      ctx.strokeStyle = '#B89A66'; ctx.lineWidth = 3; ctx.stroke();
      for (const yy of [-h / 2, h / 2]) { const g2 = ctx.createLinearGradient(0, yy - 14, 0, yy + 14); g2.addColorStop(0, '#C9A86E'); g2.addColorStop(.5, '#F2E3BF'); g2.addColorStop(1, '#A9874F'); rr(ctx, x0 - 14, yy - 14, w + 28, 28, 14); ctx.fillStyle = g2; ctx.fill(); ctx.strokeStyle = '#8C6D3C'; ctx.lineWidth = 2; ctx.stroke(); }
      ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
      lines.forEach((l, j) => { let x = -lw[j] / 2; const y0 = -h / 2 + s * .4 + lh * (j + .78); l.forEach(p => { ctx.fillStyle = map(p[1]); ctx.fillText(p[0], x, y0); x += ctx.measureText(p[0]).width + s * .25; }); });
      ctx.restore();
    }
    // Kazakhstan: a solid gold country (reference style); green spreads from every city that rose
    const KM = { 0: 330, 4: 120, 5: 130, 11: 200 };
    function kazFill(t) {
      const fl = SATF(t);
      if (fl < 1) { ctx.save(); G.pathRings(ctx, SH.kaz); ctx.fillStyle = `rgba(206,152,48,${.8 * (1 - fl)})`; ctx.fill('evenodd'); ctx.restore(); }
      if (fl > 0) {   // today: the country in its flag colours, glowing outline (as on the references)
        ctx.save(); G.pathRings(ctx, SH.kaz); ctx.globalAlpha = fl; ctx.shadowColor = 'rgba(255,255,255,.9)'; ctx.shadowBlur = 26; ctx.fillStyle = 'rgba(0,175,202,.92)'; ctx.fill('evenodd'); ctx.shadowBlur = 0; ctx.clip('evenodd');
        const c = P(67.2, 48.3), pk = G.pxKm(), R = 230 * pk; ctx.fillStyle = '#FEC50C';
        for (let k = 0; k < 32; k++) { const a = k / 32 * 6.2832; ctx.beginPath(); ctx.moveTo(c[0] + Math.cos(a - .05) * R * 1.12, c[1] + Math.sin(a - .05) * R * 1.12); ctx.lineTo(c[0] + Math.cos(a) * R * 1.55, c[1] + Math.sin(a) * R * 1.55); ctx.lineTo(c[0] + Math.cos(a + .05) * R * 1.12, c[1] + Math.sin(a + .05) * R * 1.12); ctx.fill(); }
        ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, 7); ctx.fill();
        const x0 = P(48.5, 52)[0], y0 = P(48.5, 52)[1], y1 = P(48.5, 42.5)[1], bw = 70 * pk; ctx.globalAlpha = fl * .9;
        for (let y = y0; y < y1; y += bw * 1.1) { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + bw * .5, y + bw * .55); ctx.lineTo(x0, y + bw * 1.1); ctx.lineTo(x0 - bw * .5, y + bw * .55); ctx.closePath(); ctx.stroke ? (ctx.strokeStyle = '#FEC50C', ctx.lineWidth = bw * .14, ctx.stroke()) : 0; }
        ctx.restore(); }
      const pk = G.pxKm(); const lit = PT.map(([, ll], i) => ({ p: P(ll[0], ll[1]), r: (KM[i] || 260) * pk * easeOut(seg(t, TL[i] - .05, TL[i] + 1.8)) })).filter(q => q.r > 1);
      if (lit.length) { ctx.save(); G.pathRings(ctx, SH.kaz); ctx.clip('evenodd'); ctx.beginPath(); for (const q of lit) { ctx.moveTo(q.p[0] + q.r, q.p[1]); ctx.arc(q.p[0], q.p[1], q.r, 0, 7); }
        ctx.fillStyle = 'rgba(52,160,84,.9)'; ctx.fill('nonzero'); ctx.clip('nonzero'); ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = 5;
        for (let x = -H; x < W; x += 22) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + H, H); ctx.stroke(); } ctx.restore(); }
      G.drawObl(.9);
      ctx.save(); G.pathRings(ctx, SH.kaz); ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(70,45,15,.7)'; ctx.lineWidth = 3.2; ctx.stroke(); ctx.strokeStyle = 'rgba(255,236,190,.4)'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
    }
    function bars(x, y, h, a) {          // grey prison bars in front of a stickman
      if (a <= .01) return; ctx.save(); ctx.globalAlpha *= a; const w = h * .8, top = y - h * 1.15; ctx.lineCap = 'round';
      shadow(ctx, .15, 8, 3); ctx.strokeStyle = '#8A94A6'; ctx.lineWidth = Math.max(4, h * .045);
      for (let i = 0; i <= 5; i++) { const xx = x - w / 2 + w * i / 5; ctx.beginPath(); ctx.moveTo(xx, top); ctx.lineTo(xx, y + h * .04); ctx.stroke(); }
      ctx.lineWidth = Math.max(6, h * .06); ctx.beginPath(); ctx.moveTo(x - w / 2 - 8, top); ctx.lineTo(x + w / 2 + 8, top); ctx.moveTo(x - w / 2 - 8, y + h * .04); ctx.lineTo(x + w / 2 + 8, y + h * .04); ctx.stroke(); noShadow(ctx); ctx.restore();
    }
    // ------------------------------------------------------------ archive photos (prints with tape)
    function photo(im, cx, cy, w, h, rot, a, o = {}) {
      if (!im || a <= .01) return; const pop = o.pop ?? 1; ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy + (1 - pop) * 60); ctx.rotate(rot * Math.PI / 180); const sc = .86 + .14 * pop; ctx.scale(sc, sc);
      const b = Math.max(14, w * .035), bb = o.cap ? Math.max(b * 3.4, 54) : b;
      shadow(ctx, .45, 28, 12); ctx.fillStyle = '#F4EEE2'; ctx.fillRect(-w / 2 - b, -h / 2 - b, w + 2 * b, h + b + bb); noShadow(ctx);
      let [sx, sy, sw, sh] = o.crop || [0, 0, im.width, im.height]; const ar = w / h; if (sw / sh > ar) { const nw = sh * ar; sx += (sw - nw) / 2; sw = nw; } else { const nh = sw / ar; sy += (sh - nh) * (o.fy ?? .5); sh = nh; }
      const kb = 1 + .06 * (o.kb ?? 0); const zw = sw / kb, zh = sh / kb; sx += (sw - zw) / 2; sy += (sh - zh) / 2;
      ctx.filter = 'grayscale(1) sepia(.28) contrast(1.08)'; ctx.drawImage(im, sx, sy, zw, zh, -w / 2, -h / 2, w, h); ctx.filter = 'none';
      ctx.strokeStyle = 'rgba(40,30,20,.25)'; ctx.lineWidth = 1.5; ctx.strokeRect(-w / 2, -h / 2, w, h);
      if (o.cap) { G.font(ctx, Math.max(24, Math.round(b * 1.25)), 700, 'SR'); ctx.fillStyle = '#2B2118'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.cap, 0, h / 2 + bb * .55); }
      ctx.save(); ctx.translate(o.tx ?? -w * .28, -h / 2 - b * .4); ctx.rotate(-.18); ctx.fillStyle = 'rgba(232,220,180,.82)'; ctx.fillRect(-w * .09, -b * .9, w * .18, b * 1.8); ctx.restore();
      ctx.restore();
    }
    const PH = [
      // the square, 17 December (on «Алматыда жастар алаңға шықты»)
      ['crowd_02', TL[0] + .2, sWave + .8, .38, .56, 520, 290, -4, {}], ['crowd_03', TL[0] + .8, sWave + .8, .63, .615, 410, 290, 5, {}],
      // the newspaper of 17.12.1986 — Kolbin
      ['doc_newspaper', tPlen + .4, sNext - .05, .72, .57, 330, 363, 5, { cap: '17.12.1986', fy: 0 }],
      // the square: megaphone, placard
      ['crowd_11', sNext + .15, sTol - .1, .36, .53, 520, 280, -5, {}], ['crowd_08', sWant + .2, sTol - .1, .64, .59, 520, 252, 4, {}],
      // the trial
      ['trial_01', sDeath + .3, sKai - .05, .5, .53, 760, 400, -3, { cap: 'Сот · 1987' }],
      // portraits
      ['kairat_01', sKai + .5, sMyr - .1, .74, .37, 270, 340, 5, { cap: 'Қайрат Рысқұлбеков', fy: .3, tx: 0 }],
      ['myrzakul_01', sMyr + .5, t20 - .05, .74, .37, 270, 340, 5, { cap: 'Мырзақұл Әбдіқұлов', crop: [600, 0, 720, 1080], fy: .25, tx: 0 }],
      // memory
      ['crowd_10', sMem + .2, sCta - .15, .5, .47, 820, 440, -2, {}]];
    function photos(t) {
      for (const [k, t0, t1, x, y, w, h, r, o] of PH) { const a = win2(t, t0, t1, .3, .35); if (a <= 0) continue;
        photo(ARCH[k], W * x, H * y, w, h, r, a, { ...o, pop: easeBack(seg(t, t0, t0 + .45)), kb: seg(t, t0, t1) }); }
    }
    // ------------------------------------------------------------ sound events (played by sound.py)
    const ev = [];
    PH.forEach(q => ev.push({ t: q[1], k: 'paper', g: .7 }));
    TL.forEach((t, i) => ev.push({ t, k: 'tuk', g: i === 11 ? 1 : .8 }));
    ev.push({ t: 0.05, k: 'swell' });
    [s1 - .25, sWave - .2, sWhy - .25, sNext - .2, sTol - .25, sMar - .1, sAul - .2, sCen - .3, sNorth - .3, sWest - .15, sRes - .25, sPav - .2, sAll - .25, sDeath - .25, tSem - .2, sMyr - .2, sMem - .1].forEach(t => ev.push({ t, k: 'whoosh' }));
    ev.push({ t: TL[0] - .3, k: 'crowd', d: sWave - TL[0] + .6, g: .9 }, { t: sNext + .2, k: 'cheer', d: sTol - sNext + .3, g: .8 }, { t: sMar + .6, k: 'crowd', d: sAul - sMar, g: .7 }, { t: sQ + .3, k: 'oh', g: .6 });
    ev.push({ t: t10, k: 'ding' }, { t: tTitle, k: 'riser' }, { t: tPlen, k: 'hit' }, { t: t2500, k: 'ding' }, { t: tKolbin, k: 'paper' }, { t: tKolbin + .4, k: 'paper' }, { t: tExp, k: 'click' });
    ev.push({ t: WT('Біреуін', 'Қайрат'), k: 'impact' }, { t: t345, k: 'ding' }, { t: t20, k: 'click' }, { t: sMem, k: 'quiet', d: sCta - sMem + 1 }, { t: sCta + .2, k: 'pop' }, { t: sAll + .8, k: 'cheer', d: 3, g: .45 });
    for (let i = 0; i < 12; i++) ev.push({ t: sCta + .5 + i * .07, k: 'tick' });
    // ------------------------------------------------------------ draw
    return {
      punches, ev, pops: [], booms: [],
      cam: t => {   // Arunur 08.12: smooth moves — gaussian average of the key track over ±0.7 s, no zoom punches
        let w = 0, lon = 0, lat = 0, lz = 0, cy = 0;
        for (let k = -7; k <= 7; k++) { const d = k * .1, g = Math.exp(-(d * d) / (2 * .3 * .3)), c = camTrack(K, clamp(t + d, 0, END)); w += g; lon += g * c.lon; lat += g * c.lat; lz += g * Math.log(c.z); cy += g * (c.cy ?? .43); }
        const c0 = camTrack(K, t); return { ...c0, lon: lon / w, lat: lat / w, z: Math.exp(lz / w), cy: cy / w, rot: 0 };
      },
      draw(t) {
        const z = camZ();
        kazFill(t);
        // teaser: 11 dots blink on "Жоқ"
        if (t > tNo - .5 && t < tNo + .7) PT.forEach(([, ll], i) => { if (!i) return; const p = P(ll[0], ll[1]); const b = win2(t, tNo - .45 + i * .02, tNo + .55, .08, .25) * (.6 + .4 * Math.round((Math.sin(t * 30 + i) + 1) / 2)); dot(p[0], p[1], 10, GR, b); });
        // Moscow → Almaty
        const mA = win2(t, sWhy + .5, sNext + .6, .3, .4);
        if (mA > 0) { arrow(curve(MOS, ALM, -.18), RD, easeIO(seg(t, sWhy + .7, tPlen + 1.2)), { w: 12, a: mA }); pill(MOS, 'Мәскеу', mA, { col: RD, side: 'r', size: 40 }); pill(ALM, 'Алматы', mA, { col: INK, side: 'b', size: 38 }); }
        // wave ring from Almaty (they rose)
        if (t > sWant - .2 && t < sTol + .5) { const p = P(ALM[0], ALM[1]); for (let k = 0; k < 3; k++) { const v = (t - sWant + .2 - k * .6) / 2.6; if (v > 0 && v < 1) ring(p[0], p[1], 60 + easeOut(v) * 1300, GR, (1 - v) * .75); } }
        // Irtysh highlight
        const ir = win2(t, TL[10] - .6, sWest + .4, .4, .4);
        if (ir > 0) { ctx.save(); ctx.globalAlpha = ir; ctx.lineCap = ctx.lineJoin = 'round'; for (const r of SH.rivers) if (/Irtysh|Ertis|Ertix/.test(r.n)) { ctx.beginPath(); r.p.forEach((q, i) => { const p = P(q[0], q[1]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; ctx.stroke(); ctx.strokeStyle = '#7CC6E6'; ctx.lineWidth = 8; ctx.stroke(); } ctx.restore();
          pill([75.6, 53.6], 'Ертіс', ir, { col: '#7CC6E6', side: 'l', size: 30 }); }
        // network lines
        const nA = win2(t, sAll + .6, sDeath + .4, .3, .4);
        if (nA > 0) NET.forEach(([a, b], k) => arrow(curve(PT[a][1], PT[b][1], .1), GR, easeIO(seg(t, sAll + .6 + k * .12, sAll + 1.8 + k * .12)), { w: 8, head: false, a: nA }));
        // points: lit from their word on; stay on in the wide shots
        const memA = win2(t, sMem + .3, END + 1, .8, .1);
        PT.forEach(([nm, ll], i) => {
          const on = t >= TL[i] - .05; if (!on) return;
          const closeOn = i === 0 ? win2(t, TL[0] - .3, sWave + 1.2, .2, .4) + win2(t, sNext + .4, sTol + .9, .3, .4) : i === 3 ? win2(t, TL[3] - .1, sAul + .6, .2, .4) : i === 10 ? win2(t, TL[10] - .1, sWest + .7, .2, .4) + win2(t, sPav - .1, sAll + .9, .3, .4) : win2(t, TL[i] - .1, (i < 4 ? sMar : i < 6 ? sCen : i < 11 ? sWest : sRes) + .7, .2, .4);
          light(i, t, 1, t > sMem);
          // name pills: while close; in the wide result shots small
          const side = ({ 1: 'b', 2: 'l', 3: 'r', 4: 'l', 5: 'r', 6: 'r', 7: 'b', 8: 'l', 9: 'l', 10: 'r', 11: 'b' })[i] || 'b';
          const pa = Math.min(1, closeOn + (i === 4 || i === 5 ? 0 : win2(t, sRes + .9, sPav, .3, .3) + win2(t, sAll + .9, sDeath, .3, .3)));
          if (i) pill(ll, nm, pa, { col: GR, side, size: z > 100 ? 38 : 30 });
          if (i === 1) subPill(ll, 'қазір Тараз', win2(t, TL[1] + .3, sZhet + .3, .3, .3), 'b', 70);
          if (i === 4 || i === 5) subPill(ll, 'ауыл', win2(t, TL[i] + .3, sCen + .4, .3, .3), side === 'r' ? 'r' : 'b', side === 'r' ? 20 : 66);
          // stickmen at the point
          if (i === 0) { group(ll, SQ, 300, t, win2(t, TL[0] - .3, sWave + 1.6, .1, .5) + win2(t, sNext + .3, sTol + 1, .3, .5)); }
          else if (i !== 3 || t < sMar - .3 || t > sAul + .8) group(ll, GRP[i], GZ[i], t, closeOn * (i === 10 && t > sPav - .3 ? 0 : 1));
          // tiny groups for the wide shots
          const tA = win2(t, sRes + .8, sPav, .4, .3) + win2(t, sAll + .5, sDeath, .4, .3) + memA;
          if (tA > 0) group(ll, TINY[i], z, t, Math.min(1, tA), { still: t > sMem });
        });
        // Almaty pill on the square
        pill([ALM[0], ALM[1] + .5], 'Алматы · 1986', win2(t, TL[0] + .2, sWave + .4, .3, .3), { col: GR, side: 't', size: 40 });
        // Maria Rysbekova
        const mA2 = win2(t, sMar + .1, sAul + .5, .3, .5);
        if (mA2 > 0) {
          group(MAR, MARC, 300, t, mA2);
          const p = P(MAR[0], MAR[1]), hs = clamp(Math.pow(z / 300, .5), .3, 1.5);
          stick(p[0], p[1] + 10, 215 * hs, { girl: true, pose: t > sQ ? 'wave' : 'wave', t, a: mA2, name: 'Мария Рысбекова', pop: popK(t, sMar + .15), dir: 1 });
        }
        // Pavlodar: two students writing leaflets, a red hand points them out
        const pv = win2(t, sPav + .6, sAll + .8, .3, .5);
        if (pv > 0) {
          const ll = PT[10][1], p = P(ll[0], ll[1]), hs = clamp(Math.pow(z / 290, .5), .3, 1.5) * 1.3;
          const walk = easeIO(seg(t, tExp + .6, tExp + 2.6)), gx = lerp(0, 220, walk) * hs;
          // table
          ctx.save(); ctx.globalAlpha = pv * (1 - seg(t, tExp + .4, tExp + 1)); ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 6 * hs;
          shadow(ctx, .15, 10, 4); rr(ctx, p[0] - 120 * hs, p[1] - 62 * hs, 240 * hs, 16 * hs, 6); ctx.fillStyle = '#fff'; ctx.fill(); noShadow(ctx); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(p[0] - 100 * hs, p[1] - 46 * hs); ctx.lineTo(p[0] - 100 * hs, p[1]); ctx.moveTo(p[0] + 100 * hs, p[1] - 46 * hs); ctx.lineTo(p[0] + 100 * hs, p[1]); ctx.stroke(); ctx.restore();
          const pose = t < tExp + .6 ? 'write' : 'walk';
          stick(p[0] - 60 * hs + gx, p[1] - 8 * hs, 150 * hs, { girl: true, pose, t, ph: 0, a: pv * (1 - seg(t, tExp + 2.2, tExp + 2.8)), dir: 1 });
          stick(p[0] + 60 * hs + gx, p[1] - 8 * hs, 150 * hs, { girl: true, pose, t, ph: 1.7, a: pv * (1 - seg(t, tExp + 2.3, tExp + 2.9)), dir: pose === 'walk' ? 1 : -1 });
          // door
          const dA = pv * win2(t, tExp - .3, sAll + .4, .3, .3); if (dA > 0) { ctx.save(); ctx.globalAlpha = dA; const dx = p[0] + 250 * hs, dy = p[1]; shadow(ctx, .18, 10, 4); rr(ctx, dx - 40 * hs, dy - 170 * hs, 80 * hs, 170 * hs, 8); ctx.fillStyle = '#EDE3CF'; ctx.fill(); noShadow(ctx); ctx.strokeStyle = INK; ctx.lineWidth = 5 * hs; ctx.stroke(); ctx.beginPath(); ctx.arc(dx + 22 * hs, dy - 85 * hs, 6 * hs, 0, 7); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); }
          // the red official points to the door
          stick(p[0] - 250 * hs, p[1] + 20 * hs, 160 * hs, { col: RD, pose: 'point', t, dir: 1, a: pv * win2(t, tExp - .2, sAll + .3, .3, .3), pop: popK(t, tExp - .2) });
          // leaflets fly over the city
          for (let k = 0; k < 9; k++) { const t0 = tKolbin - .4 + k * .22, u = seg(t, t0, t0 + 2.4); if (u <= 0 || u >= 1) continue; const an = -1.9 + k * .42 + noise1(k * 3) * .3;
            const x = p[0] + Math.cos(an) * u * 520 * hs, y = p[1] - 70 * hs + Math.sin(an) * u * 520 * hs - Math.sin(u * 3.14) * 120 * hs; ctx.save(); ctx.globalAlpha = pv * (1 - ease(seg(u, .7, 1))); ctx.translate(x, y); ctx.rotate(Math.sin(t * 5 + k) * .5);
            shadow(ctx, .15, 6, 2); rr(ctx, -54 * hs, -34 * hs, 108 * hs, 68 * hs, 6); ctx.fillStyle = '#fff'; ctx.fill(); noShadow(ctx); ctx.strokeStyle = '#C9CED6'; ctx.lineWidth = 2; ctx.stroke();
            font(ctx, 17 * hs, 900, 'IT'); ctx.fillStyle = RD; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Колбин', 0, -8 * hs); ctx.fillText('кетсін!', 0, 14 * hs); ctx.restore(); }
          pill([ll[0], ll[1] - .25], '03.1987 · институттан шығарылды', win2(t, tExp + .3, sAll + .4, .3, .3), { col: RD, side: 'b', size: 30, edge: RD });
        }
        // Kairat Ryskulbekov / Myrzakul Abdikulov
        const hsA = clamp(Math.pow(z / 260, .5), .3, 1.5);
        const kA = win2(t, sKai + .3, sMyr + .3, .3, .5) * (1 - .8 * seg(t, tDied, tDied + 1.8));
        if (kA > 0) { const p = P(ALM[0] - .03, ALM[1]); stick(p[0], p[1], 210 * hsA, { pose: 'stand', t, a: kA, pop: popK(t, sKai + .3) }); bars(p[0], p[1], 210 * hsA, kA * ap(t, sKai + .6, .4)); }
        const sA = win2(t, tSem - .4, sMyr + .5, .3, .5);
        if (sA > 0) { arrow(curve(ALM, SEM, .1), C.nb, easeIO(seg(t, tSem - .3, tSem + 1.2)), { w: 7, dash: [14, 10], head: false, a: sA }); pill(SEM, 'Семей', sA, { col: C.nb, side: 'l', size: 36 }); pill([SEM[0] + .2, SEM[1] - .9], '1988', win2(t, tDied - .3, sMyr + .4, .3, .3), { col: YE, side: 'r', size: 40, edge: YE }); }
        const yA = win2(t, sMyr + .5, sMem + .6, .35, .6);
        if (yA > 0) { const p = P(ALM[0] + .02, ALM[1]); const light2 = seg(t, t20 + .3, t20 + 1.3); stick(p[0], p[1], 210 * hsA, { pose: t > t20 + .6 ? 'raise' : 'stand', t, a: yA, pop: popK(t, sMyr + .6) }); bars(p[0], p[1], 210 * hsA, yA * (1 - .65 * light2)); }
      },
      over(t) {
        photos(t);
        // hook title: «ТЕК АЛМАТЫДА БОЛДЫ МА?» — on «Жоқ» the ? turns into a red cross
        const hA = 0;
        if (hA > 0) {
          const y = H * .25, sh = t > tNo && t < tNo + .35 ? Math.sin(t * 90) * 10 * (1 - seg(t, tNo, tNo + .35)) : 0;
          ctx.save(); ctx.globalAlpha = hA; const k = .8 + .2 * easeBack(hA); ctx.translate(W / 2 + sh, y); ctx.scale(k, k);
          G.title3d('ТЕК АЛМАТЫДА', 0, -60, 96); G.title3d('БОЛДЫ МА', -60, 60, 96);
          const no = t > tNo; font(ctx, 96, 700, 'SR'); const bx = ctx.measureText('БОЛДЫ МА').width / 2 - 60 + 70;
          if (!no) G.title3d('?', bx, 60, 120, '#F6D365');
          else { const u = easeOut(seg(t, tNo, tNo + .2)); ctx.lineCap = 'round'; for (const [c, wd] of [['rgba(40,10,10,.5)', 26], [PRED, 18]]) { ctx.strokeStyle = c; ctx.lineWidth = wd; ctx.beginPath(); ctx.moveTo(bx - 34, 26); ctx.lineTo(bx - 34 + 68 * u, 26 + 68 * u); ctx.moveTo(bx + 34, 26); ctx.lineTo(bx + 34 - 68 * u, 26 + 68 * u); ctx.stroke(); } }
          ctx.restore();
        }
        counter('10+', W / 2, H * .2, win2(t, t10, tTitle, .25, .3), { size: 130, sub: 'жерде' });
        // title: ЖЕЛТОҚСАНҒА 40 ЖЫЛ · ТОЛҚЫН · 17–25.12.1986
        const tA = win2(t, tTitle, sWhy + .2, .35, .35);
        if (tA > 0) { const y = H * .24; ctx.save(); ctx.globalAlpha = tA; const k = .85 + .15 * easeBack(seg(t, tTitle, tTitle + .5)); ctx.translate(W / 2, y); ctx.scale(k, k);
          G.slabel(0, -120, 'ЖЕЛТОҚСАНҒА 40 ЖЫЛ', 38, { ls: .12 }); G.title3d('ТОЛҚЫН', 0, 0, 150);
          ctx.globalAlpha = tA * ap(t, tTitle + .45, .4); G.title3d('17–25.12.1986', 0, 125, 70, '#F6D365'); ctx.restore(); }
        // the plenum
        const pl = win2(t, tPlen + .5, sNext + .3, .3, .3);
        if (pl > 0) { textCard([[['16-желтоқсан', RD], ['· Пленум', INK]], [['18 минут', C.grey2]]], H * .22, pl, { size: 60, bar: RD }); }
        textCard([[['«Қазақстанды қазақ', INK]], [['азаматы', GR], ['басқарсын»', INK]]], H * .21, win2(t, sWant + .5, sTol - .05, .3, .3), { size: 64, bar: GR });
        // Maria's words
        const qA = win2(t, sQ + .1, sAul + .1, .3, .3);
        if (qA > 0) { textCard([[['«Қазақ жастары', INK]], [['таяқ жеп', RD], ['жатқанда,', INK]], [['біз бекер қарап', INK]], [['отырмайық»', GR]]], H * .165, qA, { size: 56, bar: GR });
          // bubble tail to Maria
          const p = P(MAR[0], MAR[1]); ctx.save(); ctx.globalAlpha = qA; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(W / 2 - 40, H * .165 + 180); ctx.lineTo(W / 2 + 40, H * .165 + 180); ctx.lineTo(clamp(p[0], 200, W - 200), Math.min(p[1] - 330, H * .165 + 290)); ctx.closePath(); ctx.fill(); ctx.restore(); }
        counter('~2 500', W / 2, H * .2, win2(t, t2500, sPav, .25, .3), { size: 124, sub: 'облыстарда · бағалау' });
        textCard([[['«саяси қырағылықты', RD]], [['жоғалтқан»', RD]]], H * .21, win2(t, sWhy2 + .3, sAll, .3, .3), { size: 64, bar: RD });
        // 345 days
        const dA = win2(t, t345, sMem, .25, .3);
        if (dA > 0) { const n = Math.round(345 * easeOut(seg(t, t345, t345 + 1.4))); counter(`${n} күн`, W / 2, H * .19, dA, { size: 116 }); }
        textCard([[['ату жазасы', RD], ['→', INK], ['20 жыл', INK]]], H * .3, win2(t, t20 + .2, sMem, .3, .3), { size: 56 });
      },
      top(t) {
        // CTA: the 12 points fly from the map into the link (a new ending)
        const a = ap(t, sCta - .15, .45); if (a <= 0) return;
        const y = H * .36;
        ctx.save(); ctx.globalAlpha = a * .35; ctx.fillStyle = '#1d2a33'; ctx.fillRect(0, 0, W, H); ctx.restore();
        ctx.save(); ctx.globalAlpha = a; const k = .86 + .14 * easeBack(a); ctx.translate(W / 2, y); ctx.scale(k, k);
        ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12; rr(ctx, -420, -270, 840, 540, 24); ctx.fillStyle = '#EADBB8'; ctx.fill(); noShadow(ctx); ctx.strokeStyle = '#B89A66'; ctx.lineWidth = 4; ctx.stroke();
        const LG = G.LOGO_BIG; if (LG) ctx.drawImage(LG, -LG.width * .36, -240, LG.width * .72, LG.height * .72);
        ctx.textAlign = 'center'; ctx.fillStyle = '#2B2118'; font(ctx, 54, 700, 'SR'); ctx.fillText('Профиль шапкасындағы', 0, 70);
        const w2 = 340; rr(ctx, -w2 / 2, 100, w2, 96, 48); ctx.fillStyle = GR; ctx.fill(); ctx.fillStyle = '#fff'; font(ctx, 54, 900, 'IT'); ctx.fillText('сілтеме', 34, 166);
        ctx.save(); ctx.translate(-w2 / 2 + 58, 148); ctx.rotate(-.75); ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; rr(ctx, -22, -10, 24, 20, 10); ctx.stroke(); rr(ctx, -2, -10, 24, 20, 10); ctx.stroke(); ctx.restore();
        ctx.restore();
        // dots
        const tgt = [W / 2 - 170 * k + 58, y + 148 * k];
        PT.forEach(([, ll], i) => { const t0 = sCta + .35 + i * .07, u = easeIO(seg(t, t0, t0 + .8)); if (u <= 0) return; const p0 = P(ll[0], ll[1]);
          const an = i / 12 * 6.283 + t * 1.2, R = 74 * k, end = [tgt[0] + Math.cos(an) * R, tgt[1] + Math.sin(an) * R * .9];
          const x = lerp(p0[0], end[0], u), yy = lerp(p0[1], end[1], u) - Math.sin(u * 3.14) * 160; dot(x, yy, 10 - 3 * u, GR, 1); });
      },
    };
  },
};
