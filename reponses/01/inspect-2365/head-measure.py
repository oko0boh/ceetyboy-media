import subprocess, numpy as np, sys, json
W,H=1080,940; Y0=980
def frames(path):
    p=subprocess.Popen(['ffmpeg','-v','error','-i',path,'-vf',f'crop={W}:{H}:0:{Y0}','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    while True:
        b=p.stdout.read(W*H*3)
        if len(b)<W*H*3: break
        yield np.frombuffer(b,np.uint8).reshape(H,W,3)
lang=sys.argv[1]; base='/home/user/ceetyboy-media/reponses/01/out/'
J=[f.astype(np.int16) for i,f in zip(range(450),frames(base+f'reponses-01-J-jumeau-{lang}-9x16.mp4'))]
key=lambda f: f[140:420:4, ::4].astype(np.float32)
Jk=np.stack([key(f) for f in J]); out=[]
for i,f in enumerate(frames(base+f'reponses-01-C-combine-{lang}-9x16.mp4')):
    k=key(f); d=np.abs(Jk-k).mean(axis=(1,2,3)); j=int(d.argmin())
    if d[j]>12: continue
    m=np.abs(f.astype(np.int16)-J[j]).max(axis=2)>40
    m[:220,:]=False
    if j<330: m[:,985:]=False; m[:,:600]=False
    elif j<400: m[:,340:]=False
    else: m[:,985:]=False; m[:,:600]=False
    rows=[(r,np.nonzero(m[r])[0]) for r in range(H)]
    ext={r:(int(x.min()),int(x.max())) for r,x in rows if len(x)>=3}
    if not ext: out.append(dict(i=i,t=round(i/30,3),host=False)); continue
    top=min(ext); hw=max(b-a for r,(a,b) in ext.items() if r<top+120)
    neck=None
    for r in range(top+100,top+300):
        if r in ext and ext[r][1]-ext[r][0]<0.4*hw: neck=r; break
    if neck is None: out.append(dict(i=i,t=round(i/30,3),host=True,top=top+Y0,err='noneck',hw=hw)); continue
    xmax=max(ext[r][1] for r in range(top,neck) if r in ext)
    xmin=min(ext[r][0] for r in range(top,neck) if r in ext)
    out.append(dict(i=i,t=round(i/30,3),j=j,host=True,top=top+Y0,neck=neck+Y0,xmax=xmax,xmin=xmin,hw=hw))
json.dump(out,open(f'head-measure-{lang}.json','w'))
h=[r for r in out if 'xmax' in r]
print(lang,len(out),'measured',len(h),'err',sum('err' in r for r in out),'xmax',max(r['xmax'] for r in h),'neck max',max(r['neck'] for r in h),'neck min',min(r['neck'] for r in h))
