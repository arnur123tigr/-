# python3 vo_build.py -> vo/ru.wav + vo/ru.json. One ElevenLabs take (Egor); pauses longer than KEEP are shortened to KEEP
# (Arunur 07.12). Word times (ElevenLabs Scribe) are remapped to video seconds; sentences grouped for scenes.
import json, re, subprocess, wave
import numpy as np
SR = 48000; LEAD = 0.25; KEEP = 0.17
WS = json.load(open('vo/take.words.json'))
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','vo/take.mp3','-ar',str(SR),'-ac','1','/tmp/rv_take.wav'],check=True)
with wave.open('/tmp/rv_take.wav') as w: A = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32)
TD = len(A) / SR
r = subprocess.run(['ffmpeg','-i','/tmp/rv_take.wav','-af','silencedetect=noise=-40dB:d=0.2','-f','null','-'],capture_output=True,text=True).stderr
ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', r)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r)]
sil = [(a, b) for a, b in zip(ss, se) if b - a > KEEP]
keep = []; p = 0
for a, b in sil:
    if a < .02: p = max(0, b - .05); continue
    if b > TD - .02: keep.append((p, a + .12)); p = None; break
    keep.append((p, a + KEEP / 2)); p = b - KEEP / 2
if p is not None: keep.append((p, TD))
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
with wave.open('vo/ru_raw.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.clip(Y, -32768, 32767).astype(np.int16).tobytes())
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','vo/ru_raw.wav','-af','highpass=f=70,equalizer=f=140:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1:g=-1,acompressor=ratio=2.5:threshold=-20dB:attack=5:release=80','vo/ru.wav'],check=True)
words = [{'w': w, 's': round(tm(s), 3), 'e': round(tm(e), 3)} for w, s, e in WS]
segs = []; cur = []
for x in words:
    cur.append(x)
    if re.search(r'[.!?]»?$', x['w']): segs.append(cur); cur = []
if cur: segs.append(cur)
segs = [{'i': i, 'text': ' '.join(x['w'] for x in s), 's': s[0]['s'], 'e': s[-1]['e'], 'words': s} for i, s in enumerate(segs)]
dur = round(segs[-1]['e'] + 2.6, 3)
json.dump({'segs': segs, 'dur': dur}, open('vo/ru.json', 'w'), ensure_ascii=False, indent=0)
print(len(segs), 'sentences; voice', round(t, 2), 's (take', round(TD, 2), '); video', dur)
for s in segs: print(f"{s['i']:2d} {s['s']:6.2f}-{s['e']:6.2f} {s['text'][:60]}")
