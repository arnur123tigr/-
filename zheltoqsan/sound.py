"""Music bed + sound design for «Желтоқсанға 40 жыл». usage: python3 sound.py cues.json out_dir
sfx.wav: effects from Arunur's reels-studio library (sfx/*.wav: crowd, whooshes, hits, tuk on every lit city, paper, crowd going quiet)
         placed on the events from ep.js, plus a soft wind under everything.
music.wav: calm, wordless bed (drone + sparse dombra-like plucks + soft frame drum), quieter in the memory part."""
import json, sys, wave, numpy as np
C = json.load(open(sys.argv[1])); OUT = sys.argv[2]
SR = 48000; DUR = C['dur'] + .3; N = int(SR * DUR); rng = np.random.default_rng(1986)
def rd(name):
    with wave.open(f'sfx/{name}.wav') as w: return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
def norm(x): return x / (np.abs(x).max() + 1e-9)
def add(buf, t, sig, g=1.0):
    i = int(t * SR); j = min(len(buf), i + len(sig))
    if i < 0: sig = sig[-i:]; i = 0
    if i < j: buf[i:j] += g * sig[:j - i]
def fade(x, a=.05, b=.3):
    x = x.copy(); na, nb = int(a * SR), int(b * SR)
    if na: x[:na] *= np.linspace(0, 1, na)
    if nb: x[-nb:] *= np.linspace(1, 0, nb)
    return x
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
def loop(x, L):                                   # loop a bed to length L with crossfades
    n = int(L * SR); out = np.zeros(n); xf = int(.4 * SR); p = 0
    while p < n:
        seg = x.copy(); seg[:xf] *= np.linspace(0, 1, xf); seg[-xf:] *= np.linspace(1, 0, xf)
        add(out, p / SR, seg); p += len(x) - xf
    return out
def write(name, x):
    x = np.clip(x, -1, 1)
    with wave.open(name, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32000).astype(np.int16).tobytes())
S = {k: norm(rd(k)) for k in ['tuk', 'wh1', 'wh2', 'wh3', 'wh4', 'impact', 'hit', 'ding', 'riser', 'paper', 'click', 'pop', 'tick', 'crowd', 'cheer', 'oh', 'quiet', 'swell']}
# the far crowd: low-passed, so it sounds like a square in the distance
S['crowd'] = norm(band(S['crowd'], 80, 2500)); S['cheer'] = norm(band(S['cheer'], 80, 2200))
fx = np.zeros(N); wh = 0
G = {'tuk': .55, 'impact': .5, 'hit': .3, 'ding': .32, 'riser': .25, 'paper': .45, 'click': .35, 'pop': .4, 'tick': .22, 'oh': .3, 'swell': .3}
for e in sorted(C['ev'], key=lambda e: e['t']):
    k, t, g = e['k'], e['t'], e.get('g', 1)
    if k == 'whoosh':
        s = S[['wh1', 'wh2', 'wh4', 'wh1', 'wh3'][wh % 5]]; wh += 1; add(fx, t - .25, s, .24 * g)
    elif k in ('crowd', 'cheer'):
        d = e['d']; bed = loop(S[k], d + .6)[:int((d + .6) * SR)]; add(fx, t, fade(bed, .6, 1.0), .16 * g)
    elif k == 'quiet':                         # the crowd slowly goes quiet under the memory line
        q = S['quiet'][int(13.5 * SR):int(13.5 * SR + (e['d'] + 1) * SR)]; add(fx, t - .3, fade(q, .8, .5), .9)
    elif k == 'tuk':
        add(fx, t, S['tuk'], G['tuk'] * g); add(fx, t + .02, S['pop'], .15)
    elif k == 'flick': add(fx, t, S['click'], .3)
    else: add(fx, t, S[k], G.get(k, .3) * g)
# wind: soft filtered noise with slow gusts, under everything, a bit stronger in the memory part
t = np.arange(N) / SR; wind = band(rng.standard_normal(N), 120, 900)
wind = norm(wind) * (.5 + .5 * np.sin(2 * np.pi * t / 9.0) ** 2) * .07
fx += wind * np.clip(t / 1.5, 0, 1) * np.clip((DUR - t) / 1.5, 0, 1)
write(f'{OUT}/sfx.wav', fx / max(1, np.abs(fx).max()) * .95)
# ---------------- music
N_ = lambda n: 440 * 2 ** ((n - 69) / 12)
def pluck(f, L=1.6):
    n = int(SR * L); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n): out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .996
    return out * np.exp(-np.arange(n) / SR * 1.8)
def drum(L=.6):
    tt = np.arange(int(SR * L)) / SR; f = 42 + 40 * np.exp(-tt * 22); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 6)
root = 50; bpm = 80; beat = 60 / bpm; scale = [0, 3, 5, 7, 10, 12]
m = np.zeros(N)
pad = sum(np.sin(2 * np.pi * N_(root - 12 + k) * h * t + h) / h ** 1.7 for k in (0, 7, 12) for h in (1, 2, 3))
m += norm(pad) * .35 * (.8 + .2 * np.sin(2 * np.pi * t / 12)) * np.clip(t / 2, 0, 1)
mem = next((e['t'] for e in C['ev'] if e['k'] == 'quiet'), DUR - 8)
pl = np.zeros(N); dr = np.zeros(N); pat = [0, 2, 3, 1, 4, 3, 2, 5]
b = 0; tb = 1.0
while tb < DUR - 2:
    for k in range(4):
        tk = tb + k * beat
        if tk >= mem - .2: break
        if k in (0, 2): add(dr, tk, drum(), .5 if k == 0 else .32)
        n = root + scale[pat[(b * 4 + k) % 8]]
        add(pl, tk, pluck(N_(n)), .5);
        if k == 1: add(pl, tk + beat / 2, pluck(N_(n + 12), 1.0), .25)
    if tb + 4 * beat >= mem - .2:
        add(pl, mem, pluck(N_(root), 3.0), .6); add(pl, mem + beat * 2, pluck(N_(root + 7), 3.0), .45); break
    b += 1; tb += 4 * beat
m += norm(band(pl, 90, 5000)) * .5 + norm(dr) * .35
m *= np.clip((DUR - t) / 2, 0, 1)
write(f'{OUT}/music.wav', norm(m) * .9)
print('sfx + music', round(DUR, 2), 's,', len(C['ev']), 'events')
