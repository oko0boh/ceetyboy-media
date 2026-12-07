import subprocess, numpy as np, sys, json
W,H,Y0=1080,400,560
lang=sys.argv[1]; V=f'/home/user/ceetyboy-media/reponses/01/out/reponses-01-C-combine-{lang}-9x16.mp4'
p=subprocess.Popen(['ffmpeg','-v','error','-i',V,'-vf',f'crop={W}:{H}:0:{Y0}','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
prev=None; ch=[]; i=0; boxes={}
while True:
    b=p.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    f=np.frombuffer(b,np.uint8).reshape(H,W,3).astype(np.int16)
    # caption box: bright yellow-ish/white rows; text dark
    if prev is not None:
        d=(np.abs(f-prev).max(axis=2)>60).mean()
        if d>0.004: ch.append((i,round(i/30,3),round(float(d),4)))
    # box extent: pixels close to box colour (sample later)
    prev=f; i+=1
print(lang,'frames',i,'changes',len(ch)); 
for c in ch: print(c)
S=set(c[0] for c in ch)
iso=[c[0] for c in ch if c[0]-1 not in S and c[0]+1 not in S]
# plus starts of runs (a caption can change at the start of a motion run)
starts=[c[0] for c in ch if c[0]-1 not in S and c[0]+1 in S]
json.dump(dict(iso=iso,starts=starts,n=i),open(f'capchanges-{lang}.json','w'))
print('iso',iso); print('run starts',starts)
