"""beats_spec.txt + words_ru.json + segs.json -> beats.json. Spec line `name word [n]` = start of the n-th word starting with `word` after the previous beat.
Also L0..Ln = start of each script line, E0..En = its end (from tts segs), cta/link and vend."""
import json, re
W = json.load(open('words_ru.json')); SG = json.load(open('segs.json'))
norm = lambda s: re.sub(r'[^а-яёa-z0-9]', '', s.lower().replace('ё', 'е'))
B = {}; i = 0
lines = [l.split() for l in open('beats_spec.txt') if l.strip() and not l.startswith('#')] + [['cta', 'хочешь'], ['link', 'переходи']]
for parts in lines:
    name, w = parts[0], norm(parts[1]); n = int(parts[2]) if len(parts) > 2 else 1
    j = i
    while j < len(W):
        if norm(W[j][2]).startswith(w):
            n -= 1
            if n == 0: break
        j += 1
    if j >= len(W): raise SystemExit(f'beat {name}: word {w} not found after index {i}')
    B[name] = W[j][0]; i = j + 1
for k, (a, b, g) in enumerate(SG): B[f'L{k}'] = a; B[f'E{k}'] = b
B['vend'] = W[-1][1]
json.dump({'ru': B}, open('beats.json', 'w'), indent=0); print(len(B), 'beats; vend', B['vend'])
