"""Subtitles for each chapter and the merged video, plus YouTube chapter times."""
import json, subprocess, sys, re
from pathlib import Path
root = Path(__file__).resolve().parent.parent; s, n = sys.argv[1], int(sys.argv[2])
ts = lambda x: (lambda m: "%02d:%02d:%02d,%03d" % (m//3600000, m//60000%60, m//1000%60, m%1000))(round(x*1000))
off, allc, marks = 0.0, [], []
def write(p, cues): p.write_text("\n".join(f"{i}\n{ts(a)} --> {ts(b)}\n{x}\n" for i,(a,b,x) in enumerate(cues,1)))
for i in range(1, n+1):
    d = root/"projects"/f"{s}-{i}"; t = json.loads((d/"timing.json").read_text()); at, cues = 0.0, []
    for sc in t["scenes"]:
        cur = []
        for w in sc["words"]:
            cur.append(w); x = " ".join(k["text"] for k in cur)
            if len(x) > 60 or x[-1] in ".?!:" or (len(x) > 38 and x[-1] == ",") or w is sc["words"][-1]:
                cues.append((at+cur[0]["start"], at+w["end"], x)); cur = []
        at += sc["duration"] + t["gap"]
    write(root/"out"/f"{s}-{i}.srt", cues); allc += [(a+off, b+off, x) for a,b,x in cues]
    marks.append(f"{int(off//60)}:{int(off%60):02d} {json.loads((d/'script.json').read_text())['title']}")
    off += float(subprocess.check_output(["ffprobe","-v","error","-select_streams","v","-show_entries","format=duration","-of","csv=p=0",str(root/"out"/"raw"/f"{s}-{i}.mkv")]))
write(root/"out"/f"{s}-full.srt", allc); (root/"out"/f"{s}-youtube-chapters.txt").write_text("\n".join(marks)+"\n"); print("\n".join(marks), "\ntotal", round(off,1))
