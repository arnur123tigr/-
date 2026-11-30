"""script_ru.txt (lines 'TAG: text') -> vo_ru.mp3 via Microsoft Edge voices (free). N narrator Dmitry, C/C3/C4 Dmitry pitched, C2/F Svetlana."""
import asyncio, sys, os, subprocess, re, edge_tts, tempfile, ssl
import edge_tts.communicate as _ec; _ec.SSL_CTX = ssl.create_default_context(cafile="/root/.ccr/ca-bundle.crt")
V = {'N': ('ru-RU-DmitryNeural', '+8%', '+0Hz'), 'C': ('ru-RU-DmitryNeural', '+12%', '+14Hz'), 'C3': ('ru-RU-DmitryNeural', '+4%', '-10Hz'),
     'C4': ('ru-RU-DmitryNeural', '+0%', '-16Hz'), 'C2': ('ru-RU-SvetlanaNeural', '+10%', '+6Hz'), 'F': ('ru-RU-SvetlanaNeural', '+4%', '+0Hz')}
if os.environ.get('SVET'):   # Dmitry unavailable: everyone is Svetlana, characters told apart by pitch/rate
    V = {'N': ('ru-RU-SvetlanaNeural', '+6%', '+0Hz'), 'C': ('ru-RU-SvetlanaNeural', '+12%', '-12Hz'), 'C3': ('ru-RU-SvetlanaNeural', '+2%', '-18Hz'),
         'C4': ('ru-RU-SvetlanaNeural', '+0%', '-24Hz'), 'C2': ('ru-RU-SvetlanaNeural', '+12%', '+12Hz'), 'F': ('ru-RU-SvetlanaNeural', '+4%', '+8Hz')}
d = sys.argv[1]; tmp = tempfile.mkdtemp(); parts = []; tags = []
lines = [l.strip() for l in open(f'{d}/script_ru.txt') if l.strip()]
async def go():
    for i, l in enumerate(lines):
        tag, txt = l.split(':', 1); v, r, p = V[tag.strip()]
        f = f'{tmp}/{i:02d}.mp3'; ph = int(p[:-2])
        for k in range(6):
            try: await edge_tts.Communicate(txt.strip(), v, rate=r, pitch=f'{ph:+d}Hz').save(f); break
            except Exception as e: print('retry', i, ph, type(e).__name__); ph = int(ph * .7); await asyncio.sleep(2)
        else: raise SystemExit('tts failed')
        w = f'{tmp}/{i:02d}.wav'; subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f, '-ar', '48000', '-ac', '1', '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.22', w], check=True)
        parts.append(w); tags.append(tag.strip())
asyncio.run(go())
open(f'{tmp}/l.txt', 'w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{tmp}/l.txt', '-c:a', 'libmp3lame', '-b:a', '160k', f'{d}/vo_ru.mp3'], check=True)
print(d, subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{d}/vo_ru.mp3'], capture_output=True, text=True).stdout.strip())
import json
dur = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
t = 0; segs = []
for p, g in zip(parts, tags): L = dur(p); segs.append([round(t, 2), round(t + L - .22, 2), g]); t += L
json.dump(segs, open(f'{d}/segs.json', 'w'))
