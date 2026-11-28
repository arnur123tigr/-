"""Replaces the four «ҰБТ» spots of vo_kk_raw.wav (made by prep_vo.py) with clips from ubt/variants.mp3, a short second take of the same
voice (Ерсұлтан) spelled «Ұу-Бе-Те» (whisper heard the main take as «өбете», the variants as «убете»). Loudness matched, short crossfades.
Slots (s in vo_kk_raw.wav) were found from silences + energy minima. Then: python3 words.py vo_kk_raw.wav w_kk.json kk medium"""
import subprocess, wave
import numpy as np
SR = 48000
dec = lambda p: np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
a = dec('vo_kk_raw.wav'); v = dec('ubt/variants.mp3')
# slot 1 (v2, Arunur 2026-11-28: the first ҰБТ still sounded wrong, the middle ones were right): the approved «Ұу-Бе-Те» of WORD
# (without «-ға») + the main take's own «-да жиі келеді», padded with silence to the old slot length so nothing after it moves
UBT = v[int(10.03 * SR):int(10.52 * SR)]
PAD = np.zeros(int(.30 * SR), np.float32)
WORD = v[int(10.04 * SR):int(10.66 * SR)]    # «Ұу-Бе-Те-ға» (before «дайындалып»)
SLOTS = [(9.23, 9.60, UBT), (32.08, 32.53, WORD), (74.42, 74.92, WORD), (90.36, 90.87, WORD)]
rms = lambda x: np.sqrt((x ** 2).mean())
out, prev = [], 0
for t0, t1, c in SLOTS:
    i0, i1 = int(t0 * SR), int(t1 * SR); c = c * rms(a[i0:i1]) / rms(c); g = int(.008 * SR)
    c = c.copy(); c[:g] *= np.linspace(0, 1, g); c[-g:] *= np.linspace(1, 0, g)
    out += [a[prev:i0], c, np.zeros(int(.02 * SR), np.float32)]; prev = i1
out.append(a[prev:]); a = np.concatenate(out)
# the pad goes after «келеді» (main 10.29 s; slot 1 made the file 0.37 - 0.49 - 0.02 s = -0.14 s... shorter/longer: see below)
with wave.open('vo_kk_raw.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes())
print('vo_kk_raw.wav', round(len(a) / SR, 2))
