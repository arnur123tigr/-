# builds eng/shapes.json for the «Тәуелсіздікке жол» series from Natural Earth (data/)
import shapefile, json
from shapely.geometry import shape, Polygon, MultiPolygon, LineString, MultiLineString
from shapely.ops import unary_union, linemerge
D='data/'
def rd(p):
    r=shapefile.Reader(D+p); f=[x[0] for x in r.fields[1:]]
    return [(dict(zip(f,s.record)), shape(s.shape.__geo_interface__)) for s in r.shapeRecords() if s.shape.shapeType!=0]
def rings(g, tol=0.04, minarea=0.0):
    out=[]; g=g.simplify(tol, preserve_topology=True)
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        if p.is_empty or p.geom_type!='Polygon' or p.area<minarea: continue
        out.append([[round(x,3),round(y,3)] for x,y in p.exterior.coords])
    return out
S={}
C=rd('ne_50m_admin_0_countries/ne_50m_admin_0_countries')
S['borders']=[r for d,g in C for r in rings(g,0.05,0.02)]
A={d['ADM0_A3']:g for d,g in C}
USSR=['RUS','UKR','BLR','EST','LVA','LTU','MDA','GEO','ARM','AZE','KAZ','UZB','TKM','KGZ','TJK']
for a in USSR: S['c_'+a]=rings(A[a],0.03 if a!='RUS' else 0.05,0.01)
u=unary_union([A[a].buffer(0.02) for a in USSR]).buffer(-0.02)
S['ussr']=rings(u,0.06,0.3)
# countries that light up gold in episode 3 (recognised Kazakhstan in Dec 1991 - early 1992), first three handled separately
REC=['TUR','USA','CHN','RUS','UKR','BLR','IRN','PAK','IND','JPN','KOR','DEU','FRA','GBR','ITA','ESP','POL','CZE','HUN','ROU','BGR','SWE','NOR','FIN','DNK','NLD','BEL','AUT','CHE','GRC','ISR','EGY','SAU','MNG','CAN','AUS','CUB','AFG','IRQ','SYR','PRT','IRL','VNM','THA','IDN','MYS','ARG','BRA','MEX','DZA','LBY','UZB','KGZ','TKM','TJK','AZE','ARM','GEO','MDA','LVA','LTU','EST','PRK','JOR','KWT','ARE','OMN','YEM','SDN','TUN','MAR','NZL','PHL','LKA','BGD']
S['rec']={a:rings(A[a],0.06 if a in('USA','CAN','RUS','CHN','AUS','BRA') else 0.03,0.05) for a in REC if a in A}
# Kazakhstan land borders with each neighbour, as lines ordered west->east (or north->south)
kz=A['KAZ']
for a in ['RUS','CHN','KGZ','UZB','TKM']:
    l=kz.boundary.intersection(A[a].buffer(0.05))
    if l.geom_type=='MultiLineString': l=linemerge(l)
    ls=list(l.geoms) if hasattr(l,'geoms') else [l]
    ls=[x for x in ls if x.length>0.3]
    S['b_'+a]=[[[round(x,3),round(y,3)] for x,y in x.simplify(0.02).coords] for x in ls]
    print(a, [round(x.length,1) for x in ls])
LK=rd('ne_50m_lakes/ne_50m_lakes')
for d,g in LK:
    n=d.get('name') or ''
    for key,nm in [('aral','Aral Sea'),('balkhash','Lake Balkhash'),('issyk','Issyk-Kul')]:
        if nm.split()[0] in n and not (key=='balkhash' and n!='Lake Balkhash'): S.setdefault('l_'+key,[]).extend(rings(g,0.01))
L50=rd('ne_50m_land/ne_50m_land')
for d,g in L50:
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        for h in p.interiors:
            hp=Polygon(h)
            if hp.contains(Polygon([(50,42),(50.1,42),(50.1,42.1)])): S['l_caspian']=rings(hp,0.01)
json.dump(S,open('eng/shapes.json','w'),separators=(',',':'))
import os; print(os.path.getsize('eng/shapes.json'), list(S))
