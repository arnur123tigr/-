import json,re
V=json.load(open('../vo.json')); W=[(w['s'],w['e'],w['w']) for s in V['segs'] for w in s['words']]
norm=lambda s: re.sub(r'[^а-яёa-z0-9]','',s.lower().replace('ё','е'))
B={};i=0
for l in open('beats_spec.txt'):
    p=l.split()
    if not p: continue
    name,w=p[0],norm(p[1]); n=int(p[2]) if len(p)>2 else 1; j=i
    while j<len(W):
        if norm(W[j][2]).startswith(w):
            n-=1
            if n==0: break
        j+=1
    if j>=len(W): raise SystemExit(f'beat {name} {w} not found after {i}')
    B[name]=W[j][0]; i=j+1
for k,s in enumerate(V['segs']): B[f'L{k}']=s['s']; B[f'E{k}']=s['e']
B['vend']=W[-1][1]
json.dump({'ru':B},open('beats.json','w'),indent=0)
# captions: 2-3 words, stop before CTA
caps=[];cur=[]
words=[w for s in V['segs'] for w in s['words'] if w['s']<B['cta']-.05]
def flush():
    global cur
    if cur: caps.append([cur[0]['s'],cur[-1]['e']+.2,' '.join(x['w'] for x in cur).strip(' ,.:;—–').replace('«','').replace('»','')]); cur=[]
for w in words:
    if w['w'] in ('—','–'): continue
    cur.append(w); t=' '.join(x['w'] for x in cur)
    if len(cur)==3 or len(t)>17 or w['w'][-1] in ',.?:!;»…':
        if len(cur)>1 and len(norm(cur[-1]['w']))<=2 and w['w'][-1].isalnum(): last=cur.pop(); flush(); cur=[last]
        else: flush()
flush()
for k in range(len(caps)-1): caps[k][1]=min(caps[k][1],caps[k+1][0]-.02)
caps=[[round(a,2),round(b,2),c.replace(' —','').replace('— ','')] for a,b,c in caps]
json.dump(caps,open('caps_ru.json','w'),ensure_ascii=False)
print(len(B),'beats',len(caps),'caps vend',B['vend'])
