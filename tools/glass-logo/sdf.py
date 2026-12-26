# Rasterise the exact brand emblem, inset it by the fillet radius, and store a signed distance grid.
import re,cv2,numpy as np
src=open('../../src/components/ui/Logo.tsx').read()
arr=src[src.index('EMBLEM_ARCS'):src.index('WORDMARK')]
paths=re.findall(r'"(M[^"]+)"',arr)
def flat(d):
    tok=re.findall(r'[MLHVCZ]|-?\d*\.?\d+(?:e-?\d+)?',d); i=0; pts=[]; cur=(0,0); cmd=None
    def f():
        nonlocal i; v=float(tok[i]); i+=1; return v
    while i<len(tok):
        if tok[i].isalpha(): cmd=tok[i]; i+=1
        if cmd=='Z': continue
        if cmd in 'ML': cur=(f(),f()); pts.append(cur)
        elif cmd=='H': cur=(f(),cur[1]); pts.append(cur)
        elif cmd=='V': cur=(cur[0],f()); pts.append(cur)
        elif cmd=='C':
            p1=(f(),f());p2=(f(),f());p3=(f(),f())
            for k in range(1,25):
                t=k/24;u=1-t
                pts.append(tuple(u**3*a+3*u*u*t*b+3*u*t*t*c+t**3*e for a,b,c,e in zip(cur,p1,p2,p3)))
            cur=p3
    return np.array(pts)
R=1.3; N=1024; SS=6; M=N*SS; S=2/34.5058; r=0.03
mask=np.zeros((M,M),np.uint8)
for d in paths:
    p=flat(d); x=(p[:,0]-29.8156/2)*S; y=-(p[:,1]-34.5058/2)*S
    q=np.stack([(x+R)/(2*R)*M-.5,(y+R)/(2*R)*M-.5],1)
    cv2.fillPoly(mask,[np.round(q*16).astype(np.int32)],255,cv2.LINE_8,4)
px=2*R/M
def sd(m):
    a=cv2.distanceTransform(m,cv2.DIST_L2,cv2.DIST_MASK_PRECISE); b=cv2.distanceTransform(255-m,cv2.DIST_L2,cv2.DIST_MASK_PRECISE)
    return (b-a)*px
d0=sd(mask); # soften the curve joints a touch before insetting
d0=cv2.GaussianBlur(d0,(0,0),SS*1.6)
ins=((d0<-r)*255).astype(np.uint8)
d1=sd(ins); d1=cv2.GaussianBlur(d1,(0,0),SS*1.4)
g=cv2.resize(d1,(N,N),interpolation=cv2.INTER_AREA).astype(np.float32)
g.tofile('sdf.bin'); print(g.min(),g.max(),len(paths))
