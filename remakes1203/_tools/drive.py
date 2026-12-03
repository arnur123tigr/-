"""Energetic music bed for a reel (replaces the soft pad): python3 drive.py SEED -> music.wav, length from cues.json dur.
Four-on-the-floor kick, clap on 2/4, 16th hats, driving 8th bass, synth stabs, pluck arpeggio, riser + crash every 8 bars, intro build."""
import json, sys, wave, numpy as np
SEED = int(sys.argv[1]) if len(sys.argv) > 1 else 1
C = json.load(open('cues.json')); SR = 48000; DUR = C['dur']
rng = np.random.default_rng(SEED)
KEYS = [[[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]],    # Am F C G
        [[50, 53, 57], [46, 50, 53], [53, 57, 60], [48, 52, 55]],    # Dm Bb F C
        [[52, 55, 59], [48, 52, 55], [55, 59, 62], [50, 54, 57]],    # Em C G D
        [[55, 58, 62], [51, 55, 58], [58, 62, 65], [53, 57, 60]],    # Gm Eb Bb F
        [[54, 57, 61], [50, 54, 57], [57, 61, 64], [52, 56, 59]]]    # F#m D A E
prog = KEYS[SEED % len(KEYS)]; bpm = [118, 112, 122, 116, 110][SEED % 5]
N = lambda n: 440 * 2 ** ((n - 69) / 12)
def tt(L): return np.arange(int(SR * L)) / SR
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
def add(buf, t, sig, g=1.0):
    i = int(t * SR); j = min(len(buf), i + len(sig))
    if 0 <= i < j: buf[i:j] += g * sig[:j - i]
def saw(f, t): return 2 * ((f * t) % 1) - 1
beat = 60 / bpm; bar = 4 * beat; n = int(SR * DUR); m = np.zeros(n)
kick = (lambda t: np.sin(2 * np.pi * np.cumsum(48 * (1 + 3 * np.exp(-t * 35))) / SR) * np.exp(-t * 7))(tt(.35))
clap = (lambda t: band(rng.standard_normal(len(t)), 900, 5000) * (np.exp(-t * 28) + .5 * np.exp(-((t - .012) ** 2) / 1e-5)))(tt(.22))
hat = (lambda t: band(rng.standard_normal(len(t)), 7000, 14000) * np.exp(-t * 90))(tt(.06))
ohat = (lambda t: band(rng.standard_normal(len(t)), 6000, 14000) * np.exp(-t * 14))(tt(.25))
crash = (lambda t: band(rng.standard_normal(len(t)), 4000, 15000) * np.exp(-t * 2.2))(tt(2.2))
nb = int(DUR / bar) + 1
for b in range(nb):
    t0 = b * bar; ch = prog[b % 4]; sec = b // 8; intro = b < 2
    lvl = 1.0 if not intro else .55
    for k in range(4):
        if not (intro and b == 0): add(m, t0 + k * beat, kick, .55 * lvl)
        if k in (1, 3) and not intro: add(m, t0 + k * beat, clap, .22)
        add(m, t0 + k * beat + beat / 2, ohat if k == 3 and b % 2 else hat, .13 * lvl)
        for q in (1, 3): add(m, t0 + k * beat + q * beat / 4, hat, .07 * lvl)
    # driving 8th-note bass (sidechain-pumped)
    for k in range(8):
        tp = tt(beat / 2); f = N(ch[0] - 24 + (12 if k % 4 == 3 else 0)); env = np.minimum(1, tp / .004) * np.exp(-tp * 5) * (1 - .6 * np.exp(-tp * 25) * 0)
        sig = band(saw(f, tp) * .6 + np.sin(2 * np.pi * f * tp), 40, 900) * env * np.minimum(1, (beat / 2 - tp) / .01)
        add(m, t0 + k * beat / 2, sig, .32 * lvl)
    # off-beat synth stabs
    if not intro:
        for k in range(4):
            ts = tt(beat * .35); st = sum(band(saw(N(x), ts) + saw(N(x) * 1.006, ts), 200, 4000) for x in ch) * np.exp(-ts * 9)
            add(m, t0 + k * beat + beat / 2, st, .045)
    # pluck arpeggio (16ths) in the second half of each 8-bar section
    if b % 8 >= 4:
        arp = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 24]
        for k in range(16):
            tp = tt(beat * .5); x = N(arp[k % 4]); add(m, t0 + k * beat / 4, (np.sin(2 * np.pi * x * tp) + .3 * saw(x, tp)) * np.exp(-tp * 14), .06)
    # riser into every 8th bar, crash on the downbeat
    if b % 8 == 7 or b == 1:
        tr = tt(bar); rs = band(rng.standard_normal(len(tr)), 1500, 9000) * (tr / bar) ** 2.5; add(m, t0, rs, .12)
    if b % 8 == 0 and b > 0 or b == 2: add(m, t0, crash, .12)
# sidechain pump on every beat (kick-ducked feel)
tb = (np.arange(n) / SR) % beat; m *= .55 + .45 * np.minimum(1, tb / (beat * .45))
fade = np.ones(n); n0 = int(SR * .4); fade[:n0] = np.linspace(0, 1, n0); n1 = int(SR * 2.5); fade[-n1:] = np.linspace(1, 0, n1)
m = m * fade; m = m / (np.abs(m).max() + 1e-9) * .9
with wave.open('music.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(m, -1, 1) * 32000).astype(np.int16).tobytes())
print('drive music', bpm, 'bpm, key', SEED % len(KEYS), DUR)
