#!/bin/bash
# Usage: ./make.sh <project-id>   Renders, levels audio for YouTube (-14 LUFS) and writes subtitles.
set -euo pipefail
cd "$(dirname "$0")"; id="$1"; mkdir -p out
npx tsc -p .
./voice/ensure.sh "$id"
npx remotion render "$id" "out/$id-raw.mp4" --crf=18 --log=error
ffmpeg -v error -y -i "out/$id-raw.mp4" -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -movflags +faststart "out/$id.mp4"
python3 voice/srt.py "$id"
