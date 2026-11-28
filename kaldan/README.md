# kaldan — «Қалдан-Бошоқты: Жетісу 3 жылда» (KZ)
Dzungar war series, part between Орбұлақ (1643) and Ақтабан шұбырынды (1723): Galdan Boshugtu's invasion of Zhetysu 1681–1684, his camp moved
into the Ile valley, the Shu as the border under Tauke khan, Galdan's defeat by the Qing (1696). JAS EDUCATION brand, dark satellite globe,
one continuous camera flight, karaoke captions, section headers, «Айтпақшы» plate, «ҰБТ-ға есте сақта» card, «Келесі бөлімде» teaser. 1080x1920 30 fps, ~104 s.

- Engine: Three.js satellite globe from `syrym/` (<- orda/ <- kulja/ <- semey/ <- kaganat/): `scene.html` deterministic `render(t)`, `record.js`, `snap.js`.
- Map: `tex/world.jpg`, `tex/main.jpg`, `dem.bin` from syrym/; `tex/detail.jpg` (Zhetysu + Dzungaria, NASA Blue Marble C1 + Terrarium z8 relief) and the
  shapes (Zhetysu, Dzungar Khanate, Kazakh Khanate, Qing, the Shu and Ile rivers, lakes) by `prep_kaldan.py`. All historical areas are hand-drawn approximations.
- Portraits: `img/qaldan.jpg`, `img/tauke.jpg` — Higgsfield Nano Banana Pro (labelled «ЖИ бейнесі» in the frame).
- Voice: ElevenLabs «Ерсұлтан» (eleven_v4, one take, `vo_kk_take.mp3`). `prep_vo.py` shortens long pauses; `ubt_splice.py` swaps the four «ҰБТ» spots
  for clips of a short second take spelled «Ұу-Бе-Те» (`ubt/variants.mp3`). `words.py` (faster-whisper medium) -> `w_kk.json`; `timing.py` -> `vo_kk.wav`, `beats.json`.
- Sound: `sfx.py` (synth effects + music bed), `mix.py` (voice-led mix, -14 LUFS). Build: `./build.sh kk` -> `kaldan_kk.mp4`.
- Facts: script sources (lesson 27 «Қазақ-жоңғар соғыстары»; Galdan's Tibet years, title from the Dalai Lama, Tauke khan from 1680, defeat 1696, death 1697).
