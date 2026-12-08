# River systems source -> mouth from Natural Earth 10m rivers_lake_centerlines (raw.githubusercontent.com/nvkelso/natural-earth-vector)
# Graph of all centerlines; shortest path weighted to prefer the named stems; small gaps bridged. -> rivers.json
import json, math, heapq, sys, collections
import shapefile
NE = '/tmp/ne/'
r = shapefile.Reader(NE + 'ne_10m_rivers_lake_centerlines')
FEAT = [(sr.record['name'] or '', sr.record['name_en'] or '', [[list(p) for p in sr.shape.points[a:b]] for a, b in zip(sr.shape.parts, list(sr.shape.parts[1:]) + [len(sr.shape.points)])]) for sr in r.iterShapeRecords()]
def hv(a, b):
    la = math.radians((a[1] + b[1]) / 2); return math.hypot((a[0] - b[0]) * math.cos(la), a[1] - b[1]) * 111.2
SYS = {  # key: (bbox lon0,lat0,lon1,lat1), names, source, mouth, extra (manual lon/lat) prepend/append, manual bridges
 'amur':   ((105, 40, 145, 56), ['Herlen', 'Argun', 'Hailar', 'Amur', 'Heilong'], (108.6, 48.7), (141.0, 52.9), [], [(141.0, 52.9), (141.45, 52.95)], []),
 'congo':  ((10, -16, 35, 6), ['Chambeshi', 'Luapula', 'Luvua', 'Lualaba', 'Congo', 'Bangweulu', 'Mweru'], (31.6, -9.3), (12.4, -6.05), [], [(12.2, -6.05)], []),
 'parana': ((-62, -36, -42, -14), ['Paranaíba', 'Paraná', 'Parana'], (-46.5, -18.8), (-58.4, -34.0), [], [(-57.9, -34.4), (-57.0, -34.8)], []),
 'irtysh': ((60, 44, 92, 63), ['Ertix', 'Ertis', 'Irtysh', 'Zaysan', 'Bukhtarma'], (89.6, 47.6), (69.05, 61.05), [], [], []),
 'ob':     ((60, 50, 90, 68), ['Ob', 'Ob’', 'Biya', 'Katun'], (85.05, 52.5), (69.6, 66.6), [], [(71.2, 66.9), (72.6, 67.6), (73.9, 69.0), (74.2, 70.3), (73.2, 71.4), (73.6, 72.6)], []),
 'huang':  ((94, 32, 121, 42), ['Huang', 'Yellow'], (95.9, 34.6), (119.2, 37.75), [], [], []),
 'yenisei':((80, 46, 112, 73), ['Ider', 'Selenga', 'Angara', 'Yenisey', 'Yenisei'], (97.3, 48.4), (82.6, 70.0), [], [(82.0, 71.0), (80.9, 72.3), (80.2, 73.0)], [((106.35, 52.2), (104.85, 51.87))]),
 'missmiss':((-115, 28, -85, 50), ['Missouri', 'Mississippi', 'Jefferson'], (-111.5, 45.9), (-89.3, 29.2), [], [(-89.15, 29.0)], []),
 'yangtze':((88, 24, 123, 36), ['Tongtian', 'Jinsha', 'Chang', 'Yangtze', 'Tuotuo'], (91.0, 33.4), (121.7, 31.5), [], [(122.2, 31.3)], []),
 'amazon': ((-78, -18, -48, 4), ['Apurímac', 'Ene', 'Tambo', 'Ucayali', 'Amazonas', 'Amazon', 'Solim'], (-71.6, -15.3), (-51.0, -0.6), [], [(-50.2, -0.1), (-49.6, 0.3)], []),
 'nile':   ((22, -5, 37, 32), ['Kagera', 'Victoria', 'Albert', 'Bahr el Jebel', 'Bahr el Abyad', 'White Nile', 'Nile', 'Kyoga'], (29.6, -2.6), (31.0, 31.0), [], [(31.05, 31.25), (31.2, 31.5)], []),
}
out = {}
for key, (bb, names, src, mouth, pre, post, bridges) in SYS.items():
    G = collections.defaultdict(list); deg = collections.Counter(); pts = {}
    def nid(p): k = (round(p[0], 4), round(p[1], 4)); pts[k] = k; return k
    for n, ne, parts in FEAT:
        good = any(x.lower() in (n + ' ' + ne).lower() for x in names); f = 1 if good else 4
        for line in parts:
            if not any(bb[0] <= p[0] <= bb[2] and bb[1] <= p[1] <= bb[3] for p in line): continue
            ids = [nid(p) for p in line]; deg[ids[0]] += 1; deg[ids[-1]] += 1
            for a, b in zip(ids, ids[1:]):
                if a == b: continue
                w = hv(a, b) * f; G[a].append((b, w)); G[b].append((a, w))
    ends = [k for k in pts if deg[k] >= 1]
    for i, a in enumerate(ends):          # bridge small gaps between line ends
        for b in ends[i + 1:]:
            d = hv(a, b)
            if 0 < d < 160: w = d * (3 if d < 45 else 8); G[a].append((b, w)); G[b].append((a, w))
    for a, b in bridges:
        a, b = nid(a), nid(b); w = hv(a, b)
        for q in (a, b):
            m = min((k for k in pts if k != q and G[k]), key=lambda k: hv(k, q)); G[q].append((m, hv(m, q))); G[m].append((q, hv(m, q)))
        G[a].append((b, w)); G[b].append((a, w))
    near = lambda q: min((k for k in pts if G[k]), key=lambda k: hv(k, q))
    s, t = near(src), near(mouth)
    D = {s: 0}; prev = {}; hq = [(0, s)]
    while hq:
        d, u = heapq.heappop(hq)
        if u == t: break
        if d > D[u]: continue
        for v, w in G[u]:
            if d + w < D.get(v, 1e18): D[v] = d + w; prev[v] = u; heapq.heappush(hq, (d + w, v))
    path = [t]
    while path[-1] != s: path.append(prev[path[-1]])
    path = [list(p) for p in pre] + [list(p) for p in path[::-1]] + [list(p) for p in post]
    L = sum(hv(a, b) for a, b in zip(path, path[1:]))
    out[key] = [[round(p[0], 3), round(p[1], 3)] for p in path]
    print(f'{key:9s} {len(path):5d} pts  {L:7.0f} km (NE geometry)  src {path[0]} mouth {path[-1]}')
# Kazakhstan rivers for the opening (named features, all parts)
KZ = {'irtysh_kz': ['Ertis', 'Irtysh', 'Ertix'], 'syr': ['Syr Dar'], 'ili': ['Ile'], 'ural': ['Ural']}
for k, nm in KZ.items():
    out[k] = [[[round(p[0], 3), round(p[1], 3)] for p in line] for n, ne, parts in FEAT for line in parts if any(x.lower() in (n + ' ' + ne).lower() for x in nm) and all(40 < p[0] < 92 and 36 < p[1] < 60 for p in line)]
    print(k, len(out[k]), 'parts')
json.dump(out, open('rivers.json', 'w'))
