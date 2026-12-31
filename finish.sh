#!/bin/bash
# Usage: ./finish.sh <series> <count>   Merges out/raw/<series>-1..N.mkv, applies ONE gain to all, writes subtitles and chapter times.
#        ./finish.sh <series> short     Levels out/raw/<series>-short.mkv into out/<series>-short.mp4
set -euo pipefail; cd "$(dirname "$0")"; s=$1; n=$2; L="out/raw/$s-list.txt"; F="out/raw/$s-full.mkv"
level() {
I=$(ffmpeg -hide_banner -i "$F" -map 0:a -af ebur128 -f null - 2>&1 | awk '/^ +I:/{v=$2} END{print v}')
g=$(python3 -c "print(round(-15-($I),2))"); echo "loudness $I LUFS, gain $g dB"
}
fin() { ffmpeg -v error -y -i "$1" -c:v copy -af "volume=${g}dB,aresample=192000,alimiter=limit=0.8:level=false:attack=5:release=80,aresample=48000" -c:a aac -b:a 192k -movflags +faststart "$2"; }
if [ "$n" = short ]; then F="out/raw/$s-short.mkv"; level; fin "$F" "out/$s-short.mp4"; rm -f "$F"; exit; fi
for i in $(seq 1 "$n"); do echo "file '$s-$i.mkv'"; done > "$L"
ffmpeg -v error -y -f concat -safe 0 -i "$L" -c copy "$F"
level
fin "$F" "out/$s-full.mp4" & for i in $(seq 1 "$n"); do fin "out/raw/$s-$i.mkv" "out/$s-$i.mp4" & done; wait
python3 voice/merge_srt.py "$s" "$n"
rm -f "$L" "$F"; for i in $(seq 1 "$n"); do rm -f "out/raw/$s-$i.mkv"; done  # only needed while joining
