# usage: python3 el_split.py EP LANG take.mp3 -> eng/vo/epN_lang.wav + .json
# Paid ElevenLabs take (one file for the whole episode) cut into sentences at pauses, then the same gaps/timings as tts.py.
import json, re, subprocess, sys, os, wave
EP, LANG, TAKE = sys.argv[1], sys.argv[2], sys.argv[3]
SR = 24000; LEAD = 2.0
text = open(f'txt/ep{EP}_{LANG}.txt').read().strip()
sents = [s for s in re.split(r'(?<=[.!?])\s+', text) if s]
HEAD = {'kk': ('Себебі.', 'Күрес.', 'Нәтиже.'), 'ru': ('Причина.', 'Борьба.', 'Итог.')}[LANG]
title_after = next(i for i, s in enumerate(sents) if s in HEAD) - 1
def vowels(w): return max(1, len(re.findall(r'[аәеёиоөуұүыіэюяaeiou]', w.lower())))
tmp = f'/tmp/t500_el_{EP}_{LANG}'; os.makedirs(tmp, exist_ok=True)
def dur(p):
    with wave.open(p) as w: return w.getnframes()/w.getframerate()
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',TAKE,'-ar',str(SR),'-ac','1',f'{tmp}/take.wav'],check=True)
TD = dur(f'{tmp}/take.wav')
r = subprocess.run(['ffmpeg','-i',f'{tmp}/take.wav','-af','silencedetect=noise=-36dB:d=0.16','-f','null','-'],capture_output=True,text=True).stderr
ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', r)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r)]
sil = [(a, b) for a, b in zip(ss, se) if a > 0.05 and b < TD - 0.05]
# align my sentences to the take via local whisper word times (words.py): char-level matching, then snap to the gap between words
import difflib
WJ = TAKE.rsplit('.', 1)[0] + '.words.json'
if not os.path.exists(WJ): subprocess.run(['python3', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'words.py'), TAKE, LANG, WJ, f'txt/ep{EP}_{LANG}.txt'], check=True)
WS = json.load(open(WJ))
lt = lambda x: re.sub(r'[^\w]', '', x.lower()).replace('_', '')
tc, tt = [], []
for k, (a0, a1, w0) in enumerate(WS):
    q = lt(w0)
    for j, ch in enumerate(q): tc.append(ch); tt.append((k, j / max(1, len(q))))
mc, mb = [], []
for s0 in sents:
    mc += list(lt(s0)); mb.append(len(mc))
sm = difflib.SequenceMatcher(None, mc, tc, autojunk=False); blocks = sm.get_matching_blocks()
import numpy as np
mt = [None] * len(mc)                       # time of each of my chars where it matches the transcript
for bl in blocks:
    if bl.size < 4: continue
    for d in range(bl.size):
        k, f = tt[bl.b + d]; mt[bl.a + d] = WS[k][0] + f * (WS[k][1] - WS[k][0])
known = [i for i, v in enumerate(mt) if v is not None]
mtf = np.interp(range(len(mc)), known, [mt[i] for i in known])
r = subprocess.run(['ffmpeg','-i',f'{tmp}/take.wav','-af','silencedetect=noise=-38dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
SS = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', r)]; SE = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r)]
sil = [(x, y) for x, y in zip(SS, SE) if x > .05]
cuts = []; last = 0
for i in mb[:-1]:
    t1, t2 = mtf[i - 1], mtf[min(i, len(mc) - 1)]; tb = (t1 + t2) / 2
    cand = [c for c in sil if c[0] >= last - .01 and abs((c[0] + c[1]) / 2 - tb) < .8]
    if cand: c = min(cand, key=lambda c: abs((c[0] + c[1]) / 2 - tb) - .5 * min(c[1] - c[0], .6))
    else: c = (max(last, tb - .03), max(last, tb + .03))
    cuts.append(c); last = c[1]
sp0 = max(0, WS[0][0] - .05); sp1 = min(TD, WS[-1][1] + .25)
bounds = [sp0] + [x for c in cuts for x in c] + [sp1]
chunks = [(bounds[2*i], bounds[2*i+1]) for i in range(len(sents))]
for i, (a, b) in enumerate(chunks): print(f'{i:2d} {a:6.2f}-{b:6.2f} {sents[i][:50]}')
segs = []; parts = []; t = LEAD
for i, s in enumerate(sents):
    out = f'{tmp}/s{i:03d}'; a, b = chunks[i]
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{tmp}/take.wav','-ss',f'{max(0,a-.04):.3f}','-to',f'{b+.06:.3f}','-af','afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse',out+'_t.wav'],check=True)
    d = dur(out+'_t.wav'); words = s.split()
    disp = [w for w in words if re.search(r'\w', w)]
    v = [vowels(w) if re.search(r'\w', w) else 0 for w in words]; tot = sum(v) or 1; acc = 0; tw = []
    for x in v:
        if x: tw.append((acc/tot*d, (acc+x)/tot*d))
        acc += x
    wl = []; j = 0
    for w in words:
        if re.search(r'\w', w):
            a, b = tw[j]; wl.append({'w': w, 's': round(t+max(0,a), 3), 'e': round(t+min(d,b), 3)}); j += 1
        elif wl: wl[-1]['w'] += ' ' + w
    segs.append({'i': i, 'text': s, 's': round(t, 3), 'e': round(t+d, 3), 'words': wl})
    parts.append((out+'_t.wav', d))
    nxt = sents[i+1] if i+1 < len(sents) else ''
    gap = 0.34 if len(disp) <= 3 else 0.42
    if LANG == 'ru': gap += 0.04
    if i == title_after: gap = 3.0                      # title card
    elif nxt in HEAD: gap += 0.45                        # section change (whoosh)
    elif nxt.startswith(('Толығырақ', 'Переходите')): gap += 0.5
    t += d + gap
SEG = [(segs[k+1]['s'] - segs[k]['e']) if k+1 < len(segs) else 1.0 for k in range(len(segs))]
with open(f'{tmp}/list.txt', 'w') as f:
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','lavfi','-i',f'anullsrc=r={SR}:cl=mono','-t',str(LEAD),f'{tmp}/lead.wav'],check=True)
    f.write(f"file '{tmp}/lead.wav'\n")
    for k, (p, d) in enumerate(parts):
        gp = f'{tmp}/g{k:03d}.wav'
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','lavfi','-i',f'anullsrc=r={SR}:cl=mono','-t',f'{SEG[k]:.3f}',gp],check=True)
        f.write(f"file '{p}'\nfile '{gp}'\n")
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',f'{tmp}/list.txt','-c:a','pcm_s16le',f'{tmp}/raw.wav'],check=True)
chain = ('highpass=f=70,equalizer=f=140:t=q:w=1:g=2.5,equalizer=f=3200:t=q:w=1:g=-1.5,equalizer=f=7000:t=q:w=1:g=1.5,'
         'acompressor=ratio=3:threshold=-20dB:attack=5:release=80,loudnorm=I=-16:TP=-1.5:LRA=9')
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{tmp}/raw.wav','-af',chain,'-ar','48000',f'eng/vo/ep{EP}_{LANG}.wav'],check=True)
json.dump({'segs': segs, 'title': title_after, 'dur': round(segs[-1]['e']+2.2, 3)}, open(f'eng/vo/ep{EP}_{LANG}.json','w'), ensure_ascii=False, indent=0)
print(EP, LANG, 'sentences', len(segs), 'end', segs[-1]['e'])
