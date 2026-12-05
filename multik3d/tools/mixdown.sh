#!/bin/bash
# mixdown.sh voice.mp3 sfx.wav music.wav out.wav lead dur
V=$1; S=$2; M=$3; O=$4; LEAD=${5:-0.2}; DUR=$6; D=$(python3 -c "print(int($LEAD*1000))")
ffmpeg -loglevel error -y -i "$V" -i "$S" -i "$M" -filter_complex "\
[0:a]aresample=48000,aformat=channel_layouts=mono,highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=11,adelay=${D}:all=1,apad,atrim=0:${DUR},asplit=2[v][vk];\
[1:a]aresample=48000,volume=-5dB[s];[2:a]aresample=48000,volume=-8dB[m];\
[s][m]amix=inputs=2:normalize=0[bed];[bed][vk]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=350[bd];\
[v]volume=1.0[vv];[vv][bd]amix=inputs=2:normalize=0,atrim=0:${DUR},loudnorm=I=-14:TP=-1.5:LRA=7[o]" -map "[o]" -ar 48000 -ac 2 "$O"
