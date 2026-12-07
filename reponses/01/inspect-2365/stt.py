import subprocess, numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8')
for l in ['fr','en']:
    raw=subprocess.run(['ffmpeg','-v','error','-i',f'/home/user/ceetyboy-media/reponses/01/out/reponses-01-C-combine-{l}-9x16.mp4','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.float32)
    segs,_=m.transcribe(a,language=l)
    print('##',l,flush=True)
    for s in segs: print(f'{s.start:6.1f}-{s.end:6.1f} {s.text.strip()}',flush=True)
