#!/usr/bin/env bash
# rq.sh LANE NLANES : resumable chunked render of all 10 reels. Chunks of 15 s; done chunks are skipped; a reel is finalised when all its chunks exist.
LANE=$1; N=$2; cd "$(dirname "$0")"; mkdir -p out tmp/ch
CH=15; k=0
fin() { E=$1; L=$2; M=$3
  [ -f out/tauelsiz_${E}_${L}.mp4 ] && return
  rm -rf tmp/ch/lock_${E}_${L}.stale
  for c in $(seq 0 $((M-1))); do [ -f tmp/ch/${E}_${L}_$c.ok ] || return; done
  mkdir tmp/ch/lock_${E}_${L} 2>/dev/null || return
  : > tmp/ch/l_${E}_${L}.txt; for c in $(seq 0 $((M-1))); do echo "file '$PWD/tmp/ch/${E}_${L}_$c.mp4'" >> tmp/ch/l_${E}_${L}.txt; done
  ffmpeg -loglevel error -y -f concat -safe 0 -i tmp/ch/l_${E}_${L}.txt -c copy tmp/v_${E}_${L}.mp4
  python3 sfx.py $E $L >/dev/null; python3 mix.py $E $L > tmp/mix_${E}_${L}.log
  ffmpeg -hide_banner -loglevel error -y -i tmp/v_${E}_${L}.mp4 -i mix_${E}_${L}.wav -map 0:v -map 1:a \
    -vf "scale=in_color_matrix=bt601:out_color_matrix=bt709:in_range=tv:out_range=tv:flags=accurate_rnd+full_chroma_int+bitexact" \
    -c:v libx264 -preset slow -crf 23 -maxrate 2200k -bufsize 4400k -pix_fmt yuv420p -g 60 \
    -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv \
    -c:a aac -b:a 160k -ac 2 -movflags +faststart -shortest out/tauelsiz_${E}_${L}.mp4.part.mp4 && mv out/tauelsiz_${E}_${L}.mp4.part.mp4 out/tauelsiz_${E}_${L}.mp4
  rm -f tmp/v_${E}_${L}.mp4; echo "FINAL $E $L $(date +%T)"; }
for E in 1 2 3 4 5; do for L in kk ru; do
  END=$(python3 -c "import json;v=json.load(open('vo/ep${E}_${L}.json'))['segs'];print(v[-1]['e']+2.5)")
  M=$(python3 -c "import math;print(math.ceil($END/$CH))")
  for c in $(seq 0 $((M-1))); do
    if [ $((k % N)) = $LANE ] && [ ! -f tmp/ch/${E}_${L}_$c.ok ]; then
      EP=$E LANG_Q=$L node record.js tmp/ch/${E}_${L}_$c.mp4 30 $((c*CH)) $(((c+1)*CH)) > tmp/ch/${E}_${L}_$c.log 2>&1 && touch tmp/ch/${E}_${L}_$c.ok && echo "ok $E $L $c $(date +%T)"
    fi; k=$((k+1))
  done
  fin $E $L $M
done; done
# final sweep
for E in 1 2 3 4 5; do for L in kk ru; do
  END=$(python3 -c "import json;v=json.load(open('vo/ep${E}_${L}.json'))['segs'];print(v[-1]['e']+2.5)"); M=$(python3 -c "import math;print(math.ceil($END/$CH))"); fin $E $L $M; done; done
echo LANE_DONE $LANE
