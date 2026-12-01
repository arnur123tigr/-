# ГЕОГРАФИЯ ҰБТ / ЕНТ, episodes 11–16 (KZ + RU)

Code-only reels on a dark satellite globe (Three.js), 1080x1920, 30 fps.

- `txt/epNN_{kk,ru}.txt` voice texts; `tts.py EP LANG` makes the voice (KZ: Microsoft edge-tts kk-KZ-DauletNeural, rate -6%, pitch -3Hz; RU: Piper ru_RU-ruslan-medium, length-scale 1.07) plus word timings in `eng/vo/`.
- `prep_shapes.py` then `prep_families.py` build `shapes.json` (Natural Earth).
- `eng/scene.html` is the engine (globe, captions, common blocks, JAS brand); `eng/ep/epNN.js` holds each episode's scenes.
- `eng/build.sh EP LANG` renders `out/geo_EP_LANG.mp4`; `lanes.sh` queues episodes.
- Not committed (large): `eng/tex/` (world/main/detail satellite textures), `eng/dem.bin`, `eng/vendor/` (three.js r170), `eng/fonts/`, `eng/brand/`; they are the same files as in the kaldan reel folder.
