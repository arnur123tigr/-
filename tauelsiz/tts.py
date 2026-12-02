# usage: python3 tts.py EP LANG   -> vo/epN_lang.wav + vo/epN_lang.json (sentence & word times)
import asyncio, ssl, json, re, subprocess, sys, os, wave
EP, LANG = sys.argv[1], sys.argv[2]
UBT = os.environ.get('UBT', 'ҰБТ')
SR = 24000
text = open(f'txt/ep{EP}_{LANG}.txt').read().strip()
sents = [s for s in re.split(r'(?<=[.!?])\s+', text) if s]
def speak_txt(s):
    s = s.replace('«', '').replace('»', '')
    if LANG == 'kk':
        for a, b in [('ҰБТ', UBT), ('КСРО', 'Кеңес Одағы'), ('БҰҰ-ға', 'Біріккен Ұлттар Ұйымына'), ('БҰҰ', 'Біріккен Ұлттар Ұйымы')]: s = s.replace(a, b)
        return s
    for a, b in [('ЕНТ', 'Е Эн Тэ'), ('СССР', 'Эс Эс Эс Эр'), ('ООН', 'О О Н')]: s = s.replace(a, b)
    return s
def vowels(w): return max(1, len(re.findall(r'[аәеёиоөуұүыіэюяaeiou]', w.lower())))
tmp = f'/tmp/tts_t{EP}_{LANG}'; os.makedirs(tmp, exist_ok=True)
async def edge(s, out):
    import edge_tts
    edge_tts.communicate.SSL_CTX = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
    for attempt in range(4):
        try:
            c = edge_tts.Communicate(s, "kk-KZ-DauletNeural", rate="-6%", pitch="-3Hz", boundary="WordBoundary")
            words = []; data = b''
            async for ch in c.stream():
                if ch['type'] == 'audio': data += ch['data']
                elif ch['type'] == 'WordBoundary': words.append((ch['offset']/1e7, (ch['offset']+ch['duration'])/1e7))
            open(out+'.mp3', 'wb').write(data); return words
        except Exception as e:
            print('retry', e); await asyncio.sleep(2)
    raise SystemExit('edge failed')
def towav(src, dst):
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',src,'-ar',str(SR),'-ac','1',dst], check=True)
def dur(p):
    with wave.open(p) as w: return w.getnframes()/w.getframerate()
segs = []; parts = []; t = 0.25
for i, s in enumerate(sents):
    out = f'{tmp}/s{i:03d}'
    if LANG == 'kk':
        wb = asyncio.run(edge(speak_txt(s), out)); towav(out+'.mp3', out+'.wav')
    else:
        subprocess.run(['python3','-m','piper','-m','voices/ru_RU-ruslan-medium.onnx','--length-scale','1.07','--noise-scale','0.75',
                        '--noise-w-scale','0.9','-f',out+'_r.wav'], input=speak_txt(s).encode(), check=True, capture_output=True)
        towav(out+'_r.wav', out+'.wav'); wb = None
    # trim leading/trailing silence
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',out+'.wav','-af',
        'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse',
        out+'_t.wav'], check=True)
    d = dur(out+'_t.wav')
    words = s.split()
    # word times: edge boundaries (shifted by trimmed lead) or proportional by vowels
    if wb and len(wb) >= 1:
        lead = wb[0][0] - 0.03
        tw = [(a-lead, b-lead) for a, b in wb]
        # map boundaries to display words (edge skips punctuation-only tokens)
        disp = [w for w in words if re.search(r'\w', w)]
        if len(tw) != len(disp):
            wb = None
    if not wb:
        v = [vowels(w) if re.search(r'\w', w) else 0 for w in words]; tot = sum(v) or 1; acc = 0; tw = []
        for x in v:
            if x: tw.append((acc/tot*d, (acc+x)/tot*d))
            acc += x
    disp = [w for w in words if re.search(r'\w', w)]
    # attach punctuation-only tokens (e.g. '—') to previous word
    wl = []; j = 0
    for w in words:
        if re.search(r'\w', w):
            a, b = tw[j]; wl.append({'w': w, 's': round(t+max(0,a), 3), 'e': round(t+min(d,b), 3)}); j += 1
        elif wl: wl[-1]['w'] += ' ' + w
    segs.append({'i': i, 'text': s, 's': round(t, 3), 'e': round(t+d, 3), 'words': wl})
    parts.append((out+'_t.wav', d))
    short = len(disp) <= 3
    gap = (0.34 if short else 0.42) if LANG == 'kk' else (0.36 if short else 0.45)
    if 'Картадан' in s or 'Покажу на карте' in s: gap += 2.5
    t += d + gap
# concat with gaps
with open(f'{tmp}/list.txt', 'w') as f:
    t = 0.25
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','lavfi','-i',f'anullsrc=r={SR}:cl=mono','-t','0.25',f'{tmp}/lead.wav'],check=True)
    f.write(f"file '{tmp}/lead.wav'\n")
    for k, (p, d) in enumerate(parts):
        f.write(f"file '{p}'\n")
        g = round(segs[k+1]['s'] - segs[k]['e'], 3) if k+1 < len(segs) else 1.0
        gp = f'{tmp}/g{k:03d}.wav'
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','lavfi','-i',f'anullsrc=r={SR}:cl=mono','-t',str(g),gp],check=True)
        f.write(f"file '{gp}'\n")
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',f'{tmp}/list.txt','-c:a','pcm_s16le',f'{tmp}/raw.wav'],check=True)
chain = ('highpass=f=70,equalizer=f=140:t=q:w=1:g=2.5,equalizer=f=3200:t=q:w=1:g=-1.5,equalizer=f=7000:t=q:w=1:g=1.5,'
         'acompressor=ratio=3:threshold=-20dB:attack=5:release=80,aecho=0.8:0.85:28:0.12,loudnorm=I=-16:TP=-1.5:LRA=9')
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{tmp}/raw.wav','-af',chain,'-ar','48000',f'eng/vo/ep{EP}_{LANG}.wav'],check=True)
json.dump({'segs': segs, 'dur': round(segs[-1]['e']+1.0, 3)}, open(f'eng/vo/ep{EP}_{LANG}.json','w'), ensure_ascii=False, indent=0)
print(EP, LANG, 'sentences', len(segs), 'dur', segs[-1]['e'])
