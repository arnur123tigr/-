# python3 words.py take.mp3 lang out.json -> [[start,end,word],...] via faster-whisper (local, free)
import sys, json, subprocess, numpy as np
from faster_whisper import WhisperModel
src, lang, out = sys.argv[1:4]; prompt = open(sys.argv[4]).read()[:800] if len(sys.argv) > 4 else None
raw = subprocess.run(['ffmpeg','-loglevel','error','-i',src,'-ar','16000','-ac','1','-f','f32le','-'], capture_output=True, check=True).stdout
a = np.frombuffer(raw, np.float32)
m = WhisperModel('small', device='cpu', compute_type='int8')
segs, _ = m.transcribe(a, language=lang, word_timestamps=True, vad_filter=False, initial_prompt=prompt, condition_on_previous_text=False)
w = [[round(x.start,2), round(x.end,2), x.word.strip()] for s in segs for x in s.words]
json.dump(w, open(out,'w'), ensure_ascii=False); print(len(w), 'words')
