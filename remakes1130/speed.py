"""speed up vo_ru.mp3 and segs.json of a reel by factor k: python3 speed.py reel 1.1"""
import sys, json, subprocess, os
d, k = sys.argv[1], float(sys.argv[2])
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f'{d}/vo_ru.mp3', '-af', f'atempo={k}', '-b:a', '160k', f'{d}/vo_tmp.mp3'], check=True); os.replace(f'{d}/vo_tmp.mp3', f'{d}/vo_ru.mp3')
S = json.load(open(f'{d}/segs.json')); json.dump([[round(a / k, 2), round(b / k, 2), g] for a, b, g in S], open(f'{d}/segs.json', 'w'))
