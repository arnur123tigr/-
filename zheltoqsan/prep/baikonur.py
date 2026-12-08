# Baikonur is Kazakhstan (project rule): drop the Baikonur hole from SH.kaz / KAZ and the separate KAB entity.
import json
S = json.load(open('shapes.json'))
area = lambda r: sum(r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1] for i in range(len(r) - 1)) / 2
def is_bk(r):
    xs = [p[0] for p in r]; ys = [p[1] for p in r]
    return 62.4 < min(xs) and max(xs) < 64.5 and 45.2 < min(ys) and max(ys) < 46.8
outer = area(S['kaz'][0])
S['kaz'] = [r for r in S['kaz'] if not (is_bk(r) and area(r) * outer < 0)]
S['countries'] = [c for c in S['countries'] if c['a'] != 'KAB']
for c in S['countries']:
    if c['a'] == 'KAZ': c['r'] = [r for r in c['r'] if not is_bk(r)]
n = 0
if 'obl' in S:
    keep = []
    for l in S['obl']:
        if is_bk(l + [l[0]]): n += 1; continue
        keep.append(l)
    S['obl'] = keep
json.dump(S, open('shapes.json', 'w'), separators=(',', ':'))
print('kaz rings', len(S['kaz']), 'obl lines dropped', n)
