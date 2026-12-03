"""run in reel dir: w.json (whisper on vo_raw) + script_ru.txt -> eng/words_ru.json, eng/segs.json (per script line), eng/vo_ru.mp3"""
import json,re,difflib,subprocess
lines=[re.sub(r'\[[^\]]*\]\s*','',l).strip() for l in open('script_ru.txt') if l.strip()]
W=json.load(open('w.json'))
norm=lambda w: re.sub(r'[^\wё]','',w.lower().replace('ё','е'))
SW=[(i,w) for i,l in enumerate(lines) for w in l.split() if norm(w)]
a=[norm(w) for _,w in SW]; b=[norm(x[2]) for x in W]
sm=difflib.SequenceMatcher(None,a,b,autojunk=False); T=[None]*len(a)
for blk in sm.get_matching_blocks():
    for k in range(blk.size): T[blk.a+k]=(W[blk.b+k][0],W[blk.b+k][1])
for tag,i1,i2,j1,j2 in sm.get_opcodes():
    if tag=='replace' and j2>j1:
        s0,e0=W[j1][0],W[j2-1][1]; L=[max(1,len(a[k])) for k in range(i1,i2)]; tot=sum(L); acc=0
        for k in range(i1,i2): T[k]=(s0+(e0-s0)*acc/tot,s0+(e0-s0)*(acc+L[k-i1])/tot); acc+=L[k-i1]
for k in range(len(T)):
    if T[k] is None:
        p=next((T[j][1] for j in range(k-1,-1,-1) if T[j]),0.0); q=next((T[j][0] for j in range(k+1,len(T)) if T[j]),p+.4); T[k]=(p,max(p+.05,q))
segs=[]
for i,l in enumerate(lines):
    ts=[t for (j,_),t in zip(SW,T) if j==i]; segs.append([round(ts[0][0],3),round(ts[-1][1],3),l])
json.dump([[round(t[0],3),round(t[1],3),w] for (_,w),t in zip(SW,T)],open('eng/words_ru.json','w'),ensure_ascii=False)
json.dump(segs,open('eng/segs.json','w'),ensure_ascii=False)
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','vo_raw.mp3','-af','highpass=f=60,loudnorm=I=-16:TP=-1.5:LRA=9','-ar','48000','-ac','1','-b:a','192k','eng/vo_ru.mp3'],check=True)
print('matched',sum(x.size for x in sm.get_matching_blocks()),'/',len(a))
for s in segs: print(s[0],s[1],s[2][:50])
