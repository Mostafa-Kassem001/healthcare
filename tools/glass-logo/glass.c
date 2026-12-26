// Specular path tracer for a rounded extrusion of the Clinicy emblem. Units: emblem height = 2.
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
typedef struct{float x,y,z;}V;
static inline V v(float a,float b,float c){V r={a,b,c};return r;}
static inline V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);}
static inline V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V mul(V a,float s){return v(a.x*s,a.y*s,a.z*s);}
static inline V mv(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline V nrm(V a){return mul(a,1.f/sqrtf(dot(a,a)));}
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
static inline float ss(float a,float b,float x){float t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t);}
static inline V mix(V a,V b,float t){return add(mul(a,1-t),mul(b,t));}
#define N 1024
#define R 1.3f
static float G[N*N]; static const float RAD=0.03f; static float HZ=0.195f;
static int DARK=0; static int SCENE=0; /*1 photo on the right, studio left; 2 ice glass on brand gradient*/
#define PW 694
#define PH 860
static unsigned char PHO[PW*PH*3];
static float ct,st,cx,sx; // object rotation: Ry(theta) then Rx(tilt)
static inline V toObj(V p){ V a=v(p.x,cx*p.y+sx*p.z,-sx*p.y+cx*p.z); return v(ct*a.x-st*a.z,a.y,st*a.x+ct*a.z);} 
static inline V toWorld(V p){ V a=v(ct*p.x+st*p.z,p.y,-st*p.x+ct*p.z); return v(a.x,cx*a.y-sx*a.z,sx*a.y+cx*a.z);} 
static inline float g2(float x,float y){
  float cxx=cl(x,-R+.01f,R-.01f),cyy=cl(y,-R+.01f,R-.01f);
  float u=(cxx+R)*(N/(2*R))-.5f,w=(cyy+R)*(N/(2*R))-.5f; int i=(int)u,j=(int)w; float a=u-i,b=w-j; const float*g=G+j*N+i;
  float d=(g[0]*(1-a)+g[1]*a)*(1-b)+(g[N]*(1-a)+g[N+1]*a)*b;
  if(cxx!=x||cyy!=y) d+=sqrtf((x-cxx)*(x-cxx)+(y-cyy)*(y-cyy));
  return d;}
static inline float comb(float d,float z){ float w=fabsf(z)-(HZ-RAD); float a=d>0?d:0,b=w>0?w:0; float m=d>w?d:w; return sqrtf(a*a+b*b)+(m<0?m:0)-RAD; }
static inline float sdf(V p){ return comb(g2(p.x,p.y),p.z); }
static inline V normal(V p){ const float e=.004f; float d=g2(p.x,p.y);
  float dx=(g2(p.x+e,p.y)-g2(p.x-e,p.y)),dy=(g2(p.x,p.y+e)-g2(p.x,p.y-e)); float l=sqrtf(dx*dx+dy*dy)+1e-9f; dx/=l;dy/=l;
  float w=fabsf(p.z)-(HZ-RAD); float sz=p.z<0?-1:1; float a=d>0?d:0,b=w>0?w:0;
  if(a==0&&b==0){ return d>w?v(dx,dy,0):v(0,0,sz);} 
  return nrm(v(dx*a,dy*a,sz*b)); }
static inline float rnd(unsigned*s){*s^=*s<<13;*s^=*s>>17;*s^=*s<<5;return (*s&0xffffff)/16777216.f;}
static int hitbox(V o,V d,float*tn,float*tf){ float a=-1e9f,b=1e9f; float lo[3]={-.90f,-1.03f,-HZ-.01f},hi[3]={.90f,1.03f,HZ+.01f}; float O[3]={o.x,o.y,o.z},D[3]={d.x,d.y,d.z};
  for(int k=0;k<3;k++){ float inv=1.f/(fabsf(D[k])<1e-9f?1e-9f:D[k]); float t0=(lo[k]-O[k])*inv,t1=(hi[k]-O[k])*inv; if(t0>t1){float q=t0;t0=t1;t1=q;} if(t0>a)a=t0; if(t1<b)b=t1; }
  *tn=a>0?a:0;*tf=b; return b>*tn; }
static inline float card(float a,float lo,float hi,float s){return ss(lo-s,lo+s,a)*(1-ss(hi-s,hi+s,a));}
// studio: world-space direction -> radiance
static V env(V d){
  float az=atan2f(d.x,d.z)*57.29578f; // 0 = toward camera, +-180 = behind the object
  float el=asinf(cl(d.y,-1,1))*57.29578f;
  if(!DARK){
    V c=mix(v(.86f,.93f,.915f),v(1.0f,1.03f,1.02f),ss(-10,70,el));
    if(el<0) c=mix(c,v(.78f,.86f,.84f),ss(0,-30,el));
    float a=fabsf(az);
    float dk=card(a,62,112,9)*card(el,-60,48,10); c=mix(c,v(.012f,.045f,.045f),dk*.93f);
    c=add(c,mul(v(1,1.02f,1.01f),1.5f*card(az,-58,-24,4)*card(el,8,62,5)));
    c=add(c,mul(v(1,1,1),1.1f*card(az,30,44,3)*card(el,-22,58,5)));
    c=add(c,mul(v(.9f,1.05f,1),.8f*card(a,122,140,4)*card(el,-30,60,8)));
    c=add(c,mul(v(1,1,1),.6f*ss(62,80,el)));
    return c; }
  V c=mix(v(.012f,.05f,.055f),v(.03f,.13f,.125f),ss(-30,80,el));
  c=add(c,mul(v(.75f,1.05f,1),2.6f*card(az,-60,-30,4)*card(el,4,60,5)));
  c=add(c,mul(v(.5f,1.05f,.9f),2.2f*card(az,34,46,3)*card(el,-30,60,5)));
  c=add(c,mul(v(.10f,.95f,.72f),1.25f*card(fabsf(az),120,165,12)*card(el,-35,55,10)));
  c=add(c,mul(v(.9f,1,1),1.2f*ss(66,82,el)));
  return c; }
static const float IOR=1.47f;
static inline float lin(float x){return powf(x,2.2f);}
// what the glass actually sees behind it: hero panels on a wall at z=-1.1
static V back(V o,V d){
  V e=env(d); if(SCENE==0||d.z>=-.05f) return e;
  float t=(-1.1f-o.z)/d.z; if(t<0) return e; float x=o.x+d.x*t,y=o.y+d.y*t; float edge=ss(5.5f,3.6f,fabsf(x))*ss(5.5f,3.4f,fabsf(y)); if(edge<=0) return e; V c;
  if(SCENE==1){ if(x<-.35f) c=mix(v(.80f,.93f,.89f),v(.97f,1.0f,.99f),cl(.5f+.3f*y-.1f*x,0,1));
    else { float u=cl((x+.35f)*200.f,0,PW-1.01f),w=cl((2.05f-y)*200.f,0,PH-1.01f); int i=u,j=w; const unsigned char*p=PHO+(j*PW+i)*3; c=v(lin(p[0]/255.f),lin(p[1]/255.f),lin(p[2]/255.f)); c=mul(c,1.12f);} }
  else { float g=cl(.5f+x*.22f,0,1); c=mix(v(lin(.0f),lin(.50f),lin(.60f)),v(lin(.02f),lin(.80f),lin(.60f)),g); }
  return mix(e,c,edge*(SCENE==1?.92f:.95f)); }
static inline float fres(float c,float n1,float n2){ float s2=(n1/n2)*(n1/n2)*(1-c*c); if(s2>=1)return 1; float t=sqrtf(1-s2); float a=(n1*c-n2*t)/(n1*c+n2*t),b=(n1*t-n2*c)/(n1*t+n2*c); return .5f*(a*a+b*b);} 
static inline V refl(V d,V n){return sub(d,mul(n,2*dot(d,n)));}
static inline V refr(V d,V n,float eta){ float c=-dot(d,n); float k=1-eta*eta*(1-c*c); return k<0?refl(d,n):nrm(add(mul(d,eta),mul(n,eta*c-sqrtf(k))));}
// brand gradient through the body: teal at lower-left -> mint at upper-right
static inline float grad(V p){return cl(.5f+.36f*p.y+.30f*p.x,0,1);} 
static inline V sigma(V p){ if(SCENE==2) return mix(v(.55f,.10f,.16f),v(.42f,.05f,.16f),grad(p)); return mix(v(6.0f,.80f,.95f),v(4.9f,.38f,1.60f),grad(p)); }
static inline V coatc(V p){ if(SCENE==2) return v(.80f,.97f,.92f); return mix(v(.030f,.52f,.46f),v(.075f,.80f,.40f),grad(p)); }
static V outside(V o,V d,int dep,unsigned*s,int*hit);
static V inside(V o,V d,int dep,unsigned*s){
  float t=.004f; for(int i=0;i<90;i++){ float h=-sdf(add(o,mul(d,t))); if(h<.0004f)break; t+=h<.0015f?.0015f:h; if(t>3)break; }
  V p=add(o,mul(d,t)); V n=normal(p); V sg=sigma(mul(add(o,p),.5f)); V T=v(expf(-sg.x*t),expf(-sg.y*t),expf(-sg.z*t));
  if(dep>8) return mv(T,mul(coatc(p),.6f));
  float c=dot(d,n); if(c<0){n=mul(n,-1);c=-c;} float F=fres(c,IOR,1);
  float k=.0f; V L=v(0,0,0); if(fabsf(n.z)>.97f){ k=.22f; float e=DARK?.34f:.84f; L=mul(coatc(p),e*(1+.30f*p.y+.18f*p.x)); }
  V a;
  V rd=refl(d,n), rp=sub(p,mul(n,.003f)); 
  if(F>=.999f) a=inside(rp,rd,dep+1,s);
  else { V td=refr(d,mul(n,-1),IOR); V tp=add(p,mul(n,.003f)); int hh;
    if(dep<2) a=add(mul(outside(tp,td,dep+1,s,&hh),1-F), F>.02f?mul(inside(rp,rd,dep+1,s),F):v(0,0,0));
    else a=rnd(s)<F?inside(rp,rd,dep+1,s):outside(tp,td,dep+1,s,&hh); }
  return mv(T,add(mul(L,k),mul(a,1-k))); }
static V outside(V o,V d,int dep,unsigned*s,int*hit){
  float tn,tf; *hit=0; if(hitbox(o,d,&tn,&tf)){ float t=tn; for(int i=0;i<110&&t<tf;i++){ float h=sdf(add(o,mul(d,t))); if(h<.0005f){*hit=1;break;} t+=h; }
    if(*hit){ if(dep>8) return v(.1f,.5f,.4f); V p=add(o,mul(d,t)); V n=normal(p); float c=-dot(d,n); if(c<0)c=0; float F=fres(c,1,IOR);
      V rd=refl(d,n), rp=add(p,mul(n,.003f)), tp=sub(p,mul(n,.004f)); V td=refr(d,n,1/IOR); int hh; V a;
      if(dep==0) a=add(mul(outside(rp,rd,dep+1,s,&hh),F),mul(inside(tp,td,dep+1,s),1-F));
      else a=rnd(s)<F?outside(rp,rd,dep+1,s,&hh):inside(tp,td,dep+1,s);
      if(fabsf(n.z)>.97f&&dep==0){ V w=toWorld(n); float e=DARK?.40f:1.02f; float k=.26f*(1-F); (void)w; a=add(mul(a,1-k),mul(coatc(p),k*e*(1+.30f*p.y+.18f*p.x))); }
      return a; } }
  return back(toWorld(o),toWorld(d)); }
static float thick(V o,V d){ float tn,tf; if(!hitbox(o,d,&tn,&tf))return 0; float t=tn,a=0; for(int i=0;i<160&&t<tf;i++){ float h=sdf(add(o,mul(d,t))); if(h<0){a+=.02f;t+=.02f;} else t+=h>.012f?h:.012f; } return a; }
static inline float enc(float x){ x=x<0?0:x; float y=x<.78f?x:.78f+.22f*(1-expf(-(x-.78f)/.22f)); return powf(y,1/2.2f);} 
int main(int c,char**a){ // theta tilt W H spp dark zoom cy floor out
  float th=atof(a[1])/57.29578f,ti=atof(a[2])/57.29578f; int W=atoi(a[3]),H=atoi(a[4]),spp=atoi(a[5]); DARK=atoi(a[6]); float zoom=atof(a[7]),cyo=atof(a[8]); int fl=atoi(a[9]);
  int bgr=246,bgg=251,bgb=249; if(c>11) sscanf(a[11],"%d,%d,%d",&bgr,&bgg,&bgb);
  if(getenv("SCENE"))SCENE=atoi(getenv("SCENE")); if(SCENE==1){FILE*q=fopen("photo.rgb","rb"); if(!q||fread(PHO,1,PW*PH*3,q)!=PW*PH*3)return 2; fclose(q);} FILE*f=fopen("sdf.bin","rb"); if(fread(G,4,N*N,f)!=N*N)return 1; fclose(f);
  ct=cosf(th);st=sinf(th);cx=cosf(ti);sx=sinf(ti);
  float*img=malloc(sizeof(float)*W*H*3); unsigned char*mt=calloc(W*H,1); float D=6.4f; V eye=v(0,.35f,D); float tilt=.35f/D; // looks slightly down at the origin
  V fw=nrm(v(0,-tilt,-1)),rt=v(1,0,0),up=v(0,fw.z*-1,-tilt); up=nrm(v(0,-fw.z,fw.y));
  float fy=-1.13f; float asp=(float)W/H;
  V bg=v(powf(bgr/255.f,2.2f),powf(bgg/255.f,2.2f),powf(bgb/255.f,2.2f));
  // floor shadow at 1/8 resolution
  int w8=W/8+2,h8=H/8+2; float*sh=calloc(w8*h8*3,4);
  if(fl) 
  #pragma omp parallel for schedule(dynamic,2)
  for(int j=0;j<h8;j++)for(int i=0;i<w8;i++){ float x=((i*8.f+.5f)/W*2-1)*asp/zoom,y=(1-(j*8.f+.5f)/H*2)/zoom+cyo; V d=nrm(add(add(mul(fw,D),mul(rt,x)),mul(up,y))); float*o=sh+(j*w8+i)*3; o[0]=o[1]=o[2]=1; if(d.y>=-.001f)continue; float t=(fy-eye.y)/d.y; V p=add(eye,mul(d,t)); if(fabsf(p.x)>4||p.z<-5||p.z>4)continue; unsigned s=(i*7349+j*9151+77)|1; V ac=v(0,0,0); float ws=0; int NS=420;
    for(int k=0;k<NS;k++){ float u1=(k+rnd(&s))/NS,u2=rnd(&s); float r=sqrtf(u1),ph=6.2831853f*u2; V l=v(r*cosf(ph),sqrtf(1-u1),r*sinf(ph)); float w=1+2.2f*ss(.55f,.95f,dot(l,nrm(v(-.55f,1.f,.35f)))); float th2=thick(toObj(p),toObj(l)); V sg=mul(sigma(v(0,0,0)),1.f); V T=v(expf(-sg.x*th2),expf(-sg.y*th2),expf(-sg.z*th2)); if(th2>0)T=mul(T,.80f); ac=add(ac,mul(T,w)); ws+=w; }
    o[0]=ac.x/ws;o[1]=ac.y/ws;o[2]=ac.z/ws; }
  if(fl) for(int pass=0;pass<2;pass++){ float*q=malloc(w8*h8*12); for(int ax=0;ax<2;ax++){ memcpy(q,sh,w8*h8*12); for(int j=0;j<h8;j++)for(int i=0;i<w8;i++)for(int k=0;k<3;k++){ float a=0; for(int e=-2;e<=2;e++){int I=ax?i:i+e,J=ax?j+e:j; I=I<0?0:I>=w8?w8-1:I;J=J<0?0:J>=h8?h8-1:J; a+=q[(J*w8+I)*3+k];} sh[(j*w8+i)*3+k]=a/5; } } free(q);} 
  #pragma omp parallel for schedule(dynamic,4)
  for(int j=0;j<H;j++)for(int i=0;i<W;i++){ unsigned s=(i*73856093u^j*19349663u^12345u)|1; V acc=v(0,0,0); int g=(int)(sqrtf(spp)+.5f);
    float fx=i/8.f,fy2=j/8.f; int ii=fx,jj=fy2; float aa=fx-ii,bb=fy2-jj; V sd; float q[3]; for(int k=0;k<3;k++){ float*o=sh+(jj*w8+ii)*3+k; q[k]=(o[0]*(1-aa)+o[3]*aa)*(1-bb)+(o[w8*3]*(1-aa)+o[w8*3+3]*aa)*bb; } sd=v(q[0],q[1],q[2]); V back=fl?mv(bg,sd):bg;
    int any=0,nh=0; for(int k=0;k<g*g;k++){ if(k==4&&!any&&g>2){ acc=mul(acc,g*g/4.f); break; } int kk=k<4?(k%2)*(g-1)+(k/2)*(g-1)*g:k; float jx=((kk%g)+rnd(&s))/g,jy=((kk/g)+rnd(&s))/g; float x=((i+jx)/W*2-1)*asp/zoom,y=(1-(j+jy)/H*2)/zoom+cyo; V d=nrm(add(add(mul(fw,D),mul(rt,x)),mul(up,y))); int h; V o=toObj(eye),dd=toObj(d); V L=outside(o,dd,0,&s,&h); any|=h; nh+=h; if(h) acc=add(acc,v(L.x>6?6:L.x,L.y>6?6:L.y,L.z>6?6:L.z)); (void)back; }
    mt[j*W+i]=(unsigned char)(255.f*nh/(g*g)+.5f); float iv=nh?1.f/nh:0; int bgonly=0; float*o=img+(j*W+i)*3; V r=mul(acc,iv); if(bgonly){o[0]=powf(r.x,1/2.2f);o[1]=powf(r.y,1/2.2f);o[2]=powf(r.z,1/2.2f);} else {o[0]=enc(r.x);o[1]=enc(r.y);o[2]=enc(r.z);} }
  f=fopen(a[10],"wb"); fprintf(f,"P6\n%d %d\n255\n",W,H); unsigned char*b=malloc(W*H*3); unsigned s=99; for(int i=0;i<W*H*3;i++){ float x=img[i]*255+rnd(&s)*.9f; b[i]=x<0?0:x>255?255:x; } fwrite(b,1,W*H*3,f); fwrite(mt,1,W*H,f); fclose(f); return 0; }
