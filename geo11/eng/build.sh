#!/usr/bin/env bash
# ./build.sh EP LANG  -> out/geo_EP_LANG.mp4 (1080x1920, 30 fps, voice + effects + music). Parts: PARTS=2 records two halves in parallel.
set -euo pipefail
cd "$(dirname "$0")"; EP=$1; L=$2; mkdir -p out tmp
python3 sfx.py "$EP" "$L" >/dev/null
END=$(python3 -c "import json;v=json.load(open('vo/ep${EP}_${L}.json'))['segs'];print(round(v[-1]['e']+2.5,3))")
P=${PARTS:-1}
if [ "$P" = 1 ]; then EP=$EP LANG_Q=$L node record.js "tmp/v_${EP}_${L}.mp4" 30 > "tmp/rec_${EP}_${L}.log" 2>&1
else
  H=$(python3 -c "print(round(int($END*30/2)/30,4))")
  EP=$EP LANG_Q=$L node record.js "tmp/v_${EP}_${L}_a.mp4" 30 0 $H > "tmp/rec_${EP}_${L}_a.log" 2>&1 &
  EP=$EP LANG_Q=$L node record.js "tmp/v_${EP}_${L}_b.mp4" 30 $H > "tmp/rec_${EP}_${L}_b.log" 2>&1 &
  wait
  printf "file '%s'\nfile '%s'\n" "$PWD/tmp/v_${EP}_${L}_a.mp4" "$PWD/tmp/v_${EP}_${L}_b.mp4" > "tmp/l_${EP}_${L}.txt"
  ffmpeg -loglevel error -y -f concat -safe 0 -i "tmp/l_${EP}_${L}.txt" -c copy "tmp/v_${EP}_${L}.mp4"
fi
python3 mix.py "$EP" "$L" > "tmp/mix_${EP}_${L}.log"
ffmpeg -hide_banner -loglevel error -y -i "tmp/v_${EP}_${L}.mp4" -i "mix_${EP}_${L}.wav" -map 0:v -map 1:a \
  -vf "scale=in_color_matrix=bt601:out_color_matrix=bt709:in_range=tv:out_range=tv:flags=accurate_rnd+full_chroma_int+bitexact" \
  -c:v libx264 -preset slow -crf 23 -maxrate 2200k -bufsize 4400k -pix_fmt yuv420p -g 60 \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv \
  -c:a aac -b:a 160k -ac 2 -movflags +faststart -shortest "out/geo_${EP}_${L}.mp4"
ls -la "out/geo_${EP}_${L}.mp4"; cat "tmp/mix_${EP}_${L}.log"
