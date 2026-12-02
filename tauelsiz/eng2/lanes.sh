#!/usr/bin/env bash
# lanes.sh LANG WAITPID : after WAITPID ends, build episodes 12..16 for LANG one after another and copy each MP4 to project files
L=$1; W=$2; cd "$(dirname "$0")"
while kill -0 "$W" 2>/dev/null; do sleep 20; done
D=/mnt/project-files/animation/geo_ubt_1201
cp -f out/geo_11_${L}.mp4 $D/geo_ubt_11_${L}.mp4 2>/dev/null && echo "copied 11 $L"
for E in 12 13 14 15 16; do
  echo "start $E $L $(date +%T)"; ./build.sh $E $L > tmp/build_${E}_${L}.log 2>&1 || { echo "FAIL $E $L"; continue; }
  cp -f out/geo_${E}_${L}.mp4 $D/geo_ubt_${E}_${L}.mp4 && echo "done $E $L $(date +%T)"
done
