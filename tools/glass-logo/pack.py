# frames -> packed film (colour above, matte below) + stills with real transparency
import numpy as np,cv2,subprocess,sys,os
O='../../public/img/glass/'
def load(p,n):
    b=np.fromfile(p,np.uint8); return b[-n*n*4:-n*n].reshape(n,n,3),b[-n*n:].reshape(n,n)
def comp(c,m,shadow=True):
    n=m.shape[0]; m=m.astype(np.float32)/255
    if not shadow: return c.astype(np.float32)/255*m[...,None],m
    k=n/900; small=cv2.resize(m,(n//4,n//4),interpolation=cv2.INTER_AREA)
    def cast(dx,dy,b,a):
        M=np.float32([[1,0,dx*k/4],[0,1,dy*k/4]]); return cv2.GaussianBlur(cv2.warpAffine(small,M,small.shape[::-1]),(0,0),b*k/4)*a
    sh=np.maximum(cast(14,38,30,.30),cast(6,14,10,.20)); sh=cv2.resize(sh,(n,n),interpolation=cv2.INTER_LINEAR)
    r=np.minimum(np.arange(n),np.arange(n)[::-1])/(n*.13); r=np.clip(r,0,1); r=r*r*(3-2*r); sh=sh*r[:,None]*r[None,:]
    a=m+sh*(1-m); col=np.float32([.02,.24,.23])
    return c.astype(np.float32)/255*m[...,None]+col*(sh*(1-m))[...,None],a
def still(src,n,dst,size=760,shadow=True,q=84):
    p,a=comp(*load(src,n),shadow); p=cv2.resize(p,(size,size),interpolation=cv2.INTER_AREA); a=cv2.resize(a,(size,size),interpolation=cv2.INTER_AREA)
    c=np.clip(p/np.maximum(a,1e-3)[...,None],0,1); out=(np.dstack([c[...,::-1],a])*255+.5).astype(np.uint8)
    cv2.imwrite(O+dst,out,[cv2.IMWRITE_WEBP_QUALITY,q]); print(dst,os.path.getsize(O+dst)//1024,'KB')
if __name__=='__main__':
    still('iceA.raw',1000,'ice-a.webp'); still('lightA.raw',1000,'still-a.webp')
    if 'film' in sys.argv:
        import glob; fr=sorted(glob.glob('fr/*.raw')); n=len(fr); seq=list(range(n))+list(range(n-2,0,-1)); s=int(n*.42); seq=seq[s:]+seq[:s]
        still(fr[seq[0]],900,'logo-poster.webp',900,q=88)
        P=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','900x1800','-r','30','-i','-','-c:v','libx264','-preset','slow','-crf','25','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-vf','hqdn3d=1.2:1.2:2.5:2.5,scale=out_color_matrix=bt709','-movflags','+faststart',O+'logo.mp4'],stdin=subprocess.PIPE); C={}
        for i in seq:
            if i not in C:
                p,a=comp(*load(fr[i],900)); C[i]=(np.vstack([p,np.repeat(a[...,None],3,2)])*255+.5).clip(0,255).astype(np.uint8).tobytes()
            P.stdin.write(C[i])
        P.stdin.close(); P.wait(); print(len(seq),'frames',os.path.getsize(O+'logo.mp4')//1024,'KB')
