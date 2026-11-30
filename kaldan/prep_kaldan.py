"""Map assets of the «Қалдан-Бошоқты: Жетісу 3 жылда» reel, on top of the syrym/ files (tex/world.jpg, tex/main.jpg, dem.bin, shapes.json).
  tex/detail.jpg  Zhetysu and Dzungaria, lon 66..86, lat 39..48, 120 px/deg (NASA Blue Marble C1 + Terrarium z8 relief; fetch: see README)
  shapes.json     + hand-drawn approximations (1680s): zhet (Zhetysu), dzh (the Dzungar Khanate), kzkh (the Kazakh Khanate),
                  qing (the Qing empire, China proper + Inner Mongolia), the Shu and the Ile rivers, Balkhash / Alakol / Issyk-Kul outlines.
Usage: python3 prep_kaldan.py [tex] [vec]"""
import json, sys
import numpy as np
from PIL import Image
from shapely.geometry import Polygon, shape
from shapely.ops import unary_union
import mapkit as mk
DETAIL = (66.0, 86.0, 39.0, 48.0, 120)
rnd = lambda cs: [[round(x, 3), round(y, 3)] for x, y in cs]


def make_tex():
    lon0, lon1, lat0, lat1, ppd = DETAIL
    img = np.asarray(mk.bm_region(*DETAIL)).astype(np.float32) / 255
    rel, hm = mk.relief(lon0, lon1, lat0, lat1, ppd, 8, 3.0, 10)
    Image.fromarray((mk.grade(img, rel, hm) * 255 + .5).astype(np.uint8)).save('tex/detail.jpg', quality=88, subsampling=0)
    print('detail.jpg', img.shape)


def rings(g, minA=.02):
    ps = [g] if isinstance(g, Polygon) else list(g.geoms)
    return [rnd(p.exterior.coords) for p in ps if p.area > minA]


def make_vec():
    S = json.load(open('shapes.json'))
    kz = Polygon(S['kz'][0]).buffer(0)
    lakes = {}
    for f in json.load(open('data/ne_10m_lakes.geojson'))['features']:
        n = f['properties'].get('name') or ''
        for k, key in (('Balkhash', 'balk'), ('Alakol', 'alak'), ('Issyk', 'issyk'), ('Sasykkol', 'sasyk')):
            if k in n: lakes.setdefault(key, []).append(shape(f['geometry']).buffer(0))
    for k, v in lakes.items(): S[k] = rings(unary_union(v).simplify(.01), .005)
    water = unary_union([g for v in lakes.values() for g in v])
    # Zhetysu: south of Balkhash, between the Shu and the Dzungarian Alatau / the Tian Shan
    zhet = Polygon([(73.6, 45.4), (74.3, 46.25), (75.6, 46.6), (77.2, 46.45), (78.6, 46.4), (79.7, 46.6), (80.9, 46.2), (81.7, 45.9), (82.5, 45.35),
                    (81.6, 45.1), (80.5, 45.0), (80.2, 44.5), (80.35, 43.6), (80.2, 42.9), (79.1, 42.75), (77.6, 42.85), (76.2, 42.85),
                    (75.0, 42.75), (74.0, 42.85), (73.4, 43.4), (73.2, 44.3)]).difference(water)
    S['zhet'] = rings(zhet); c = zhet.centroid; S['zhet_c'] = [round(c.x, 3), round(c.y, 3)]
    # the Dzungar Khanate (core, before 1681): Dzungaria, the Ile upstream, the Tarbagatai, the Altai
    dzh = Polygon([(82.5, 45.35), (82.3, 46.5), (83.0, 47.4), (85.5, 48.6), (87.5, 49.4), (90.0, 49.6), (92.5, 48.9), (95.0, 47.6), (96.3, 46.0),
                   (95.6, 44.4), (93.5, 43.6), (90.5, 43.2), (88.0, 42.6), (85.0, 42.3), (82.5, 42.3), (80.6, 42.4), (80.2, 42.9), (80.35, 43.6),
                   (80.2, 44.5), (80.5, 45.0), (81.6, 45.1)]).difference(water)
    S['dzh'] = rings(dzh); c = dzh.centroid; S['dzh_c'] = [round(c.x, 3), round(c.y, 3)]
    # the Kazakh Khanate (approx.): today's Kazakhstan west of Zhetysu and the Irtysh
    east = Polygon([(73.6, 45.4), (74.3, 46.25), (77, 47.2), (80.5, 49.0), (83.5, 51.2), (88, 51.2), (88, 40), (73.2, 40), (73.2, 44.3)])
    kzkh = kz.difference(east.union(zhet)).difference(water)
    kzkh = max(kzkh.geoms, key=lambda p: p.area) if not isinstance(kzkh, Polygon) else kzkh
    S['kzkh'] = rings(kzkh, .5); c = kzkh.centroid; S['kzkh_c'] = [round(c.x, 3), round(c.y, 3)]
    # the Qing empire, 1690s (approx.): China proper, Manchuria, Inner Mongolia
    qing = Polygon([(98.5, 39.8), (101.5, 41.8), (105.5, 42.2), (111.5, 43.6), (117.5, 45.5), (120.5, 47.6), (124.5, 50.5), (127.5, 50.3), (130.5, 48.3),
                    (134.5, 48.2), (133.5, 45.0), (131.0, 42.6), (129.5, 42.2), (125.0, 40.0), (121.6, 39.0), (121.2, 40.9), (118.5, 39.0),
                    (119.3, 37.2), (122.5, 37.3), (120.4, 35.3), (120.8, 32.2), (121.9, 30.9), (120.5, 27.8), (119.0, 25.4), (116.5, 23.0),
                    (113.5, 22.2), (110.3, 20.5), (109.5, 21.6), (106.6, 21.8), (104.2, 22.8), (101.6, 21.5), (99.2, 22.4), (98.3, 24.6),
                    (97.8, 27.6), (99.0, 29.6), (98.6, 32.6), (99.5, 35.0), (97.2, 37.0)])
    S['qing'] = rings(qing); c = qing.centroid; S['qing_c'] = [round(c.x, 3), round(c.y, 3)]
    # rivers (hand-drawn along the valleys; Natural Earth has no Shu and only a piece of the Ile)
    S['shu'] = [[75.85, 42.15], [76.05, 42.5], [75.65, 42.75], [75.3, 42.85], [74.9, 42.93], [74.5, 42.97], [74.1, 43.1], [73.85, 43.35],
                [73.72, 43.6], [73.3, 43.95], [72.8, 44.3], [72.2, 44.6], [71.5, 44.85], [70.8, 45.0], [70.0, 45.1], [69.2, 45.05]]
    S['ile'] = [[82.6, 43.3], [82.0, 43.55], [81.3, 43.85], [80.6, 43.98], [80.0, 44.0], [79.2, 43.92], [78.3, 43.85], [77.6, 43.82], [77.13, 43.9],
                [76.75, 44.1], [76.3, 44.4], [75.8, 44.75], [75.35, 45.1], [74.95, 45.45], [74.6, 45.85]]
    json.dump(S, open('shapes.json', 'w'), separators=(',', ':'))
    print({k: len(S[k]) for k in ('zhet', 'dzh', 'kzkh', 'qing', 'balk', 'alak', 'issyk')}, S['zhet_c'], S['dzh_c'], S['kzkh_c'], S['qing_c'])


if __name__ == '__main__':
    a = sys.argv[1:] or ['tex', 'vec']
    if 'vec' in a: make_vec()
    if 'tex' in a: make_tex()
