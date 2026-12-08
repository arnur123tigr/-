"""Steppe-epic music bed + effects for one reel. usage: python3 music.py cues.json seed out_dir
music.wav: frame drums, low drone, plucked dombra-like ostinato (Karplus-Strong), soft swell in the cloud intro, outro.
sfx.wav: whooshes on section changes, pops on markers, dings on punch-ins, low booms on battles."""
import json, sys, wave, numpy as np
C = json.load(open(sys.argv[1])); SEED = int(sys.argv[2]); OUT = sys.argv[3]
SR = 48000; DUR = C['dur'] + .5; rng = np.random.default_rng(SEED)
def tt(L): return np.arange(int(SR * L)) / SR
def norm(x): return x / (np.abs(x).max() + 1e-9)
def add(buf, t, sig, g=1.0):
    i = int(t * SR); j = min(len(buf), i + len(sig))
    if 0 <= i < j: buf[i:j] += g * sig[:j - i]
def write(name, x):
    x = np.clip(x, -1, 1)
    with wave.open(name, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32000).astype(np.int16).tobytes())
def lp(x, a):                     # one-pole low-pass
    y = np.empty_like(x); s = 0.
    for i in range(len(x)): s += a * (x[i] - s); y[i] = s
    return y
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
N = lambda n: 440 * 2 ** ((n - 69) / 12)
def pluck(f, L=1.2, bright=.5):   # Karplus-Strong
    n = int(SR * L); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * (.994 + .004 * bright)
    return out * np.exp(-tt(L) * 2.2)
def drum(L=.5, f0=90, f1=45, noise=.25):
    t = tt(L); f = f1 + (f0 - f1) * np.exp(-t * 22); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7)
    x += noise * band(rng.standard_normal(len(t)), 150, 1800) * np.exp(-t * 30); return x
def shaker(L=.08): t = tt(L); return band(rng.standard_normal(len(t)), 5000, 11000) * np.exp(-t * 60)
root = [50, 52, 49, 47, 51, 48, 53][SEED % 7]          # key changes from episode to episode
bpm = [96, 100, 92, 104, 98, 94, 90][SEED % 7]; beat = 60 / bpm
scale = [0, 3, 5, 7, 10, 12, 15]                        # minor pentatonic
m = np.zeros(int(SR * DUR)); dr = np.zeros_like(m); pl = np.zeros_like(m); pad = np.zeros_like(m)
start = 2.2; end = C['dur'] - 2.6
# drone pad (root + fifth), slow swell
t = tt(DUR); d = sum(np.sin(2 * np.pi * N(root - 12 + k) * h * t + h) / h ** 1.6 for k in (0, 7) for h in (1, 2, 3))
pad += norm(d) * (.25 + .1 * np.sin(2 * np.pi * t / 16)) * np.clip(t / 2.2, 0, 1) * np.clip((DUR - t) / 2, 0, 1)
# intro swell (cloud reveal): rising filtered noise
sw = band(rng.standard_normal(int(SR * 2.4)), 300, 4000) * np.linspace(0, 1, int(SR * 2.4)) ** 2; add(m, 0, sw, .25)
# patterns
pat = [0, 2, 1, 3, 4, 3, 1, 2]; bars = int((end - start) / (beat * 4)) + 1
sections = sorted(C['whoosh'])
for b in range(bars):
    t0 = start + b * beat * 4
    if t0 > end: break
    intense = 1.0 if b % 8 in (4, 5, 6, 7) else .75
    for k in range(4):
        tb = t0 + k * beat
        if k in (0, 2): add(dr, tb, drum(.6, 85, 42, .2), .9 * intense)
        if k == 3: add(dr, tb + beat * .5, drum(.35, 140, 80, .35), .45 * intense)
        add(dr, tb + beat * .5, shaker(), .12); add(dr, tb, shaker(), .07)
    for k in range(8):                                   # dombra ostinato in eighths
        n = root + scale[pat[(k + b) % 8] % len(scale)] + (12 if (b % 4 == 3 and k > 5) else 0)
        add(pl, t0 + k * beat / 2, pluck(N(n), .9, .6), .5 if k % 2 == 0 else .32)
# outro hit
add(dr, end, drum(1.4, 70, 35, .4), 1.0)
for b in range(int(DUR / 1)): pass
pl = band(pl, 90, 6000)
m += pad * .55 + norm(dr) * .55 + norm(pl) * .5
fade = np.clip((C['dur'] + .5 - t) / 1.5, 0, 1); m *= fade
write(f'{OUT}/music.wav', norm(m) * .9)
# effects
s = np.zeros(int(SR * DUR))
def whoosh(L=.9):
    n = int(SR * L); x = rng.standard_normal(n); u = np.arange(n) / n; y = np.zeros(n)
    for k in range(0, n, 1024): y[k:k + 1024] = band(x[k:k + 1024], 200, 300 + 3500 * np.sin(np.pi * u[k]))[:len(y[k:k + 1024])]
    return norm(y) * np.sin(np.pi * u) ** 1.8
def pop():
    t = tt(.25); f = 500 + 900 * np.exp(-t * 30); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 16))
def ding(f=1046):
    t = tt(1.4); return norm(sum(np.sin(2 * np.pi * f * h * t) * np.exp(-t * (3 + h)) / h for h in (1, 2.01, 3.02)))
def boom():
    t = tt(1.6); f = 30 + 60 * np.exp(-t * 6); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.5) + .3 * band(rng.standard_normal(len(t)), 40, 400) * np.exp(-t * 5))
for c in C['whoosh']: add(s, c - .35, whoosh(), .22)
for c in C['pop']: add(s, c, pop(), .16)
for c in C['ding']: add(s, c, ding(), .26)
for c in C.get('boom', []): add(s, c, boom(), .5)
write(f'{OUT}/sfx.wav', norm(s) * .9)
print('music+sfx', DUR)
