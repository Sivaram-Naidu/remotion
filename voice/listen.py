"""Find words the voice is likely to say wrongly. Reads {"voice","scenes":[{"key","text"}]} on stdin, prints JSON.
Each scene is spoken, transcribed, and compared by sound, so "12"/"twelve" or same-sounding spellings are not reported."""
import contextlib, difflib, json, re, sys
import numpy as np
job = json.load(sys.stdin)
with contextlib.redirect_stdout(sys.stderr):
    from faster_whisper import WhisperModel
    from kokoro import KPipeline
    pipe = KPipeline(lang_code=job["voice"][0], repo_id="hexgrad/Kokoro-82M"); ear = WhisperModel("small.en", compute_type="int8", cpu_threads=4)
    words = lambda s: re.findall(r"[A-Za-z0-9']+(?:\.\d+)*", s.replace("’", "'"))
    def sound(ws):
        p = pipe.g2p(" ".join(ws))[0] or ""
        return re.sub(r"[^\w]|[ˈˌː]", "", p)
    out = []
    for s in job["scenes"]:
        a = np.concatenate([r.audio.numpy() for r in pipe(s["text"], voice=job["voice"], speed=0.97)])
        a = np.interp(np.arange(0, len(a), 1.5), np.arange(len(a)), a).astype(np.float32)  # 24 kHz to 16 kHz
        heard = words(" ".join(x.text for x in ear.transcribe(a)[0])); said = words(s["text"])
        for op, i, j, k, l in difflib.SequenceMatcher(None, [w.lower() for w in said], [w.lower() for w in heard], autojunk=False).get_opcodes():
            if op == "equal": continue
            x, y = sound(said[i:j]), sound(heard[k:l])
            if len(x) < 2 and len(y) < 2 or difflib.SequenceMatcher(None, x, y).ratio() >= 0.72: continue
            out.append({"key": s["key"], "said": " ".join(said[max(0, i-1):j+1]), "heard": " ".join(heard[max(0, k-1):l+1])})
print(json.dumps(out))
