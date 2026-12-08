# one ElevenLabs take -> site/vo/ru.wav (pauses > KEEP shortened, Arunur 07.12) + site/vo/ru.json (sentences, word times in video seconds)
import json, re, subprocess, wave, numpy as np
SR = 48000; LEAD = 0.25; KEEP = 0.17
W = [l.split() for l in open('/home/claude/w/vo/words.tsv', encoding='utf-8') if l.strip()]
W = [(w, float(s), float(e)) for w, s, e in W]
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/home/claude/w/vo/take.mp3','-ar',str(SR),'-ac','1','/tmp/p_take.wav'],check=True)
with wave.open('/tmp/p_take.wav') as w: A = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32)
r = subprocess.run(['ffmpeg','-i','/tmp/p_take.wav','-af','silencedetect=noise=-40dB:d=0.2','-f','null','-'],capture_output=True,text=True).stderr
ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', r)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r)]
sil = [(a, b) for a, b in zip(ss, se) if b - a > KEEP]
TD = len(A) / SR; keep = []; p = 0
for a, b in sil:
    if a < .05: p = max(0, b - .05); continue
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
with wave.open('/tmp/p_raw.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.clip(Y, -32768, 32767).astype(np.int16).tobytes())
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/p_raw.wav','-af','highpass=f=70,equalizer=f=140:t=q:w=1:g=2,acompressor=ratio=2.5:threshold=-20dB:attack=5:release=80','site/vo/ru.wav'],check=True)
segs = []; cur = []
for w, s, e in W:
    cur.append({'w': w, 's': round(tm(s), 3), 'e': round(tm(e), 3)})
    if re.search(r'[.?!]$', w): segs.append(cur); cur = []
if cur: segs.append(cur)
S = [{'i': i, 'text': ' '.join(x['w'] for x in ws), 's': ws[0]['s'], 'e': ws[-1]['e'], 'words': ws} for i, ws in enumerate(segs)]
json.dump({'segs': S, 'voice': round(t, 3)}, open('site/vo/ru.json', 'w'), ensure_ascii=False, indent=0)
print('voice', round(t, 2), 'take', round(TD, 2), len(S), 'sentences')
for s in S: print(f"{s['i']:2d} {s['s']:6.2f}-{s['e']:6.2f} {s['text'][:60]}")
