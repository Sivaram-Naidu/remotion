"""Write out/<id>.srt from the word timings: python srt.py <project-id>"""
import json, sys
from pathlib import Path
root = Path(__file__).resolve().parent.parent; pid = sys.argv[1]
t = json.loads((root/"projects"/pid/"timing.json").read_text())
ts = lambda s: "%02d:%02d:%02d,%03d" % (s//3600, s%3600//60, s%60, round(s%1*1000)%1000)
cues, at = [], 0.0
for s in t["scenes"]:
    cur = []
    for w in s["words"]:
        cur.append(w); txt = " ".join(x["text"] for x in cur)
        if len(txt) > 60 or w["text"][-1] in ".?!:" or w is s["words"][-1]:
            cues.append((at+cur[0]["start"], at+w["end"], txt)); cur = []
    at += s["duration"] + t["gap"]
(root/"out"/f"{pid}.srt").write_text("\n".join(f"{i}\n{ts(a)} --> {ts(b)}\n{x}\n" for i,(a,b,x) in enumerate(cues,1)))
