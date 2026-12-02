KK = LANG == 'kk'
w = lambda i, a, b: WT(i, a if KK else b)
X += [(.4, 'clock', .1), (S(8) + .2, 'debris', .25), (S(10) - .1, 'boom', .2), (w(11, 1, 2), 'pop', .2), (w(11, 2, 3), 'pop', .2), (w(11, 3, 4), 'pop', .2),
      (w(12, 2, 3), 'rush', .2), (S(16) + .2, 'whoosh', .2), (w(16, 5, 6), 'chime', .16), (w(16, 5, 6), 'shimmer', .2), (S(19), 'whoosh', .2), (WT(19, 3), 'chime', .14),
      (S(20) - .2, 'whoosh', .18), (WT(20, 2), 'chime', .14), (S(21) + .1, 'shimmer', .22), (S(21) + 1.2, 'shimmer', .18), (S(22), 'whoosh', .22),
      (WT(24, 0), 'riser', .12), (w(27, 3, 6), 'shimmer', .22), (w(27, 3, 6), 'chime', .14), (S(28) - .1, 'boom', .2), (S(IX['teaser'] + 1), 'rumble', .2)]
