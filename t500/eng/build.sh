#!/usr/bin/env bash
# ./build.sh EP LANG -> out/t500_EP_LANG.mp4 (1080x1920 30 fps; voice + music + effects). PARTS (default 3) records in parallel.
set -euo pipefail
cd "$(dirname "$0")"; EP=$1; L=$2; P=${PARTS:-3}; mkdir -p out tmp/$EP$L
D=tmp/$EP$L
END=$(python3 -c "import json;print(json.load(open('vo/ep${EP}_${L}.json'))['dur'])")
pids=(); for ((k=0;k<P;k++)); do
  A=$(python3 -c "print(round(int($END*30*$k/$P)/30,4))"); B=$(python3 -c "print(round(int($END*30*($k+1)/$P)/30,4) if $k+1<$P else $END+1)")
  EP=$EP LANG_Q=$L node record.js "$D/v$k.mp4" 30 $A $B > "$D/rec$k.log" 2>&1 & pids+=($!)
done
for p in "${pids[@]}"; do wait $p; done
: > $D/list.txt; for ((k=0;k<P;k++)); do echo "file '$PWD/$D/v$k.mp4'" >> $D/list.txt; done
ffmpeg -loglevel error -y -f concat -safe 0 -i $D/list.txt -c copy $D/v.mp4
python3 music.py $D/v0.mp4.cues.json $EP $D > $D/music.log
python3 mix.py $D $L $D/v0.mp4.cues.json vo/ep${EP}_${L}.wav > $D/mix.log
ffmpeg -hide_banner -loglevel error -y -i $D/v.mp4 -i $D/mix_$L.wav -map 0:v -map 1:a \
  -c:v libx264 -preset slow -crf 21 -maxrate 6000k -bufsize 12000k -pix_fmt yuv420p -g 60 \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -c:a aac -b:a 192k -ac 2 -movflags +faststart -shortest out/t500_${EP}_${L}.mp4
ls -la out/t500_${EP}_${L}.mp4; cat $D/mix.log
