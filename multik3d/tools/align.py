# python3 align.py txt whisper.json out.json LEAD -> [[s,e,word],...] script words with times
import json, re, sys, difflib
txt, wj, out, lead = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
SW = [w for w in open(txt).read().split() if re.search(r'\w', w)]
W = json.load(open(wj))
norm = lambda w: re.sub(r'[^\w]', '', w.lower())
a = [norm(w) for w in SW]; b = [norm(x[2]) for x in W]
sm = difflib.SequenceMatcher(None, a, b, autojunk=False); T = [None] * len(a)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == 'equal':
        for k in range(i2 - i1): T[i1 + k] = (W[j1 + k][0], W[j1 + k][1])
    elif tag == 'replace':
        s0, e0 = W[j1][0], W[j2 - 1][1]; L = [max(1, len(a[k])) for k in range(i1, i2)]; tot = sum(L); acc = 0
        for k in range(i1, i2): T[k] = (s0 + (e0 - s0) * acc / tot, s0 + (e0 - s0) * (acc + L[k - i1]) / tot); acc += L[k - i1]
for k in range(len(T)):
    if T[k] is None:
        p = next((T[j][1] for j in range(k - 1, -1, -1) if T[j]), 0.0); q = next((T[j][0] for j in range(k + 1, len(T)) if T[j]), p + .4); T[k] = (p, max(p + .05, q))
R = [[round(t[0] + lead, 3), round(t[1] + lead, 3), re.sub(r'[«»—]', '', w)] for t, w in zip(T, SW)]
json.dump(R, open(out, 'w'), ensure_ascii=False); print(len(R), R[:3], R[-2:])
