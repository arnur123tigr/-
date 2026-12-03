#!/bin/bash
# remusic.sh MIXDIR FINAL_MP4 SEED : new energetic music bed, remix, swap the audio of the finished mp4 (video copied)
set -e; D=$1; F=$(realpath $2); S=$3; cd $D
python3 /home/user/r1203/_tools/drive.py $S
sed -i 's/^VOICE, MUSIC, SFX = -18.0, -[0-9.]*, /VOICE, MUSIC, SFX = -18.0, -23.0, /' mix.py
python3 mix.py ru | grep '^mix_ru.wav'
ffmpeg -loglevel error -y -i $F -i mix_ru.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart ${F%.mp4}_drive.mp4
mv ${F%.mp4}_drive.mp4 $F; echo done $F
