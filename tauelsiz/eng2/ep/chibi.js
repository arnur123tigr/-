// photo scenes (bg) and chibi figures standing at the bottom of the frame (fg)
// spec.bg: [key, t0, t1, opts]   spec.fg: [key, t0, t1, x, height, opts]
export function chibi(G, spec) {
  const { win2 } = G;
  return {
    bg(T) { for (const [key, t0, t1, o = {}] of spec.bg || []) { const k = win2(T, t0, t1, .45, .45); if (k > 0) G.sceneBg(key, k, T, t0, { dur: t1 - t0 + 1, ...o }); } },
    fg(T) { for (const [key, t0, t1, x, h, o = {}] of spec.fg || []) { const k = win2(T, t0, t1, .4, .3); if (k > 0) G.sprite(key, x, o.y ?? 1895, h, k, { T, bob: 1, ph: x * .013, flip: o.flip }); } },
  };
}
