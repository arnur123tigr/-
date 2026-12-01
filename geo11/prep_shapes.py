import shapefile, json
from shapely.geometry import shape, box, Polygon, MultiPolygon, mapping
from shapely.ops import unary_union
D='data/'
def rd(p): 
    r=shapefile.Reader(D+p); f=[x[0] for x in r.fields[1:]]
    return [(dict(zip(f,s.record)), shape(s.shape.__geo_interface__)) for s in r.shapeRecords() if s.shape.shapeType!=0]
def rings(g, tol=0.04, minarea=0.0):
    out=[]; g=g.simplify(tol, preserve_topology=True)
    polys = g.geoms if hasattr(g,'geoms') else [g]
    for p in polys:
        if p.is_empty or p.geom_type!='Polygon' or p.area<minarea: continue
        out.append([[round(x,3),round(y,3)] for x,y in p.exterior.coords])
    return out
def lines(g, tol=0.02):
    g=g.simplify(tol); ls=g.geoms if hasattr(g,'geoms') else [g]
    return [[[round(x,3),round(y,3)] for x,y in l.coords] for l in ls]
S={}
C=rd('ne_50m_admin_0_countries/ne_50m_admin_0_countries')
S['borders']=[r for d,g in C for r in rings(g,0.05,0.02)]
byA3={d['ADM0_A3']:g for d,g in C}
for a in ['KAZ','IND','CHN','TUR','AZE','UZB','KGZ','TKM','GRL','BRA','ZAF','NAM','RUS','MNG','PAK','BGD','IRN']:
    S['c_'+a]=rings(byA3[a],0.03,0.01)
A1=rd('ne_10m_admin_1_states_provinces/ne_10m_admin_1_states_provinces')
kz={}
for d,g in A1:
    if d['adm0_a3']=='KAZ': n=d['name_en']; kz[n]=kz[n].union(g) if n in kz else g
    if d['name'] in ('Tatarstan','Bashkortostan','Karakalpakstan','Xinjiang','Sakha (Yakutia)'):
        S['r_'+d['name'].split()[0]]=rings(g,0.04,0.01)
kar=kz['Karaganda']; uly=kar.intersection(box(60,40,70.6,55)); kar2=kar.difference(box(60,40,70.6,55))
kz['Ulytau']=uly; kz['Karaganda']=kar2
S['kz_obl']={k:rings(v,0.03,0.005) for k,v in kz.items()}
# continents from 110m land, split at Panama / Suez / India / Greenland stays separate polygon
L=rd('ne_110m_land/ne_110m_land'); land=unary_union([g for d,g in L])
INDIA=Polygon([(66,22),(68.5,24.5),(70.5,30),(74,34.5),(78,35),(81,30.5),(88,27.8),(92,27.6),(97,28.3),(95,23),(92,21.5),(82,6),(77,6)])
cuts={'SAM':box(-90,-60,-30,8.6).union(box(-82,8.6,-76.5,9.2)) , 'NAM':box(-170,8.6,-50,84), 'AFR':box(-20,-36,32.4,38).union(box(32.4,-36,52,30.5)).union(box(32.4,-36,60,13)) }
cont={}
polys=list(land.geoms)
for p in polys:
    c=p.centroid; x,y=c.x,c.y
    if p.area<0.5: continue
    if x<-25 and y<12: k='SAM'
    elif x<-25 and y>=12: k='NAM'
    elif -60<x<-15 and y>58: k='GRL'
    elif y<-60: k='ANT'
    elif x>110 and y<-10: k='AUS'
    elif -20<x<55 and -36<y<38: k='AFR'
    else: k='EUR'
    cont.setdefault(k,[]).append(p)
cont={k:unary_union(v) for k,v in cont.items()}
# Americas: in 110m one polygon? split
am = cont.get('NAM')
for k in list(cont):
    g=cont[k]
    if k in('NAM','SAM'):
        pass
amer=unary_union([cont.pop('NAM',Polygon()),cont.pop('SAM',Polygon())])
cont['SAM']=amer.intersection(cuts['SAM']); cont['NAM']=amer.difference(cuts['SAM'])
afeu=unary_union([cont.pop('AFR',Polygon()),cont.pop('EUR')])
cont['AFR']=afeu.intersection(cuts['AFR']); rest=afeu.difference(cuts['AFR'])
cont['IND']=rest.intersection(INDIA); cont['EUR']=rest.difference(INDIA)
S['cont']={k:rings(v,0.12,0.3) for k,v in cont.items()}
for k,v in S['cont'].items(): print(k,len(v),sum(len(r) for r in v))
LK=rd('ne_50m_lakes/ne_50m_lakes')
for d,g in LK:
    n=d.get('name') or ''
    for key,nm in [('caspian','Caspian Sea'),('aral','Aral Sea'),('balkhash','Lake Balkhash'),('issyk','Issyk-Kul')]:
        if nm.split()[0] in n and not (key=='balkhash' and n!='Lake Balkhash'): S.setdefault('l_'+key,[]).extend(rings(g,0.01))
L50=rd('ne_50m_land/ne_50m_land')
for d,g in L50:
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        for h in p.interiors:
            hp=Polygon(h)
            if hp.contains(Polygon([(50,42),(50.1,42),(50.1,42.1)])): S['l_caspian']=rings(hp,0.01)
print('lakes',[k for k in S if k.startswith('l_')], [ (d.get('name')) for d,g in LK if (d.get('name') or '').startswith(('Casp','Aral','Bal','Kap','Iss'))])
RV=rd('ne_50m_rivers_lake_centerlines/ne_50m_rivers_lake_centerlines')
names={}
for d,g in RV: names.setdefault(d.get('name') or '',[]).append(g)
print(sorted(n for n in names if n)[:400])
for key,nm in [('volga','Volga'),('ural','Ural'),('syr','Syr Darya'),('ili','Ili'),('chu','Chu'),('talas','Talas'),('amu','Amu Darya'),('irtysh','Irtysh'),('ishim','Ishim')]:
    if nm in names: S['rv_'+key]=[l for g in names[nm] for l in lines(g)]
    else: print('missing',nm)
json.dump(S,open('shapes.json','w'),separators=(',',':'))
import os; print(os.path.getsize('shapes.json'))
# Ili / Chu are missing in the 50m rivers: take them from the kaldan reel's shapes; Talas is hand-drawn
import os
if os.path.exists('/tmp/k/kaldan/shapes.json'):
    S=json.load(open('shapes.json')); K=json.load(open('/tmp/k/kaldan/shapes.json'))
    S['rv_ili']=[K['ile']]; S['rv_chu']=[K['shu']]
    S['rv_talas']=[[[72.6,42.45],[71.9,42.55],[71.4,42.85],[71.0,43.3],[70.6,43.8],[70.2,44.3]]]
    json.dump(S,open('shapes.json','w'),separators=(',',':'))
