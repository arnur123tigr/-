# adds 1986 oblast borders (approx.) to shapes.json: modern internal oblast lines from Natural Earth admin-1 + hand-traced 1986 lines
import shapefile, json, sys
from shapely.geometry import shape, LineString
from shapely.ops import unary_union, linemerge
src, out = sys.argv[1], sys.argv[2]
S = json.load(open(out))
r = shapefile.Reader(src); f = [x[0] for x in r.fields[1:]]
ob = [(dict(zip(f, s.record)), shape(s.shape.__geo_interface__)) for s in r.shapeRecords()]
ob = [(d, g) for d, g in ob if d['adm0_a3'] == 'KAZ' and d['name'] not in ('Almaty City', 'Astana')]
kaz = unary_union([g for d, g in ob])
inner = unary_union([g.boundary for d, g in ob]).difference(kaz.boundary.buffer(0.03))
inner = linemerge(inner) if inner.geom_type != 'LineString' else inner
lines = []
for l in (inner.geoms if hasattr(inner, 'geoms') else [inner]):
    l = l.simplify(0.02)
    if l.length > 0.3: lines.append([[round(x, 3), round(y, 3)] for x, y in l.coords])
HAND = {  # 1986 oblasts that no longer exist (approximate)
 'Taldykorgan': [[80.3, 43.95], [79.5, 43.85], [78.5, 43.85], [77.6, 43.9], [77.1, 44.0], [76.6, 44.5], [76.0, 45.0], [75.2, 45.4], [74.6, 45.7]],
 'Zhezkazgan': [[69.6, 50.7], [70.6, 49.8], [71.2, 48.8], [72.2, 47.8], [73.0, 46.9], [73.7, 46.3]],
 'Turgai': [[61.3, 51.2], [62.5, 51.5], [64.0, 51.7], [65.5, 51.6], [66.6, 52.0], [67.6, 51.5], [68.3, 50.8], [68.6, 50.1]],
 'Kokshetau': [[66.6, 52.0], [68.0, 52.2], [69.5, 52.4], [71.0, 52.2], [72.4, 52.6], [73.4, 53.3]],
 'Semipalatinsk': [[79.9, 51.5], [81.4, 50.6], [82.0, 49.6], [82.6, 48.8], [83.6, 48.0], [84.6, 47.5], [85.5, 47.15]],
}
S['obl'] = lines + list(HAND.values())
json.dump(S, open(out, 'w'), separators=(',', ':'))
print(len(lines), 'modern lines +', len(HAND), 'hand lines')
