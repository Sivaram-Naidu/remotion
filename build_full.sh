#!/bin/bash
# Usage: ./build_full.sh <series> <count>   e.g. ./build_full.sh mcp 5
# Renders <series>-1..N, applies ONE gain to all of them, and merges them into out/<series>-full.mp4.
set -euo pipefail; cd "$(dirname "$0")"; s=$1; n=$2; mkdir -p out/raw; npx tsc -p .
for i in $(seq 1 "$n"); do ./voice/ensure.sh "$s-$i"; done
seq 1 "$n" | xargs -P 2 -I{} npx remotion render "$s-{}" "out/raw/$s-{}.mkv" --codec=h264 --audio-codec=pcm-16 --crf=18 --log=error
./finish.sh "$s" "$n"
