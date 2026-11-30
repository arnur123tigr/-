"""shapes_<reel>.json for the 30.11 remakes (Natural Earth 10m, public domain). Run: python3 shapes.py -> ../<reel>/shapes.json"""
import json
from shapely.geometry import shape, box, Polygon
from shapely.ops import unary_union
from geo import *
C = countries(); U = units()
A1 = feats('ne_10m_admin_1_states_provinces')
def adm1(a3, regions): return unary_union([shape(f['geometry']).buffer(0) for f in A1 if f['properties']['adm0_a3'] == a3 and f['properties']['region'] in regions])
def R(g, t=.03, m=0): return rings(g, t, m)
def bord(keys, t=.03, m=.02): out = []; [out.extend(rings(C[k], t, m)) for k in keys if k in C]; return out
def save(n, S): json.dump(S, open(f'../{n}/shapes.json', 'w')); print(n, {k: len(v) for k, v in S.items()})
EUR = ['FRA','ESP','PRT','DEU','ITA','CHE','AUT','BEL','NLD','LUX','GBR','IRL','DNK','NOR','SWE','FIN','POL','CZE','SVK','HUN','SVN','HRV','BIH','SRB','MNE','ALB','MKD','GRC','BGR','ROU','MDA','UKR','BLR','LTU','LVA','EST','RUS','ISL','AND','MCO','TUR','CYP','CYN','MAR','DZA','TUN','LBY','EGY','SYR','LBN','ISR','JOR','IRQ','IRN','SAU','GEO','ARM','AZE','KOS','PSX']
# 1 Greenland
save('greenland', {'GRL': R(C['GRL'], .05, .3), 'DNK': R(C['DNK'], .01, .005), 'NOR': R(C['NOR'], .04, .05), 'SWE': R(C['SWE'], .03, .05), 'ISL': R(C['ISL'], .03, .05),
  'FRO': R(U['FRO'], .005, 0), 'CAN': R(C['CAN'], .08, 1), 'borders': bord(EUR + ['CAN','USA'], .05, .05)})
# 2 India
ind = unary_union([C['IND'], C['LKA'], C['BGD'], C['NPL'], C['BTN'], C['PAK']])
save('india', {'IND': R(C['IND'], .03, .3), 'SUB': R(ind, .04, .3), 'MDG': R(C['MDG'], .02, .1), 'AFR': R(unary_union([C[k] for k in ['SOM','KEN','TZA','MOZ','ETH','ZAF']]), .05, .5),
  'borders': bord(['IND','PAK','CHN','NPL','BTN','BGD','MMR','AFG','IRN','SOM','KEN','TZA','MOZ','ETH','MDG','ZAF','ZWE','ZMB','MWI','SDN','SSD','EGY','SAU','YEM','OMN','ARE','LKA','THA','LAO','KHM','VNM','TKM','UZB','TJK','KGZ','KAZ','MNG','RUS'], .04, .05)})
# 3 Portugal
prt = C['PRT'].intersection(box(-10, 36.5, -6, 42.3))
lat = lambda g, a, b: g.intersection(box(-20, a, 10, b))
esp = C['ESP'].intersection(box(-10, 35.5, 4.5, 44.5))
cl = adm1('ESP', ['Galicia','Asturias','Cantabria','Castilla y León','País Vasco','La Rioja','Madrid','Castilla-La Mancha','Extremadura','Andalucía','Murcia'])
ar = adm1('ESP', ['Aragón','Cataluña','Valenciana','Islas Baleares']); nav = adm1('ESP', ['Foral de Navarra'])
leon = adm1('ESP', ['Galicia','Asturias','Castilla y León','Extremadura']); cast = adm1('ESP', ['Cantabria','País Vasco','La Rioja','Madrid','Castilla-La Mancha','Andalucía','Murcia'])
gran = adm1('ESP', ['Andalucía']).intersection(box(-5.6, 36, -1.6, 37.6))
S = {'PRT': R(prt, .01, .001), 'PRT1': R(lat(prt, 40.2, 43), .01), 'PRT2': R(lat(prt, 38.6, 43), .01), 'PRT3': R(lat(prt, 37.25, 43), .01),
  'LEON1': R(unary_union([lat(leon, 40.8, 44.5), lat(prt, 40.2, 43)]).difference(lat(prt, 40.2, 43)), .01, .01), 'CAST1': R(lat(cast, 41.3, 44.5), .01, .01),
  'NAV': R(nav, .01), 'ARA1': R(lat(ar, 40.6, 44), .01, .01), 'ARA': R(ar, .01, .01),
  'MOOR1': R(lat(unary_union([esp, prt]), 35, 41.3).difference(lat(prt, 40.2, 43)).difference(lat(ar, 40.6, 44)), .01, .01),
  'MOOR2': R(lat(unary_union([esp, prt]), 35, 39.0).difference(lat(prt, 38.6, 43)).difference(lat(ar, 39.5, 44)), .01, .01),
  'CL2': R(lat(cl, 39.0, 44.5), .01, .01), 'CL3': R(cl.difference(gran), .01, .01), 'GRAN': R(gran, .01, .01), 'ESP': R(esp, .01, .01),
  'borders': bord(['FRA','AND','MAR','DZA'], .02, .01)}
save('portugal', S)
# 4 Guiana
fr = U['FXX']
save('guiana', {'FRA': R(fr, .02, .05), 'GUF': R(U['GUF'], .01, .01), 'nb': {k: R(C[k], .02, .01) for k in ['ESP','BEL','DEU','CHE','ITA','AND','LUX','MCO','SUR','BRA']},
  'GUY': R(C['GUY'], .02, .05), 'SUR': R(C['SUR'], .02, .05), 'SAM': R(unary_union([C[k] for k in ['BRA','ARG','CHL','PER','BOL','PRY','URY','ECU','COL','VEN']]), .08, .5),
  'BRA': R(C['BRA'], .06, .5), 'ESP': R(C['ESP'].intersection(box(-10, 35, 5, 44)), .02, .05), 'PRT': R(C['PRT'].intersection(box(-10, 36, -6, 43)), .02, .02),
  'GBR': R(C['GBR'], .03, .05), 'NLD': R(C['NLD'], .02, .02), 'borders': bord(EUR + ['BRA','ARG','CHL','PER','BOL','PRY','URY','ECU','COL','VEN','GUY','SUR','PAN','CRI','NIC','HND','GTM','MEX','USA','CAN','CUB'], .05, .05)})
# 5 Joan
fra = U['FXX']; eng = adm1('FRA', ['Normandie','Hauts-de-France','Île-de-France'])
aq = adm1('FRA', ['Nouvelle-Aquitaine']).intersection(box(-2, 43.2, 0.6, 45.6))
gb = C['GBR']; engl = gb.intersection(box(-6, 49.9, 2, 55.8))
save('joan', {'FRA': R(fra, .02, .05), 'GBR': R(gb, .03, .02), 'ENG': R(engl, .02, .02), 'ENGFR': R(unary_union([eng, aq]), .02, .02), 'FRFREE': R(fra.difference(unary_union([eng, aq])), .02, .05),
  'borders': bord(EUR, .03, .05)})
# 6 Cyprus
ottoman = unary_union([C[k] for k in ['TUR','GRC','BGR','SRB','BIH','MKD','ALB','MNE','KOS','SYR','LBN','ISR','PSX','JOR','IRQ','CYP','CYN','MDA']] + [C['ROU'].intersection(box(20, 43, 30, 46.5)), C['HUN'].intersection(box(16, 45.5, 22.5, 47.6)), C['HRV'].intersection(box(15, 44.5, 19.5, 46)),
  C['UKR'].intersection(box(29, 44, 36.7, 46.6)), C['GEO'].intersection(box(40, 41, 42.5, 43)), C['EGY'], C['LBY'].intersection(box(9, 29, 26, 34)), C['TUN'], C['DZA'].intersection(box(-2, 33.5, 9, 37.5)),
  C['SAU'].intersection(box(34, 16, 41.5, 30)), C['YEM'].intersection(box(42.5, 12.5, 45.5, 17)), C['IRN'].intersection(box(44, 30, 48.5, 33))]).buffer(.05).buffer(-.05)
grk = unary_union([C['GRC'], Polygon([(26,41),(27.5,41.2),(29,41.2),(30,40.5),(29.5,39.5),(28,38),(28.5,37),(29.8,36.4),(30.6,36.8),(32,36.2),(34.5,36.8),(36,36.9),(36.2,36.2),(33.5,35.8),(32.5,36),(30.5,36.2),(29,36.4),(27.3,36.8),(26.5,38.2),(26.5,39.5),(26,40.2)]), C['CYP'], C['CYN']])
cy = unary_union([U['CYP'], U['CYN'], U['CNM'], U['ESB'], U['WSB']])
save('cyprus', {'CY': R(cy, .003, .0005), 'CYP': R(U['CYP'], .002, .0005), 'CYN': R(U['CYN'], .002, .0005), 'CNM': R(U['CNM'], .001, 0), 'ESB': R(U['ESB'], .001, 0), 'WSB': R(U['WSB'], .001, 0),
  'GRC': R(C['GRC'], .02, .02), 'TUR': R(C['TUR'], .03, .05), 'GBR': R(C['GBR'], .03, .05), 'EU': R(unary_union([C[k] for k in ['FRA','ESP','PRT','DEU','ITA','AUT','BEL','NLD','LUX','IRL','DNK','SWE','FIN','POL','CZE','SVK','HUN','SVN','HRV','GRC','BGR','ROU','LTU','LVA','EST','CYP']]), .04, .1),
  'OTT': R(ottoman, .05, .1), 'GRK': R(grk, .04, .05), 'borders': bord(EUR, .04, .05)})
