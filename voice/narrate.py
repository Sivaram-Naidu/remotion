"""Narrate a script: python narrate.py <project-id>
Writes public/<id>/<scene>.wav and projects/<id>/timing.json (word timings, seconds)."""
import json, sys, re
from pathlib import Path
import numpy as np, soundfile as sf
from kokoro import KPipeline
root = Path(__file__).resolve().parent.parent
pid = sys.argv[1]
script = json.loads((root / "projects" / pid / "script.json").read_text())
out = root / "public" / pid; out.mkdir(parents=True, exist_ok=True)
SR = 24000
pipe = KPipeline(lang_code=script["voice"][0], repo_id="hexgrad/Kokoro-82M")
scenes = []
for s in script["scenes"]:
    audio, words, offset = [], [], 0.0
    for r in pipe(s["text"], voice=script["voice"], speed=script["speed"]):
        a = r.audio.numpy()
        for t in r.tokens or []:
            if t.start_ts is None or not re.search(r"\w", t.text): 
                if words: words[-1]["text"] += t.text
                continue
            words.append({"text": t.text, "start": round(offset + t.start_ts, 3), "end": round(offset + t.end_ts, 3)})
        audio.append(a); offset += len(a) / SR
    a = np.concatenate(audio)
    sf.write(out / f"{s['id']}.wav", a, SR)
    scenes.append({"id": s["id"], "file": f"{pid}/{s['id']}.wav", "duration": round(len(a) / SR, 3), "words": words})
    print(s["id"], scenes[-1]["duration"], "s")
(root / "projects" / pid / "timing.json").write_text(json.dumps({"gap": script["gap"], "scenes": scenes}, indent=1))
print("total", sum(x["duration"] + script["gap"] for x in scenes))
