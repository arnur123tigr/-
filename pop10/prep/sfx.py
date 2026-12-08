# sfx.wav (48k mono) from the library of Arunur (reels-studio) placed on the cues of the voiceover; music.wav = city-pop bed trimmed + faded
import json, subprocess, numpy as np, re
SR = 48000; V = json.load(open('site/vo/ru.json')); SG = V['segs']
S = lambda i: SG[i]['s']; E = lambda i: SG[i]['e']
def WT(i, w): return next(x['s'] for x in SG[i]['words'] if x['w'].lower().replace('ё','е').startswith(w))
END = round((E(35) + 3.0) * 30) / 30; T_CTA = S(35)
L = '/mnt/user-data/uploads/reels-studio/'
def load(p, sp=1.0):
    r = subprocess.run(['ffmpeg','-loglevel','error','-i',L + p,'-af',f'asetrate={int(44100*sp)},aresample={SR}' if sp != 1 else f'aresample={SR}','-ac','1','-f','f32le','-'],capture_output=True,check=True)
    x = np.frombuffer(r.stdout, np.float32).copy(); return x / (np.abs(x).max() + 1e-9)
WH = [load('sfx/sfx-pack/Whoosh/Camera_Whoosh_01.mp3'), load('sfx/sfx-pack/Whoosh/Camera_Whoosh_02.mp3'), load('sfx/sfx-pack/Whoosh/clean-fast-swooshaiff-14784.mp3')]
WHB = load('sfx/sfx-pack/Whoosh/Cinematic Whoosh.mp3'); DEEP = load('sfx/sfx-pack/Whoosh/Deep_Woosh.wav')
POP = load('02_звуки/эффекты/pop.wav'); IMP = load('02_звуки/эффекты/impact.wav'); DING = load('02_звуки/эффекты/ding.wav'); CLICK = load('02_звуки/эффекты/click.wav')
BLIP = load('sfx/sfx-pack/Beep/MultimediaBlip_S08TE.906.mp3'); RISER = load('sfx/sfx-pack/Risers/Riser 3.wav')
CROWD = load('sfx/sfx-pack/Crowd & People/HumanCrowdStudio_S08HU.147.mp3'); OH = load('sfx/sfx-pack/Crowd & People/CrowdOh_AP1.1181.mp3')
POS = load('sfx/sfx-pack/Positive/MultimediaPositive_S011TE.686.mp3'); POS2 = load('sfx/sfx-pack/Positive/PositiveSingle_AP1.959.mp3'); BELL = load('sfx/sfx-pack/Bell/BellDing_AP1.1065.mp3')
buf = np.zeros(int(SR * (END + 1)), np.float32)
def add(t, x, g=1.0, fade=None):
    i = int(t * SR); x = x.copy()
    if fade: n = int(fade * SR); x[:n] *= np.linspace(0, 1, min(n, len(x)))[:len(x[:n])]; x[-n:] *= np.linspace(1, 0, min(n, len(x)))[:len(x[-n:])]
    j = min(len(buf), i + len(x)); buf[i:j] += g * x[:j - i]
def loop(x, L):
    n = int(L * SR); return np.tile(x, n // len(x) + 1)[:n]
seq = [(2, 'eth'), (5, 'kz'), (6, 'rus'), (8, 'bgd'), (11, 'jpn'), (13, 'bra'), (15, 'nga'), (17, 'pak'), (19, 'idn'), (22, 'usa'), (24, 'giants'), (26, 'chn'), (29, 'ind'), (32, 'kz2')]
for k, (i, n) in enumerate(seq):
    t = S(i); far = n in ('bra', 'usa', 'giants')
    add(t - (.55 if far else .3), WHB if far else WH[k % 3], .4 if far else .3)
    if n not in ('kz', 'jpn', 'giants', 'kz2'): add(t + .02, IMP, .32)      # «#N» lands
    if n in ('eth','rus','bgd','bra','nga','pak','idn','usa'):               # figures pop up: soft ticks
        for m in range(10): add(t + .28 + m * .1, POP, .16 * (1 - m * .05))
for n, i in (('chn', 26), ('ind', 29)):
    for m in range(16): add(S(i) + .25 + m * .085, POP, .15 * (1 - m * .03))
add(WT(4, 'без'), DING, .22); add(S(5) + .4, POS2, .3)
add(WT(9, 'восемнадцать'), CLICK, .5); add(WT(10, 'людей') + .5, DING, .22)
add(S(12) - .15, OH, .2); add(S(16), POS, .3); add(S(20), BLIP, .25); add(WT(21, 'живут') - .2, WH[2], .3); add(WT(21, 'живут') + .6, DING, .2)
add(S(24) - .2, DEEP, .3); add(WT(25, 'четыре') - len(RISER) / SR + .05, RISER, .16); add(WT(25, 'четыре') - .05, IMP, .5)
add(S(28), BLIP, .25); add(WT(31, 'обогнала'), DING, .25)
t0 = WT(34, 'поместится') - .1
for m in range(72): add(t0 + m / 72 * 2.6 + .5, POP, .10)
add(t0 + 3.1, POS, .3); add(T_CTA, WHB, .4); add(T_CTA + 2.0, POS2, .3); add(END - 1.5, BELL, .3)
# crowd «аудитория» murmur: intro, the two giants
add(0, loop(CROWD, 4.6), .16, fade=.6); add(S(24), loop(CROWD, E(31) - S(24) + .6), .13, fade=1.0)
buf = buf / (np.abs(buf).max() + 1e-9) * .9
open('/tmp/sfx.f32', 'wb').write(buf.astype(np.float32).tobytes())
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/sfx.f32','-c:a','pcm_s16le','audio/sfx.wav'],check=True)
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',L + '02_звуки/музыка/asience-city-pop_pianocafe-kumi_pixabay.mp3','-af',f'atrim=0:{END + .5},afade=t=in:d=0.4,afade=t=out:st={END - 2.2}:d=2.2,aresample={SR}','-ac','1','audio/music.wav'],check=True)
json.dump({'dur': END}, open('audio/dur.json', 'w')); print('END', END)
