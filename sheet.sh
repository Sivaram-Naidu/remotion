#!/bin/bash
# Usage: ./sheet.sh <id>   Contact sheet with the last moment of every scene, for checking layouts.
set -euo pipefail; cd "$(dirname "$0")"; id=$1
fr=$(python3 -c "
import json;t=json.load(open('projects/$id/timing.json'));a=0;o=[]
for s in t['scenes']: a+=s['duration']+t['gap']; o.append(str(int((a-0.75)*30)))
print(','.join(o))")
rm -rf "out/f-$id"; npx remotion render "$id" "out/f-$id" --frames=$fr --image-format=png --log=error >/dev/null
ffmpeg -v error -y -pattern_type glob -i "out/f-$id/*.png" -vf "scale=960:-1,tile=2x6:padding=8" -frames:v 1 "out/sheet-$id.png"
