# Temporary dramatic bed (until the real song arrives): low drone + slow minor pads + soft heartbeat.
import numpy as np, wave, sys
SR = 44100; DUR = float(sys.argv[1]) if len(sys.argv) > 1 else 76.0; out = sys.argv[2] if len(sys.argv) > 2 else 'bed.wav'
t = np.arange(int(SR * DUR)) / SR
def note(f): return 440 * 2 ** ((f - 69) / 12)
x = np.zeros_like(t)
# drone on D
for m, a in [(38, .5), (50, .25), (57, .12)]:
    x += a * np.sin(2 * np.pi * note(m) * t) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.07 * t))
# chord pads every 8 s: Dm, Bb, F, C
prog = [[62, 65, 69], [58, 62, 65], [57, 60, 65], [55, 60, 64]]
for i in range(int(DUR // 8) + 1):
    ch = prog[i % 4]; s = i * 8.0
    env = np.clip((t - s) / 2.5, 0, 1) * np.clip((s + 9.5 - t) / 2.5, 0, 1)
    for m in ch:
        f = note(m)
        x += 0.09 * env * (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 1.003 * t + 1))
# soft heartbeat kick, 64 bpm
bt = 60 / 64
for k in range(int(DUR / bt)):
    for off, a in [(0, 1), (0.22, .6)]:
        s = k * bt + off; i0 = int(s * SR); n = int(0.35 * SR)
        if i0 + n >= len(t): break
        tt = np.arange(n) / SR
        x[i0:i0 + n] += 0.5 * a * np.sin(2 * np.pi * (50 + 60 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 9)
fade = np.clip(t / 1.5, 0, 1) * np.clip((DUR - t) / 2.5, 0, 1)
x *= fade
x = x / np.abs(x).max() * 0.8
st = np.stack([x, x], 1)
w = wave.open(out, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((st * 32767).astype(np.int16).tobytes()); w.close()
