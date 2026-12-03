import json,re,difflib,subprocess
raw=open('script_ru.txt').read()
text=re.sub(r'\[[^\]]*\]\s*','',raw).replace('\n',' ').strip()
text=re.sub(r'\s+',' ',text)
sents=[s for s in re.split(r'(?<=[.!?»])\s+(?=[А-ЯЁ«])',text) if s]
W=json.load(open('w.json'))
norm=lambda w: re.sub(r'[^\wё]','',w.lower().replace('ё','е'))
SW=[]
for i,s in enumerate(sents):
    for w in s.split():
        if re.search(r'\w',w): SW.append([i,w])
        elif SW: SW[-1][1]+=' '+w
a=[norm(w) for _,w in SW]; b=[norm(x[2]) for x in W]
sm=difflib.SequenceMatcher(None,a,b,autojunk=False)
T=[None]*len(a)
for blk in sm.get_matching_blocks():
    for k in range(blk.size): T[blk.a+k]=(W[blk.b+k][0],W[blk.b+k][1])
for tag,i1,i2,j1,j2 in sm.get_opcodes():
    if tag=='replace' and j2>j1:
        s0,e0=W[j1][0],W[j2-1][1]; L=[max(1,len(a[k])) for k in range(i1,i2)]; tot=sum(L); acc=0
        for k in range(i1,i2):
            T[k]=(s0+(e0-s0)*acc/tot,s0+(e0-s0)*(acc+L[k-i1])/tot); acc+=L[k-i1]
for k in range(len(T)):
    if T[k] is None:
        p=next((T[j][1] for j in range(k-1,-1,-1) if T[j]),0.0)
        q=next((T[j][0] for j in range(k+1,len(T)) if T[j]),p+.4)
        T[k]=(p,max(p+.05,q))
LEAD=.2
segs=[]
for i,s in enumerate(sents):
    ws=[{'w':w,'s':round(LEAD+t[0],3),'e':round(LEAD+t[1],3)} for (j,w),t in zip(SW,T) if j==i]
    # display fixes
    out=[];k=0
    while k<len(ws):
        w=ws[k]['w']
        if w=='тысяча' and k+3<len(ws):
            out.append({'w':'1337','s':ws[k]['s'],'e':ws[k+3]['e']}); k+=4; continue
        if w=='Е' and k+2<len(ws) and ws[k+1]['w']=='Эн':
            out.append({'w':'ЕНТ','s':ws[k]['s'],'e':ws[k+2]['e']}); k+=3; continue
        out.append(ws[k]); k+=1
    segs.append({'i':i,'text':s,'s':out[0]['s'],'e':out[-1]['e'],'words':out})
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','vo_raw.mp3','-af',f'adelay={int(LEAD*1000)},highpass=f=60,loudnorm=I=-16:TP=-1.5:LRA=9','-ac','1','-ar','48000','vo.wav'],check=True)
json.dump({'segs':segs,'dur':round(segs[-1]['e']+1.5,3)},open('vo.json','w'),ensure_ascii=False,indent=0)
matched=sum(b.size for b in sm.get_matching_blocks())
print(len(sents),len(a),matched,segs[-1]['e'])
for s in segs: print(round(s['s'],2),s['text'][:60])
