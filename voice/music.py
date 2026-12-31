"""Very soft, steady background pad. No plucks, bells or beeps. python music.py <project-id>"""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf
root = Path(__file__).resolve().parent.parent; pid = sys.argv[1]
t = json.loads((root/"projects"/pid/"timing.json").read_text())
SR = 24000; dur = sum(s["duration"] + t["gap"] for s in t["scenes"]) + 1.5; n = int(dur*SR)
chords = [[41,48,53,57],[38,45,53,57],[46,53,58,62],[43,48,55,58]]   # low and warm, top note below middle C-ish
L, X = 14.0, 6.0; mix = np.zeros(n)
for i in range(int(dur/L)+1):
    a = int(i*L*SR); m = min(int((L+X)*SR), n-a)
    if m <= 0: break
    x = np.arange(m)/SR
    env = np.sin(np.pi/2*np.clip(x/X,0,1))**2*np.sin(np.pi/2*np.clip((L+X-x)/X,0,1))**2
    for k,note in enumerate(chords[i%4]):
        f = 440*2**((note-69)/12)
        mix[a:a+m] += env*(np.sin(2*np.pi*f*x+k)+.12*np.sin(4*np.pi*f*x+k))/(1+.25*k)
s = np.arange(n)/SR
mix *= np.clip(s/4,0,1)*np.clip((dur-s)/4,0,1)
sf.write(root/"public"/pid/"music.wav", mix/np.sqrt(np.mean(mix**2))*10**(-24/20), SR)
