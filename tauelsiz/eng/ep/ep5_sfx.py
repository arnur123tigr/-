X += [(.3, 'clock', .1), (S(2) + .2, 'whoosh', .18), (S(2) + 1.8, 'pop', .2)]
X += [(S(7) + .3 + i * .35, 'pop', .18) for i in range(5)]
X += [(S(8), 'rush', .15), (S(10) + .3, 'stamp', .2), (S(15), 'whoosh', .2), (S(16) + .3, 'tick', .12), (S(18) + .2, 'shimmer', .2), (S(19) - .1, 'boom', .2),
      (S(20) + .2, 'whoosh', .22), (S(22), 'shimmer', .2)]
X += [(S(24) + .4 + i * .25, 'tick', .08) for i in range(8)]
X += [(S(27) - .1, 'boom', .22), (S(27), 'chime', .14)]
