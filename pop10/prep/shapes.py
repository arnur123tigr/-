# Natural Earth 10m countries -> site/shapes.json  {A3: {r:[rings lon/lat], c:[lon,lat] label pt, area_km2}}
# Baikonur (KAB) merged into KAZ, hole removed (project rule).
import json, shapefile, math
from shapely.geometry import shape, mapping, Polygon, MultiPolygon
from shapely.ops import unary_union
R = '/home/claude/pop10'
r = shapefile.Reader(f'{R}/ne/ne_10m_admin_0_countries')
G = {}
for sr in r.iterShapeRecords():
    a = sr.record['ADM0_A3']; g = shape(sr.shape.__geo_interface__).buffer(0)
    G[a] = unary_union([G[a], g]) if a in G else g
G['KAZ'] = unary_union([G['KAZ'], G.pop('KAB')]).buffer(0.0005).buffer(-0.0005)
def holes_off(g):  # drop small interior holes (Baikonur)
    ps = g.geoms if isinstance(g, MultiPolygon) else [g]
    return MultiPolygon([Polygon(p.exterior) for p in ps])
G['KAZ'] = holes_off(G['KAZ'])
FOCUS = {'ETH','RUS','BGD','JPN','BRA','NGA','PAK','IDN','USA','CHN','IND','KAZ','MEX'}
out = {}
for a, g in G.items():
    tol = .01 if a in FOCUS else .05
    s = g.simplify(tol, preserve_topology=True)
    ps = s.geoms if isinstance(s, MultiPolygon) else [s]
    rings = []
    for p in ps:
        if p.area < (1e-4 if a in FOCUS else 2e-3): continue
        rings.append([[round(x, 3), round(y, 3)] for x, y in p.exterior.coords])
        for h in p.interiors: rings.append([[round(x, 3), round(y, 3)] for x, y in h.coords])
    if not rings: continue
    big = max(ps, key=lambda p: p.area); c = big.representative_point()
    out[a] = {'r': rings, 'c': [round(c.x, 2), round(c.y, 2)]}
json.dump(out, open(f'{R}/site/shapes.json', 'w'), separators=(',', ':'))
print(len(out), sum(len(r) for v in out.values() for r in v['r']), 'pts')
