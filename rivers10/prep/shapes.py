# Countries (Natural Earth 50m; KAZ from 10m) -> shapes.json. Baikonur (KAB) is merged into Kazakhstan (project rule).
import json, shapefile
from shapely.geometry import shape, mapping
from shapely.ops import unary_union
def load(f):
    r = shapefile.Reader('/tmp/ne/' + f); out = {}
    for sr in r.iterShapeRecords():
        a = sr.record['ADM0_A3']; g = shape(sr.shape.__geo_interface__)
        out[a] = unary_union([out[a], g]) if a in out else g
    return out
C50 = load('ne_50m_admin_0_countries'); C10 = load('ne_10m_admin_0_countries')
kaz = unary_union([C10['KAZ'], C10.get('KAB', C10['KAZ'])]).buffer(0.0005).buffer(-0.0005).simplify(0.01)
def rings(g, tol=0.03):
    g = g.simplify(tol); gs = getattr(g, 'geoms', [g]); out = []
    for p in gs:
        for ring in [p.exterior, *p.interiors]:
            if ring.length > .2: out.append([[round(x, 3), round(y, 3)] for x, y in ring.coords])
    return out
C50['KAZ'] = kaz; C50.pop('KAB', None)
S = {'kaz': rings(kaz, .01), 'countries': [{'a': a, 'r': rings(g)} for a, g in C50.items()]}
print('kaz rings', len(S['kaz']), [len(r) for r in S['kaz']][:5])
json.dump(S, open('shapes.json', 'w'), separators=(',', ':'))
