# Natural Earth 10m -> eng/shapes.json for the t500 light map (land, lakes, rivers, Kazakhstan outline)
import shapefile, json
from shapely.geometry import shape, box, Polygon, LineString
from shapely.ops import unary_union, linemerge
D="/home/user/data/"; BB=box(18,20,108,66); BBL=box(-10,-20,150,78)
def rd(p):
    r=shapefile.Reader(D+p); f=[x[0] for x in r.fields[1:]]
    return [(dict(zip(f,s.record)), shape(s.shape.__geo_interface__)) for s in r.shapeRecords() if s.shape.shapeType!=0]
def polys(g, tol, minarea=0, bb=None):
    g=g.intersection(bb or BB).simplify(tol, preserve_topology=True); o=[]
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        if p.geom_type!='Polygon' or p.area<minarea: continue
        o.append([[round(x,3),round(y,3)] for x,y in p.exterior.coords])
        for h in p.interiors:
            if Polygon(h).area>minarea: o.append([[round(x,3),round(y,3)] for x,y in h.coords])
    return o
def lines(g, tol):
    g=g.intersection(BB).simplify(tol); o=[]
    for l in (g.geoms if hasattr(g,'geoms') else [g]):
        if l.geom_type=='LineString' and len(l.coords)>1: o.append([[round(x,3),round(y,3)] for x,y in l.coords])
    return o
S={}
land=unary_union([g for d,g in rd('ne_10m_land')])
S['land']=polys(land,0.015,0.004,BBL)
lk=[]
for d,g in rd('ne_10m_lakes'):
    if not g.intersects(BB) or g.area<0.02: continue
    if d['name'] and 'Aral' in d['name']: continue
    lk+=polys(g,0.01,0.01)
for d,g in rd('ne_10m_lakes_historic'):
    if d['name']=='Aral Sea': lk+=polys(g,0.01,0.01)
S['lakes']=lk
RV={'Volga':3,'Ural':3,'Syr Darya':3,'Amu Darya':3,'Irtysh':3,'Ertis':3,'Ertix':3,'Ob':2,'Ile':2,'Tobol':2,'Ishim':2,'Esil':2,'Naryn':2,'Don':2,'Kama':2,'Dnipro':2,'Neva':2,'Zarafshon':1,'Tarim':1,'Moskva River':1,'Oka':1,'Kura':1,'Panj':1,'Tom’':1,'Künes':1,'Aksu':1,'Katun':1,'Biya':1}
rv=[]
for d,g in rd('ne_10m_rivers_lake_centerlines'):
    n=d['name']
    if n in RV and g.intersects(BB):
        for l in lines(g,0.01): rv.append({'w':RV[n],'n':n,'p':l})
# rivers missing from Natural Earth, traced by hand (approximate)
HAND={'Shu':(2,[[75.95,42.18],[75.75,42.55],[75.3,42.82],[74.6,42.95],[74.1,43.2],[73.75,43.6],[73.2,43.95],[72.4,44.35],[71.4,44.75],[70.4,45.0],[69.4,45.15],[68.7,45.2]]),
      'Talas':(2,[[72.6,42.45],[72.24,42.52],[71.75,42.75],[71.37,42.9],[71.0,43.2],[70.6,43.6],[70.25,44.05],[70.0,44.4]]),
      'Arys':(1,[[70.5,42.25],[70.0,42.38],[69.55,42.42],[69.1,42.48],[68.75,42.55],[68.3,42.62],[68.02,42.55]]),
      'Badam':(1,[[70.1,42.05],[69.85,42.18],[69.6,42.3],[69.35,42.36],[69.12,42.42],[68.95,42.5]]),
      'Emba':(1,[[58.6,49.0],[57.6,48.75],[56.6,48.4],[55.6,47.9],[54.6,47.3],[53.6,46.75],[53.1,46.55]]),
      'Sarysu':(1,[[70.4,48.8],[69.8,48.2],[69.2,47.3],[68.5,46.3],[67.8,45.6]]),
      'Nura':(1,[[74.0,49.3],[73.0,49.9],[72.2,50.25],[71.2,50.4],[70.3,50.45],[69.4,50.3]]),
      'Torgai':(1,[[64.3,51.0],[64.0,50.0],[63.5,49.3],[62.6,48.6],[62.0,48.3]]),
      'Ilek':(1,[[57.6,50.6],[57.0,50.9],[56.0,51.1],[55.3,51.4],[55.0,51.55]])}
for n,(w,p) in HAND.items(): rv.append({'w':w,'n':n,'p':p})
S['rivers']=rv
C={d['ADM0_A3']:g for d,g in rd('ne_10m_admin_0_countries')}
S['kaz']=polys(C['KAZ'],0.01,0.01)
json.dump(S,open('../eng/shapes.json','w'),separators=(',',':'))
import os; print(os.path.getsize('../eng/shapes.json'), {k:len(v) for k,v in S.items()}, sum(len(r) for r in S['land']))
# modern country borders (drawn on every map style)
S['countries']=[{'a':a3,'r':r} for a3,g in C.items() if g.intersects(BBL) for r in [polys(g,0.02,0.02,BBL)] if r]
json.dump(S,open('../eng/shapes.json','w'),separators=(',',':'))
