w = lambda i, a, b: WT(i, a if LANG == 'kk' else b)
X += [(.3, 'whoosh', .2), (w(2, 4, 5), 'pop', .2), (w(2, 5, 6), 'pop', .2), (w(2, 6, 8), 'pop', .2), (S(7), 'rumble', .2), (S(9) + .2, 'rush', .15),
      (WT(10, 0), 'pop', .2), (WT(10, 1), 'pop', .2), (WT(10, 2), 'pop', .2),
      (WT(16, 1), 'chime', .14), (w(17, 2, 1), 'pop', .2), (w(17, 3, 2), 'pop', .2), (w(17, 4, 3), 'pop', .2)]
X += [(S(18) + .2 + i * .35, 'tick', .1) for i in range(9)]
X += [(WT(20, 3), 'boom', .25), (WT(20, 3), 'shimmer', .2), (WT(22, 2), 'chime', .14), (WT(25, 2), 'crack', .25), (S(26), 'whoosh', .18), (S(29) - .1, 'boom', .22)]
