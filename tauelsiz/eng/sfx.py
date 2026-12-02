"""Sound for a «ГЕОГРАФИЯ ҰБТ» episode: synth effects + music bed, timed from vo/ep<N>_<lang>.json (the same marks the picture uses).
Usage: python3 sfx.py EP LANG  -> sfx_<EP>_<LANG>.wav, music_<EP>_<LANG>.wav"""
import json, re, sys
import numpy as np
sys.argv += [] ; EP, LANG = sys.argv[1], sys.argv[2]
exec(open('sfxlib.py').read())
V = json.load(open(f'vo/ep{EP}_{LANG}.json')); SG = V['segs']; NS = len(SG)
S = lambda i: SG[max(0, min(NS - 1, i))]['s']; E = lambda i: SG[max(0, min(NS - 1, i))]['e']
def find(p): return next((i for i, s in enumerate(SG) if re.search(p, s['text'])), -1)
IX = dict(ubt=find(r'ҰБТ-да жиі|на ЕНТ\.'), map=find(r'Картадан|Покажу на карте'), btw=find(r'^(Айтпақшы|Кстати)\.$'), word=-1, how=-1,
          rem=find(r'есте сақта\.$|^ЕНТ: запомни'), next=find(r'(?i)келесі бөлімде|следующей части'), fin=NS - 1)
HEADW = ['Себебі', 'Алаң', 'Нәтиже', 'Егемендік шеруі', 'Тану', 'Таңдау', 'Келіссөз', 'Причина', 'Площадь', 'Итог', 'Парад суверенитетов', 'Признание', 'Выбор', 'Переговоры']
HEADS = [i for i, g in enumerate(SG) if g['text'].rstrip('.') in HEADW]
if EP == '4': HEADS.append(find(r'Лиссабон\.$'))
TEASER = {'1': 2}.get(EP, 3); IX['teaser'] = IX['next'] - TEASER + 1
END0 = E(IX['fin']) + .5; DUR = END0 + 2.0
s = np.zeros(int(SR * (DUR + 1)))
add(s, .05, boom(44, 2.0, 2.0), .3); add(s, .15, sub(70, 32, 1.2), .2); add(s, .1, whoosh(1.0, 220, 2200), .2)
add(s, S(IX['ubt']) - .1, pop(), .25)
add(s, E(IX['map']) + .2, boom(55, 1.6, 2.2), .3); add(s, E(IX['map']) + .05, whoosh(1.2, 220, 2400), .22)
for h in HEADS: add(s, S(h) - .05, drum(80, .5, 8), .25); add(s, S(h) - .1, whoosh(1.1, 220, 2400), .18)
add(s, S(IX['btw']), pop(), .3); add(s, S(IX['btw'] + 1), whoosh(.5, 300, 2600), .2)
for i in range(10): add(s, S(IX['btw'] + 1) + .2 + i * .12, tap(), .1)
if IX['word'] >= 0: add(s, S(IX['word']), pop(), .28); add(s, S(IX['word'] + 1), chime(1047, 1.2), .12)
add(s, S(IX['rem']), boom(55, 1.2), .22)
for i in range(IX['rem'] + 1, IX['teaser']): add(s, S(i) - .1, pop(), .24)
add(s, S(IX['teaser']), riser(1.6, 150, 1000), .1); add(s, S(IX['next']) - .3, boom(46, 1.6, 2.2), .3); add(s, S(IX['teaser'] + 1) - .2, whoosh(1.4, 200, 2000), .2)
add(s, S(IX['fin']), pop(), .25); add(s, S(IX['fin']) + .2, whoosh(.6, 300, 2600), .25)
add(s, END0 - .2, whoosh(.6, 240, 2200), .25); add(s, END0 + .05, boom(52, 1.6, 2.6), .3)
for i, f in enumerate((587, 880, 1175)): add(s, END0 + .3 + i * .07, chime(f, 1.5), .14)
WT = lambda i, j: SG[i]['words'][max(0, min(j if j >= 0 else len(SG[i]['words']) + j, len(SG[i]['words']) - 1))]['s']
X = []
if __import__('os').path.exists(f'ep/ep{EP}_sfx.py'): exec(open(f'ep/ep{EP}_sfx.py').read())
for t, kind, g in X:
    add(s, t, {'whoosh': lambda: whoosh(1.0, 220, 2400), 'pop': pop, 'boom': lambda: boom(50, 1.4, 2.4), 'chime': lambda: chime(1319, 1.2), 'crack': crack, 'stamp': stamp,
               'tick': tick, 'crowd': lambda: crowd(4.0), 'bell': lambda: bell(196, 4.0), 'shimmer': lambda: shimmer(1.2), 'riser': lambda: riser(1.6, 180, 1400),
               'rumble': lambda: rumble(1.6), 'rush': lambda: rush(.8), 'heart': lambda: heart(3.0), 'clock': lambda: clock(3.0), 'shot': shot, 'debris': lambda: debris(1.4)}[kind](), g)
write(f'sfx_{EP}_{LANG}.wav', norm(s) * .9)
# music: calm, curious, minor -> major at the end
Am, F, C, G, Dm, Em = [57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62], [50, 53, 57], [52, 55, 59]
mu = np.zeros(int(SR * (DUR + 1)))
exec(open('musiclib.py').read())
marks = sorted(set([0, E(IX['map']), S(IX['btw']), S(IX['btw'] + 2), S(IX['rem']), S(IX['teaser']), DUR]))
progs = [[Am, F], [Am, F, C, G], [F, C, G, Am], [Am, F, C, G], [Dm, Am, F, G], [F, C, G, C], [F, C, G, C]]
for i in range(len(marks) - 1):
    part(marks[i], marks[i + 1], progs[min(i, len(progs) - 1)], pads=.13 + .01 * i, low=.2, dombra=.06 if i else 0, toms=.08 if i in (1, 3) else 0, bright=.55 + .05 * i)
write(f'music_{EP}_{LANG}.wav', norm(mu * np.minimum(1, np.arange(len(mu)) / (SR * .6))) * .9)
print(EP, LANG, 'sfx + music', round(DUR, 2))
