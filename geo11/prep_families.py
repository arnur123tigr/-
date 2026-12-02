# language-family areas (very rough, country level) for episode 16
import shapefile, json
from shapely.geometry import shape
from shapely.ops import unary_union
r=shapefile.Reader('data/ne_50m_admin_0_countries/ne_50m_admin_0_countries'); f=[x[0] for x in r.fields[1:]]
C=[(dict(zip(f,s.record)), shape(s.shape.__geo_interface__).buffer(0)) for s in r.shapeRecords() if s.shape.shapeType!=0]
TURKIC={'TUR','AZE','KAZ','UZB','KGZ','TKM','CYN'}
URALIC={'FIN','EST','HUN'}
AA={'SAU','YEM','OMN','ARE','QAT','KWT','BHR','IRQ','SYR','JOR','LBN','ISR','PSX','EGY','LBY','TUN','DZA','MAR','SAH','SDN','MRT','SOM','SOL','ETH','ERI','DJI','TCD'}
ST={'CHN','TWN','MMR','BTN'}
AN={'IDN','PHL','MYS','MDG','BRN','TLS','PNG','NZL','FJI'}
IEX={'RUS','IRN','AFG','PAK','IND','BGD','TJK','NPL','LKA','ARM','GEO','CYP'}
fam={'ie':[],'st':[],'aa':[],'an':[],'nc':[]}
for d,g in C:
    a=d['ADM0_A3']; c=d['CONTINENT']
    if a in TURKIC or a in URALIC: continue
    if a in AA: fam['aa'].append(g)
    elif a in ST: fam['st'].append(g)
    elif a in AN: fam['an'].append(g)
    elif a in IEX or c in ('Europe','North America','South America') or a in ('AUS',): fam['ie'].append(g)
    elif c=='Africa': fam['nc'].append(g)
S=json.load(open('shapes.json'))
def rings(g, tol, minarea):
    out=[]; g=g.simplify(tol, preserve_topology=True); ps=g.geoms if hasattr(g,'geoms') else [g]
    for p in ps:
        if p.is_empty or p.geom_type!='Polygon' or p.area<minarea: continue
        out.append([[round(x,2),round(y,2)] for x,y in p.exterior.coords])
    return out
for k,v in fam.items():
    S['fam_'+k]=rings(unary_union(v),0.25,0.8); print(k,len(S['fam_'+k]),sum(len(r) for r in S['fam_'+k]))
json.dump(S,open('shapes.json','w'),separators=(',',':'))
