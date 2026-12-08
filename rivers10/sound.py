"""Sound for «Топ-10 длинных рек». usage: python3 sound.py cues.json out_dir
sfx.wav: Arunur's reels-studio library (water stream under every river being drawn, drops on pins, chime on equator crossings,
         whooshes on flights, soft hits on ranks, crowd on «НАША!», riser into the ending) placed on the events from scene.html.
music.wav: light, curious bed (warm pad, marimba-like plucks in major pentatonic, soft kick + shaker, ~104 bpm)."""
import json, subprocess, sys, wave, numpy as np
C = json.load(open(sys.argv[1])); OUT = sys.argv[2]
SR = 48000; DUR = C['dur'] + .3; N = int(SR * DUR); rng = np.random.default_rng(2026)
def rd(path, a=0, b=None):
    r = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f'sfx/{path}', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True)
    x = np.frombuffer(r.stdout, np.int16).astype(np.float64) / 32768; x = x[int(a * SR):int(b * SR) if b else None]; return x / (np.abs(x).max() + 1e-9)
def add(buf, t, sig, g=1.0):
    i = int(t * SR); j = min(len(buf), i + len(sig))
    if i < 0: sig = sig[-i:]; i = 0
    if i < j: buf[i:j] += g * sig[:j - i]
def fade(x, a=.05, b=.3):
    x = x.copy(); na, nb = min(len(x) // 2, int(a * SR)), min(len(x) // 2, int(b * SR))
    if na: x[:na] *= np.linspace(0, 1, na)
    if nb: x[-nb:] *= np.linspace(1, 0, nb)
    return x
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
def loop(x, L):
    n = int(L * SR); out = np.zeros(n); xf = int(.5 * SR); p = 0
    while p < n:
        s = x.copy(); s[:xf] *= np.linspace(0, 1, xf); s[-xf:] *= np.linspace(1, 0, xf); add(out, p / SR, s); p += len(x) - xf
    return out
def write(name, x):
    x = np.clip(x, -1, 1)
    with wave.open(name, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32000).astype(np.int16).tobytes())
S = {
 'stream': rd('sfx-pack/Water/StreamWater_S08AM.60.mp3'), 'creek': rd('sfx-pack/Water/CreekFlow_S08WR.23.mp3'),
 'drop': rd('sfx-pack/Water/WaterDrop_AP1.1333.mp3'), 'under': rd('sfx-pack/Water/UnderwaterPassBy_S011WR.36.mp3'),
 'surf': rd('sfx-pack/Water/WaterOceanSurf_S011WR.78.mp3'), 'move': rd('sfx-pack/Water/WaterMovement_AP1.1339.mp3'),
 'wh': [rd('звук-2025/Whoosh 1.mp3'), rd('cinematic/03 - Whooshes/Whooshes/03 Pacific C.wav'), rd('звук-2025/Whoosh 3.mp3'), rd('cinematic/03 - Whooshes/Whooshes/07 Jetset.wav'), rd('cinematic/03 - Whooshes/Whooshes/16 Sheet Slide.wav')],
 'hit': rd('cinematic/02 - Hits/Hits/15 Basic Hit.wav', 0, 2.5), 'power': rd('cinematic/02 - Hits/Hits/14 Power Hit.wav', 0, 2.5), 'big': rd('cinematic/02 - Hits/Hits/01 Big Moment.wav', 0, 4),
 'glass': rd('cinematic/02 - Hits/Hits/16 Glass Shard.wav', 0, 3), 'riser': rd('звук-2025/Riser 1.mp3'), 'grise': rd('rensei/Riser granular — wyx.motion.mp3'),
 'count': rd('rensei/Sliding Count Audio Extracted.wav'), 'splash': rd('rensei/Granular, Transform, Move, Splash (9).wav'), 'sub': rd('rensei/Impact, Sub, Drop.wav', 0, 3),
 'click': rd('rensei/Beatbox click — wyx.motion.mp3'), 'bell': rd('sfx-pack/Bell/MMFX_CHIME HIT BELL_WT01.27.mp3'), 'shimmer': rd('sfx-pack/Chime/MMFX_CHIME METALLIC BRIGHT SHIMMER_SB01.227.mp3'),
 'cheer': rd('sfx-pack/Crowd & People/CrowdArenaCheer_S08SP.217.mp3'), 'sparkle': rd('sfx-pack/Negative/MMFX_BUTTON SPARKLE DELAY_SB01.125.mp3'), 'pop': rd('pop.wav'), 'ding': rd('ding.wav')}
S['cheer'] = band(S['cheer'], 100, 3500); S['stream'] = band(S['stream'], 150, 9000)
fx = np.zeros(N); wh = 0; on = None
for e in C['cues']:
    k, t, g = e['k'], e['t'], e.get('g', 1)
    if k == 'whoosh': add(fx, t + .1, fade(S['wh'][wh % 5], .02, .3), .30); wh += 1
    elif k == 'rank': add(fx, t, S['hit'], .22); add(fx, t + .02, S['sparkle'], .08)
    elif k == 'flow_on': on = t; add(fx, t, S['splash'], .15); add(fx, t + .05, S['count'], .10)
    elif k == 'flow_off' and on is not None:
        d = t - on + .8; bed = loop(S['stream'], d + .2)[:int(d * SR)]; add(fx, on, fade(bed, .5, .7), .20); on = None
    elif k == 'pop': add(fx, t, S['drop'], .20)
    elif k == 'pin': add(fx, t, S['drop'], .26); add(fx, t, S['pop'], .10)
    elif k == 'blink': add(fx, t, S['drop'], .18)
    elif k == 'ding': add(fx, t, S['bell'], .26); add(fx, t, S['shimmer'], .10)
    elif k == 'dam': add(fx, t, S['power'], .18); add(fx, t + .05, fade(S['move'], .05, .5), .22)
    elif k == 'nasha': add(fx, t, S['big'], .2); add(fx, t + .05, fade(S['cheer'][:int(2.6 * SR)], .1, 1.0), .15)
    elif k == 'punch': add(fx, t, S['hit'], .22)
    elif k == 'flood': add(fx, t - .1, fade(S['surf'][:int(2.5 * SR)], .3, 1.0), .18)
    elif k == 'boom': add(fx, t, S['sub'], .30); add(fx, t - 1.0, fade(S['grise'], .1, .1), .12)
    elif k == 'tick': add(fx, t, S['click'], .22)
    elif k == 'rise': add(fx, t - .4, fade(S['riser'][:int(2.6 * SR)], .3, .3), .18); add(fx, t + .2, fade(S['under'], .05, .4), .2)
    elif k == 'end': add(fx, t + .5, S['glass'], .14); add(fx, t + .5, S['ding'], .18)
write(f'{OUT}/sfx.wav', fx / max(1, np.abs(fx).max()) * .95)
# ---------------- music
t = np.arange(N) / SR; Nn = lambda n: 440 * 2 ** ((n - 69) / 12)
bpm = 104; beat = 60 / bpm; root = 57   # A
def mar(f, L=.9):   # marimba-ish: sine + soft overtone, fast decay
    tt = np.arange(int(SR * L)) / SR; return (np.sin(2 * np.pi * f * tt) + .25 * np.sin(2 * np.pi * 4 * f * tt) * np.exp(-tt * 18)) * np.exp(-tt * 5.5) * (1 - np.exp(-tt * 400))
def kick(L=.45):
    tt = np.arange(int(SR * L)) / SR; f = 45 + 70 * np.exp(-tt * 28); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9)
def shaker(L=.07): tt = np.arange(int(SR * L)) / SR; return band(rng.standard_normal(len(tt)), 5000, 12000) * np.exp(-tt * 70)
prog = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [7, 11, 14]]   # I – vi – IV – V
pad = np.zeros(N); pl = np.zeros(N); dr = np.zeros(N)
bar = beat * 4; nb = int(DUR / bar) + 1; pat = [0, 2, 1, 2, 0, 2, 1, 3]
for b in range(nb):
    t0 = .2 + b * bar; ch = prog[b % 4]
    seg_ = np.arange(int(bar * SR)) / SR
    p = sum(np.sin(2 * np.pi * Nn(root - 12 + n) * seg_ * h + h) / h ** 1.8 for n in ch for h in (1, 2)) * np.minimum(1, seg_ / .3) * np.minimum(1, (bar - seg_) / .3)
    add(pad, t0, p)
    for k in range(8):
        n = root + ch[pat[k] % 3] + (12 if pat[k] == 3 else 0)
        add(pl, t0 + k * beat / 2, mar(Nn(n + 12)), .55 if k % 2 == 0 else .32)
    for k in range(4):
        tk = t0 + k * beat
        if k in (0, 2): add(dr, tk, kick(), .8)
        add(dr, tk + beat / 2, shaker(), .25); add(dr, tk, shaker(), .1)
# breathe: quieter during the opening question, a lift after «Осталось 4», stop before the brand card
env = np.clip(t / 1.2, 0, 1) * np.clip((C['dur'] - .4 - t) / 1.6, 0, 1)
boom = next((e['t'] for e in C['cues'] if e['k'] == 'boom'), 1e9)
drm = np.where(t < 5.0, .35, 1.0) * np.where((t > boom - .2) & (t < boom + 1.0), .2, 1.0)
m = (pad / (np.abs(pad).max() + 1e-9)) * .30 + (band(pl, 150, 8000) / (np.abs(pl).max() + 1e-9)) * .42 + (dr / (np.abs(dr).max() + 1e-9)) * .45 * drm
write(f'{OUT}/music.wav', m * env / (np.abs(m).max() + 1e-9) * .9)
print('sfx + music', round(DUR, 2), 's,', len(C['cues']), 'cues')
