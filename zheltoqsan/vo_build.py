# python3 vo_build.py -> vo/kk.wav + vo/kk.json. One ElevenLabs take; every pause longer than KEEP is shortened to KEEP
# (Arunur 07.12: no long waits between phrases). Word times (ElevenLabs Scribe) are remapped to video seconds.
import json, re, subprocess, wave
import numpy as np
SR = 48000; LEAD = 0.3; KEEP = 0.17
text = open('txt/kk.txt').read().strip()
sents = [s for s in re.split(r'(?<=[.!?])\s+', text) if s]
WS = json.load(open('vo/take.words.json'))
tok = [[w for w in s.split() if re.search(r'\w', w)] for s in sents]
assert sum(map(len, tok)) == len(WS)
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','vo/take.mp3','-ar',str(SR),'-ac','1','/tmp/zh_take.wav'],check=True)
with wave.open('/tmp/zh_take.wav') as w: A = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32)
r = subprocess.run(['ffmpeg','-i','/tmp/zh_take.wav','-af','silencedetect=noise=-40dB:d=0.2','-f','null','-'],capture_output=True,text=True).stderr
ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', r)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r)]
sil = [(a, b) for a, b in zip(ss, se) if b - a > KEEP]
TD = len(A) / SR
# Arunur 08.12: no intro — the video starts with the essence. Drop the first SKIP sentences (hook question + «Жоқ.»).
SKIP = 2; CUT = WS[sum(map(len, tok[:SKIP]))][0] - .06
sil = [(a, b) for a, b in sil if b > CUT]
# keep-intervals of the source and their place in the output
keep = []; p = CUT
for a, b in sil:
    if a <= CUT + .02: p = max(CUT, b - .05); continue
    keep.append((p, a + KEEP / 2)); p = b - KEEP / 2
keep.append((p, TD))
out = [np.zeros(int(LEAD * SR), np.float32)]; MAP = []; t = LEAD
for a, b in keep:
    seg = A[int(a * SR):int(b * SR)].copy(); n = min(len(seg), int(.008 * SR))
    seg[:n] *= np.linspace(0, 1, n); seg[-n:] *= np.linspace(1, 0, n)
    out.append(seg); MAP.append((a, b, t)); t += len(seg) / SR
def tm(x):
    for a, b, o in MAP:
        if x <= b: return o + max(0, x - a)
    return MAP[-1][2] + x - MAP[-1][0]
Y = np.concatenate(out)
with wave.open('vo/kk_raw.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.clip(Y, -32768, 32767).astype(np.int16).tobytes())
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','vo/kk_raw.wav','-af','highpass=f=70,equalizer=f=140:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1:g=-1,acompressor=ratio=2.5:threshold=-20dB:attack=5:release=80','vo/kk.wav'],check=True)
segs = []; k = 0
for i, (s, tk) in enumerate(zip(sents, tok)):
    ws = WS[k:k + len(tk)]; k += len(tk); words = []; j = 0
    for w in s.split():
        if re.search(r'\w', w): x = ws[j]; words.append({'w': w, 's': round(tm(x[0]), 3), 'e': round(tm(x[1]), 3)}); j += 1
        elif words: words[-1]['w'] += ' ' + w
    if i < SKIP: continue
    segs.append({'i': i - SKIP, 'text': s, 's': words[0]['s'], 'e': words[-1]['e'], 'words': words})
dur = round(segs[-1]['e'] + 2.8, 3)
json.dump({'segs': segs, 'title': 1, 'dur': dur}, open('vo/kk.json', 'w'), ensure_ascii=False, indent=0)
print(len(segs), 'sentences; voice', round(t, 2), 's (take', round(TD, 2), '); video', dur)
for s in segs: print(f"{s['s']:6.2f}-{s['e']:6.2f} {s['text'][:55]}")
