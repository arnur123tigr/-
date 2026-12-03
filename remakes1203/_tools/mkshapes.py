import json, sys
sys.path.insert(0, '/home/user/r1130b/remakes1130/_eng')
from geo import *
from shapely.geometry import shape, box, Polygon, mapping
from shapely.ops import unary_union
C = countries()
A1 = feats('ne_10m_admin_1_states_provinces')
def st(a3, names): return unary_union([shape(f['geometry']).buffer(0) for f in A1 if f['properties']['adm0_a3'] == a3 and f['properties']['name'] in names])
def adm(a3): return unary_union([shape(f['geometry']).buffer(0) for f in A1 if f['properties']['adm0_a3'] == a3])
def land(bb, tol):
    g = unary_union([v.intersection(box(*bb)) for v in C.values() if v.intersects(box(*bb))]); return rings(g, tol, tol * tol * 4)
def bord(bb, tol):
    out = []
    for v in C.values():
        if v.intersects(box(*bb)): out += lines(v.intersection(box(*bb)).boundary, tol) if v.intersection(box(*bb)).boundary.geom_type == 'LineString' else [l for g in polys(v.intersection(box(*bb)).boundary) for l in lines(g, tol)]
    return out
which = sys.argv[1]; S = {}
if which == 'mexico':
    bb = (-175, -10, -45, 80); S['land'] = land(bb, .06)
    l48 = C['USA'].intersection(box(-126, 24, -66, 50))
    TX = st('USA', ['Texas']); CA = st('USA', ['California'])
    ces = unary_union([st('USA', ['California', 'Nevada', 'Utah', 'Arizona', 'New Mexico']), st('USA', ['Colorado']).intersection(box(-110, 30, -105.8, 42)), st('USA', ['Wyoming']).intersection(box(-112, 40, -107, 42.5))])
    ore = st('USA', ['Washington', 'Oregon', 'Idaho'])
    early = l48.difference(TX.buffer(.01)).difference(ces.buffer(.01)).difference(ore.buffer(.01))
    dis = Polygon([(-97.4, 27.85), (-97.15, 25.95), (-97.7, 26.0), (-98.6, 26.25), (-99.5, 27.5), (-100.5, 28.7), (-100.0, 29.2), (-98.5, 28.4)])
    S.update(USA=rings(l48, .05, .05), MEX=rings(C['MEX'], .05, .05), TX=rings(TX, .04), CA=rings(CA, .04), CES=rings(ces, .04), ORE=rings(ore, .04), EARLY=rings(early, .05, .3), OLDMEX=rings(unary_union([C['MEX'], TX, ces]), .05, .05), DIS=rings(dis, .01), LOST=rings(unary_union([TX, ces]), .05, .05))
    S['borders'] = bord(bb, .05)
if which == 'borneo':
    bb = (80, -40, 155, 45); S['land'] = land(bb, .03)
    sar = st('MYS', ['Sarawak']); sab = st('MYS', ['Sabah', 'Labuan']); brn = C['BRN']
    kal = unary_union([shape(f['geometry']).buffer(0) for f in A1 if f['properties']['adm0_a3'] == 'IDN' and 'Kalimantan' in f['properties']['name']])
    isl = unary_union([sar, sab, brn, kal]).buffer(.02).buffer(-.02)
    big = max(polys(isl), key=lambda p: p.area)
    S.update(BOR=rings(big, .02, .5), SAR=rings(sar, .02, .05), SAB=rings(sab, .02, .05), BRN=rings(brn, .01), KAL=rings(kal, .02, .05),
             IDN=rings(C['IDN'], .03, .05), MYS=rings(C['MYS'], .03, .05), PHL=rings(C['PHL'], .03, .05))
    # comparison shapes (Greenland, New Guinea) in lon/lat
    S['GRL'] = rings(C['GRL'], .15, 2); ng = unary_union([C['PNG'], adm('IDN').intersection(box(130.5, -11, 141.1, 0))]); S['NG'] = rings(max(polys(ng.buffer(.02).buffer(-.02)), key=lambda p: p.area), .05, 1)
    S['borders'] = bord(bb, .03)
if which in ('ring', 'pacific'):
    bb = (-180, -85, 180, 85); S['land'] = land(bb, .25)
    S['borders'] = []
    if which == 'ring':
        pb = json.load(open('/home/user/data/pb2002.json'))
        S['plates'] = [[[round(x, 2), round(y, 2)] for x, y in f['geometry']['coordinates']] for f in pb['features'] if f['geometry']['type'] == 'LineString']
if which == 'pacific': S['TX'] = rings(st('USA', ['Texas']), .05)
json.dump(S, open(sys.argv[2], 'w'), separators=(',', ':'))
print({k: len(v) for k, v in S.items()})
