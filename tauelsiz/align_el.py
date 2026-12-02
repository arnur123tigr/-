# python3 align_el.py EP -> eng2/vo/epN_ru.{wav,json} from ElevenLabs take + whisper words (eng2/vo_el)
import json, re, sys, subprocess, difflib
EP = sys.argv[1]
text = open(f'txt/ep{EP}_ru.txt').read().strip()
sents = [s for s in re.split(r'(?<=[.!?])\s+', text) if s]
W = json.load(open(f'eng2/vo_el/w{EP}.json'))            # [s, e, word]
norm = lambda w: re.sub(r'[^\wё]', '', w.lower().replace('ё', 'е'))
NUM = {'18': 'восемнадцать', '16': 'шестнадцатого', '17': 'семнадцатое'}
# script display words
SW = []                                               # (sentence idx, display word)
for i, s in enumerate(sents):
    for w in s.split():
        if re.search(r'\w', w): SW.append([i, w])
        elif SW: SW[-1][1] += ' ' + w
a = [norm(w) for _, w in SW]; b = [norm(x[2]) for x in W]
sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
T = [None] * len(a)
for blk in sm.get_matching_blocks():
    for k in range(blk.size): T[blk.a + k] = (W[blk.b + k][0], W[blk.b + k][1])
# partial matches: replace/insert blocks -> spread whisper time span over script words
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag in ('replace',) and j2 > j1:
        s0, e0 = W[j1][0], W[j2 - 1][1]; n = i2 - i1
        L = [max(1, len(a[k])) for k in range(i1, i2)]; tot = sum(L); acc = 0
        for k in range(i1, i2):
            T[k] = (s0 + (e0 - s0) * acc / tot, s0 + (e0 - s0) * (acc + L[k - i1]) / tot); acc += L[k - i1]
# fill remaining gaps by interpolation
for k in range(len(T)):
    if T[k] is None:
        p = next((T[j][1] for j in range(k - 1, -1, -1) if T[j]), 0.0)
        q = next((T[j][0] for j in range(k + 1, len(T)) if T[j]), p + .4)
        T[k] = (p, max(p + .05, q))
matched = sum(1 for blk in sm.get_matching_blocks() for _ in range(blk.size))
# insert 2.5 s pause after the 'Покажу на карте' sentence
mi = next(i for i, s in enumerate(sents) if 'Покажу на карте' in s)
cut = max(e for (i, _), (s, e) in zip(SW, T) if i == mi) + .12
LEAD, GAP = .25, 2.5
sh = lambda t: LEAD + t + (GAP if t > cut else 0)
segs = []
for i, s in enumerate(sents):
    ws = [{'w': w, 's': round(sh(t[0]), 3), 'e': round(sh(t[1]), 3)} for (j, w), t in zip(SW, T) if j == i]
    segs.append({'i': i, 'text': s, 's': ws[0]['s'], 'e': ws[-1]['e'], 'words': ws})
src = f'eng2/vo_el/ep{EP}.mp3'
flt = (f"[0:a]atrim=0:{cut},asetpts=N/SR/TB[a];[0:a]atrim={cut},asetpts=N/SR/TB[b];"
       f"anullsrc=r=44100:cl=mono,atrim=0:{GAP}[g];anullsrc=r=44100:cl=mono,atrim=0:{LEAD}[l];"
       f"[l][a][g][b]concat=n=4:v=0:a=1,highpass=f=60,loudnorm=I=-16:TP=-1.5:LRA=9[o]")
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-filter_complex', flt, '-map', '[o]', '-ac', '1', '-ar', '48000', f'eng2/vo/ep{EP}_ru.wav'], check=True)
json.dump({'segs': segs, 'dur': round(segs[-1]['e'] + 1.0, 3)}, open(f'eng2/vo/ep{EP}_ru.json', 'w'), ensure_ascii=False, indent=0)
print(EP, 'sents', len(sents), 'words', len(a), 'matched', matched, 'end', segs[-1]['e'])
