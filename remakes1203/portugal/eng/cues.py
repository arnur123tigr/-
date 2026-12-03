"""cues_spec.txt (line 1: whoosh beat names, line 2: pop beat names) + beats.json -> out/ru/cues.json for sfx.py"""
import json
B = {k: v + .3 for k, v in json.load(open('beats.json'))['ru'].items()}
L = [l.split() for l in open('cues_spec.txt')]
c = {'dur': round(B['vend'] + 3.2, 2), 'whoosh': [B[k] for k in L[0]] + [B['cta'], B['vend'] + .5], 'pop': [B[k] for k in L[1]] + [B['link']], 'ding': [B['link'] + .5]}
json.dump(c, open('out/ru/cues.json', 'w'))
