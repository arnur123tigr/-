"""Synth SFX + light music bed for a «Мультик 3D» reel. usage: python3 snd.py events.json out_dir
events.json: {"dur": s, "ev": [[t, kind, gain?], ...], "beds": [[t0, t1, kind, gain], ...], "music": {"bpm":100, "key":62}}"""
import json, sys, wave, numpy as np
C = json.load(open(sys.argv[1])); OUT = sys.argv[2]
SR = 48000; DUR = C['dur'] + .3; rng = np.random.default_rng(7)
tt = lambda L: np.arange(int(SR * L)) / SR
def write(name, x):
    x = np.clip(x, -1, 1)
    with wave.open(name, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32000).astype(np.int16).tobytes())
def add(buf, t, sig, g=1.0):
    i = int(t * SR); j = min(len(buf), i + len(sig))
    if 0 <= i < j: buf[i:j] += g * sig[:j - i]
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
noise = lambda L: rng.standard_normal(int(SR * L))
env = lambda L, a=.005, d=8: np.minimum(1, tt(L) / a) * np.exp(-tt(L) * d)
N = lambda n: 440 * 2 ** ((n - 69) / 12)
def sine(f, L): return np.sin(2 * np.pi * f * tt(L))
def pluck(f, L=1.0, damp=.996):
    n = int(SR * L); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n): out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * damp
    return out * np.exp(-tt(L) * 2.5)
S = {}
S['boom'] = lambda: (np.sin(2 * np.pi * np.cumsum(50 + 80 * np.exp(-tt(.6) * 18)) / SR) * env(.6, .002, 6) + .3 * band(noise(.6), 100, 900) * env(.6, .001, 25))
S['thud'] = lambda: np.sin(2 * np.pi * np.cumsum(70 + 60 * np.exp(-tt(.25) * 30)) / SR) * env(.25, .001, 18)
S['ding'] = lambda: sum(sine(f, 1.2) * env(1.2, .002, 4 + i) / (i + 1) for i, f in enumerate([1568, 2349, 3136]))
S['chime'] = lambda: sum(sine(N(n), 1.6) * env(1.6, .003, 2.5) for n in (74, 78, 81, 86)) * .5
S['pop'] = lambda: sine(500, .12) * np.exp(-tt(.12) * 40) + .3 * band(noise(.12), 800, 3000) * np.exp(-tt(.12) * 60)
S['whoosh'] = lambda: band(noise(.6), 300, 3500) * np.sin(np.pi * tt(.6) / .6) ** 2 * .9
S['rustle'] = lambda: band(noise(.5), 2000, 8000) * (np.abs(np.sin(tt(.5) * 40)) ** 3) * env(.5, .02, 3) * .6
S['click'] = lambda: band(noise(.04), 1500, 6000) * np.exp(-tt(.04) * 150)
S['clank'] = lambda: (sum(sine(f, .5) * env(.5, .001, 12) for f in (410, 1130, 2210)) * .35 + band(noise(.5), 1000, 5000) * env(.5, .001, 30) * .4)
S['tick'] = lambda: band(noise(.03), 2500, 7000) * np.exp(-tt(.03) * 200) * .8
S['tap'] = lambda: sine(900, .08) * np.exp(-tt(.08) * 60) * .6 + band(noise(.08), 1500, 5000) * np.exp(-tt(.08) * 90) * .4
S['flip'] = lambda: band(noise(.25), 1500, 7000) * env(.25, .01, 12)
S['crash'] = lambda: band(noise(1.0), 400, 7000) * env(1.0, .002, 5) * .8
S['creak'] = lambda: np.sign(np.sin(2 * np.pi * np.cumsum(140 + 70 * np.sin(tt(.9) * 5)) / SR)) * band(noise(.9), 200, 3000).clip(-1,1) * 0 + np.sin(2 * np.pi * np.cumsum(140 + 70 * np.sin(tt(.9) * 5)) / SR) ** 3 * env(.9, .1, 2) * .35
S['jingle'] = lambda: sum(sine(f * (1 + .002 * k), .6) * env(.6, .001, 9) for k, f in enumerate([2800, 3400, 4100, 3700])) * .3
def _sp():
    out = np.zeros(int(SR * .8))
    for k in range(6): x = sine(N(84 + k * 3), .3) * env(.3, .001, 14); i = int(k * .06 * SR); out[i:i + len(x)] += x
    return out * .35
S['sparkle'] = _sp
S['scratch'] = lambda: band(noise(.6), 3000, 9000) * (np.abs(np.sin(tt(.6) * 25)) ** 4) * .5
S['crunch'] = lambda: band(noise(.3), 800, 5000) * (np.abs(np.sin(tt(.3) * 60)) ** 6) * .6
def fw():
    a = S['boom']() * .5; b = band(noise(1.0), 2500, 9000) * env(1.0, .01, 4) * .35; out = np.zeros(int(SR * 1.2)); out[:len(a)] += a; out[int(.12 * SR):int(.12 * SR) + len(b)] += b; return out
S['firework'] = fw
def bed(kind, L):
    t = tt(L)
    if kind == 'murmur': x = band(noise(L), 200, 1200) * (0.6 + .4 * np.sin(t * 1.3) * np.sin(t * .7)); return x * .35
    if kind == 'ring':  # old phone bells, ring 1 s on 1 s off
        r = np.sign(np.sin(2 * np.pi * 22 * t)) * (sine(1100, L) + sine(1450, L)) * .25; gate = ((t % 2.0) < 1.0).astype(float); return r * gate
    if kind == 'press': x = np.zeros(len(t)); k = 0
    if kind == 'press':
        for s0 in np.arange(0, L, .55): add(x, s0, S['clank'](), .5); add(x, s0 + .27, S['thud'](), .4)
        return x
    if kind == 'wind': return band(noise(L), 150, 900) * (.5 + .3 * np.sin(t * .6)) * .5
    if kind == 'hum': return (sine(55, L) + .5 * sine(110, L)) * .08
    return np.zeros(len(t))
sfx = np.zeros(int(SR * DUR))
for e in C['ev']: add(sfx, e[0], S[e[1]](), e[2] if len(e) > 2 else 1.0)
for b in C.get('beds', []): L = b[1] - b[0]; x = bed(b[2], L); fade = np.minimum(1, np.minimum(tt(L) / .3, (L - tt(L)) / .3)); add(sfx, b[0], x * fade, b[3])
write(f'{OUT}/sfx.wav', sfx * .5)
# light music bed: soft pad + plucked ostinato (dombra-like), 4-bar loop
M = C.get('music', {}); bpm = M.get('bpm', 96); key = M.get('key', 62); beat = 60 / bpm
mus = np.zeros(int(SR * DUR))
prog = [[0, 3, 7], [-4, 0, 3], [-7, -3, 0], [-2, 2, 5]]  # i - VI - iv - VII (minor)
pat = [0, 2, 1, 2, 0, 2, 1, 2]
t = 0.0; bar = 0
while t < DUR:
    ch = prog[bar % 4]
    for k in range(8):
        n = key + ch[pat[k]] + (12 if k in (3, 7) else 0); add(mus, t + k * beat / 2, pluck(N(n), .9), .22)
    pad = sum(sine(N(key - 12 + c), beat * 4) for c in ch) * .05; pad *= np.minimum(1, np.minimum(tt(beat * 4) / .4, (beat * 4 - tt(beat * 4)) / .4)); add(mus, t, pad)
    add(mus, t, sine(N(key - 24 + ch[0]), beat * 4) * env(beat * 4, .05, .5) * .12)
    t += beat * 4; bar += 1
fade = np.minimum(1, np.minimum(tt(DUR) / 1.0, (DUR - tt(DUR)) / 1.5)); write(f'{OUT}/music.wav', mus * fade * .8)
print('ok', DUR)
