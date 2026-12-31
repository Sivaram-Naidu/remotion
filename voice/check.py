"""Transcribe narration with Whisper to catch mispronunciations: python check.py <project-id>"""
import json, sys
from pathlib import Path
from faster_whisper import WhisperModel
root = Path(__file__).resolve().parent.parent; pid = sys.argv[1]
m = WhisperModel("small.en", compute_type="int8")
for s in json.loads((root/"projects"/pid/"script.json").read_text())["scenes"]:
    seg, _ = m.transcribe(str(root/"public"/pid/f"{s['id']}.wav"))
    print(f"[{s['id']}]\n  script: {s['text']}\n  heard:  {' '.join(x.text.strip() for x in seg)}")
