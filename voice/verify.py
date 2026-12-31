"""Check spoken-word timing in a finished video against the plan: python verify.py <series> <chapter>"""
import json, re, sys, difflib
from faster_whisper import WhisperModel
s, i = sys.argv[1], sys.argv[2]; n = lambda w: re.sub(r"\W", "", w).lower()
t = json.load(open(f"projects/{s}-{i}/timing.json")); at, exp = 0.0, []
for sc in t["scenes"]:
    exp += [(n(w["text"]), at+w["start"]) for w in sc["words"]]; at += sc["duration"]+t["gap"]
seg, _ = WhisperModel("small.en", compute_type="int8", cpu_threads=2).transcribe(f"out/{s}-{i}.mp4", word_timestamps=True)
got = [(n(w.word), float(w.start)) for x in seg for w in x.words]
m = [(abs(exp[b.a+k][1]-got[b.b+k][1])) for b in difflib.SequenceMatcher(None, [e[0] for e in exp], [g[0] for g in got], autojunk=False).get_matching_blocks() for k in range(b.size)]
m.sort(); print(f"{s}-{i}: matched {len(m)}/{len(exp)} words, median offset {m[len(m)//2]:.2f}s, 95% within {m[int(len(m)*.95)]:.2f}s, max {m[-1]:.2f}s")
