import sys, json, subprocess, numpy as np
def load(p):
    raw=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.int16).astype(np.float32)/32768
from faster_whisper import WhisperModel
m = WhisperModel(sys.argv[1], device="cpu", compute_type="int8")
out = {}
for p in sys.argv[3:]:
    segs, info = m.transcribe(load(p), language=sys.argv[2] if sys.argv[2] != "auto" else None, word_timestamps=True)
    ws = [(w.start, w.end, w.word) for s in segs for w in s.words]
    out[p] = ws
    print(p, " ".join(f"[{a:.2f}]{t.strip()}" for a,b,t in ws), flush=True)
json.dump(out, open("stt-words.json","a"))
