#!/bin/bash
# run from reel eng/ folder: ../../build3.sh NAME -> out/NAME_ru.mp4 (4 parallel recording parts)
set -e; N=$1; mkdir -p out/ru tmp
python3 cues.py
cp sfx.py mix.py out/ru/; ffmpeg -loglevel error -y -i vo_ru.mp3 -ar 48000 -ac 1 out/ru/vo.wav
(cd out/ru && python3 sfx.py && python3 mix.py ru)
END=$(python3 -c "import json;print(json.load(open('beats.json'))['ru']['vend']+.3+3.2)")
P=4; for k in $(seq 0 $((P-1))); do S=$(python3 -c "print($END*$k/$P)"); E=$(python3 -c "print($END*($k+1)/$P)"); node record.js tmp/p$k.mp4 30 $S $E > tmp/p$k.log 2>&1 & done; wait
rm -f tmp/list.txt; for k in $(seq 0 $((P-1))); do echo "file 'p$k.mp4'" >> tmp/list.txt; done
ffmpeg -loglevel error -y -f concat -safe 0 -i tmp/list.txt -c copy out/ru/video_silent.mp4
ffmpeg -loglevel error -y -i out/ru/video_silent.mp4 -i out/ru/mix_ru.wav -c:v libx264 -preset medium -crf 22 -maxrate 4500k -bufsize 9000k -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out/${N}_ru.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 out/${N}_ru.mp4
