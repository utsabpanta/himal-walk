"""Turns the cached grids and map extracts into one trek pack: treks/<id>.pack (and a small .json summary for people)."""
import numpy as np, json, zlib, io, sys, math, importlib
import pyarrow.parquet as pq, shapely
from scipy.ndimage import gaussian_filter1d, map_coordinates, gaussian_filter, zoom, uniform_filter
from scipy.spatial import cKDTree
from pyproj import Transformer
from PIL import Image
import concurrent.futures as cf
from place import cache, grids
T=importlib.import_module(sys.argv[1] if len(sys.argv)>1 else 'manaslu'); C=cache(T); AREA,CORE=grids(T); BOX=T.GEO['box']
UT=Transformer.from_crs(4326,T.GEO['epsg'],always_xy=True)
OE,ON=AREA['e0']+61440,AREA['n1']-61440            # the middle of the area is 0,0 in the app
def xy(lo,la): e,n=UT.transform(lo,la); return np.asarray(e)-OE, ON-np.asarray(n)    # x east, z south, metres
D=np.load(C+'dem30.npy').astype('f8')               # D[j,i] is at x=(i-1)*30-61440
def gi(x,z): return (np.asarray(x)+61440)/30+1,(np.asarray(z)+61440)/30+1
def tri(D,x,z):                                     # height on the same two triangles per cell the app draws
    u,v=gi(x,z); i=np.clip(np.floor(u).astype(int),0,D.shape[1]-2); j=np.clip(np.floor(v).astype(int),0,D.shape[0]-2); a=u-i; b=v-j
    h00,h10,h01,h11=D[j,i],D[j,i+1],D[j+1,i],D[j+1,i+1]
    return np.where(a+b<1,h00+(h10-h00)*a+(h01-h00)*b,h11+(h01-h11)*(1-a)+(h10-h11)*(1-b))
def dens(p,step):
    p=np.asarray(p); d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]; k=np.r_[True,np.diff(d)>1e-6]; p=p[k];d=d[k]
    s=np.linspace(0,d[-1],max(2,int(round(d[-1]/step))+1)); return np.c_[np.interp(s,d,p[:,0]),np.interp(s,d,p[:,1])],s
rows=lambda t:pq.read_table(C+t+'.parquet').to_pylist()
# ---------- the trail ----------
R=json.load(open(C+'route.json')); pts=R['pts']; ed=R['edges']
i=1; turns=[]
while i<len(pts)-1:                                 # drop short there-and-back spurs left by snapping to a village point; a long one (a side trip up a hill) is meant
    if pts[i-1]==pts[i+1]:
        k=1
        while i-k-1>=0 and i+k+1<len(pts) and pts[i-k-1]==pts[i+k+1]: k+=1
        far=sum(e['d'] for e in ed[i-k:i])
        if far<400: del pts[i-k:i+k]; del ed[i-k:i+k]; i=max(1,i-k)
        else: turns.append((i,k)); print('side trip kept: %.0f m each way'%far); i+=1
    else: i+=1
P=np.array(pts); X,Z=xy(P[:,0],P[:,1]); P=np.c_[X,Z]; L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]
STEP=5.; S=np.arange(0,L[-1],STEP); W=S.copy()
for i,k in turns: W=np.maximum(0,L[i]+S-STEP*round(L[i]/STEP))     # a point right on the turn, so out and back fall on the same points
Q=np.c_[np.interp(W,L,X),np.interp(W,L,Z)]
eb=np.array([e['bridge'] for e in ed]); er=np.array([e['cls'] not in('path','footway','steps') for e in ed]); ei=np.clip(np.searchsorted(L,S,side='right')-1,0,len(ed)-1)
bridge=eb[ei]; road=er[ei]
print('trail %.1f km, %.1f%% on ways that carry its name'%(L[-1]/1000,100*sum(e['d'] for e in ed if e['named'])/sum(e['d'] for e in ed)))
raw=tri(D,Q[:,0],Q[:,1])
# ---------- rivers: sit in the lowest ground, never run uphill ----------
kt=cKDTree(Q); rivers=[]
for r in rows('water'):
    if r['class'] not in('river','stream'): continue
    g=shapely.from_wkb(r['geometry'])
    if g.geom_type!='LineString': continue
    c=np.array(g.coords)[:,:2]; p,_=dens(np.c_[xy(c[:,0],c[:,1])],15); dd=kt.query(p)[0]; near=dd<(1500 if r['class']=='river' else 700)
    if near.sum()<3: continue
    a,b=np.where(near)[0][[0,-1]]; p=p[a:b+1]
    off=[(u,v) for u in(-24,-12,0,12,24) for v in(-24,-12,0,12,24)]
    h=np.min([tri(D,p[:,0]+u,p[:,1]+v) for u,v in off],0) if r['class']=='river' else tri(D,p[:,0],p[:,1])
    if h[0]<h[-1]: p=p[::-1]; h=h[::-1]
    h=np.minimum.accumulate(h); h=np.minimum.accumulate(gaussian_filter1d(h,4))
    nm=(r['names'] or {}).get('primary') or ''; w=(16 if 'Gandaki' in nm else 14 if 'Marsyangdi' in nm or 'Modi' in nm or 'दुधकोशी' in nm else 9) if r['class']=='river' else 3
    rivers.append(dict(p=p,h=h,w=w,n=nm))
gj,gi_=np.mgrid[0:4099,0:4099]
big=[r for r in rivers if r['w']>5]; rp=np.vstack([r['p'] for r in big]); rh=np.hstack([r['h'] for r in big]); rw=np.hstack([np.full(len(r['h']),r['w']) for r in big]); rt=cKDTree(rp)
def gridnear(p,rad):
    m=np.zeros(D.shape,bool); u,v=gi(p[:,0],p[:,1]); k=int(rad//30)+1; u=u.round().astype(int); v=v.round().astype(int)
    for a in range(-k,k+1):
        for b in range(-k,k+1): m[np.clip(v+a,0,4098),np.clip(u+b,0,4098)]=True
    j,i=np.where(m); return j,i,(i-1)*30.-61440,(j-1)*30.-61440
# in slot gorges too narrow for the 30 m heights the rock closes over the river: open them to walls of about 65 degrees
j,i,x,z=gridnear(rp,420); d,k=rt.query(np.c_[x,z]); cap=rh[k]+14+np.maximum(0,d-22)*2.1; cut=np.maximum(0,D[j,i]-cap); D[j,i]-=cut; print('gorge opened: %d cells, deepest %.0f m'%((cut>5).sum(),cut.max()))
j,i,x,z=gridnear(rp,45); d,k=rt.query(np.c_[x,z]); f=np.clip((44-d)/22,0,1); D[j,i]=D[j,i]*(1-f)+np.minimum(D[j,i],rh[k]-1.2)*f
raw0=raw; raw=tri(D,Q[:,0],Q[:,1])
# ---------- a steady walking height ----------
def steady(r,g=.42):                                # a path does not climb steeper than this for long: trim spikes that do
    lo=r.copy(); hi=r.copy(); q=g*STEP
    for k in range(1,len(r)): lo[k]=min(lo[k],lo[k-1]+q); hi[k]=max(hi[k],hi[k-1]-q)
    for k in range(len(r)-2,-1,-1): lo[k]=min(lo[k],lo[k+1]+q); hi[k]=max(hi[k],hi[k+1]-q)
    return lo*.7+hi*.3
H=gaussian_filter1d(steady(gaussian_filter1d(raw,3)),14)                         # smooth over about 80 m of path
for i,k in turns:                                    # out and back run on one path, so they share one height
    c=int(round(L[i]/STEP)); K=int((L[i]-L[i-k])/STEP); q=np.arange(1,K+1); m=(H[c-q]+H[c+q])/2; f=np.exp(-np.arange(1,40)*STEP/45); H[c-K-1:c-K-40:-1]+=(m[-1]-H[c-K])*f; H[c+K+1:c+K+40]+=(m[-1]-H[c+K])*f; H[c-q]=m; H[c+q]=m
spans=[]; idx=np.where(np.diff(np.r_[0,bridge.astype(int),0]))[0].reshape(-1,2)
for a,b in idx:
    if (b-a)*STEP<12: bridge[a:b]=False; continue
    A,B=max(0,a-1),min(len(H)-1,b); lo=rh[rt.query(Q[(A+B)//2])[1]] if rt.query(Q[(A+B)//2])[0]<60 else -1
    ha,hb=H[A],H[B]; H[A:B+1]=np.linspace(ha,hb,B-A+1); spans.append([float(S[a]),float(S[min(b,len(S)-1)])])
# a bridge hangs clear of its river: where the smoothed ground leaves it too low, lift its two ends a little and ease the path up to them
low=0; ap=np.vstack([r['p'] for r in rivers]); ah=np.hstack([r['h'] for r in rivers]); aw=np.hstack([np.full(len(r['h']),r['w']) for r in rivers]); at=cKDTree(ap)
for a,b in spans:
    i,j=int(a//STEP),int(math.ceil(b/STEP)); m=(i+j)//2; d,k=at.query(Q[i:j+1]); n=int(d.argmin())
    if d[n]>30: continue
    need=ah[k[n]]+(6 if aw[k[n]]>5 else 2.5)+min(5,(b-a)*.045)-(H[i]+H[j])/2
    if need>0:
        low+=1; up=min(need,4.); s_=np.arange(len(H)); g=np.where(s_<i,i-s_,np.where(s_>j,s_-j,0))*STEP; H+=up*np.exp(-(g/70)**2)
        if need>up:                                  # the river's own height is the doubtful one there: lower it for the rest
            c=Q[i+n]
            for r in rivers: e=np.hypot(*(r['p']-c).T); r['h']=np.minimum(r['h'],np.where(e<300,r['h']-(need-up)*np.exp(-(e/90)**2),r['h'])) if e.min()<30 else r['h']
print('bridges lifted',low)
top=int(raw.argmax()); print('highest ground on the path %.0f m at km %.1f, walking height %.0f m; climb %.0f m; bridges %d'%(raw.max(),S[top]/1000,H.max(),np.maximum(np.diff(H),0).sum(),len(spans)))
# bend the 30 m ground to meet the path, fading out within about 90 m
land=~bridge; TP,TH=Q[land],H[land]; tt=cKDTree(TP); j,i,x,z=gridnear(TP,110); G=np.c_[x,z]; before=D[j,i].copy()
near=tt.query(G,k=24); wt=np.exp(-(near[0]/38)**2)+1e-9; fade=np.clip((105-near[0][:,0])/70,0,1)
wn=(wt/wt.sum(1,keepdims=True))
for _ in range(6):
    res=TH-tri(D,TP[:,0],TP[:,1]); D[j,i]+=(res[near[1]]*wn).sum(1)*fade
res=TH-tri(D,TP[:,0],TP[:,1]); print('path against ground after fitting: 95%% within %.1f m, worst %.1f m; ground moved: median %.1f m, 95%% %.1f m'%(np.percentile(abs(res),95),abs(res).max(),np.median(abs(D[j,i]-before)),np.percentile(abs(D[j,i]-before),95)))
# the satellite measures tree tops: at a viewpoint, take the woods off so that the ground falls away as it does there
for n,lo,la,*r in T.PLACES:
    if r and r[0].get('k')=='view' and not r[0].get('bare'):
        x0,z0=xy(lo,la); h0=H[kt.query([x0,z0])[1]]; j,i,x,z=gridnear(np.array([[x0,z0]]),600); d=np.hypot(x-x0,z-z0); on=tt.query(np.c_[x,z])[0]; cap=h0+.4-np.maximum(0,d-20)*.10; cut=np.clip(D[j,i]-cap,0,None)*np.clip((600-d)/150,0,1)*np.clip((on-8)/25,0,1); D[j,i]-=cut; print('%s: %d cells of ground lowered, most %.0f m'%(n,(cut>1).sum(),cut.max()))
# ---------- lakes: level water, with the bed just under it and the shore just over it ----------
lakes=[]
for r in rows('water'):
    if r['class'] not in('lake','pond','water'): continue
    g=shapely.from_wkb(r['geometry'])
    if g.geom_type!='Polygon': continue
    c=np.array(g.exterior.coords)[:,:2]; p=np.c_[xy(c[:,0],c[:,1])]
    if kt.query(p)[0].min()>=2500 or shapely.Polygon(p).area<=1500: continue
    G=shapely.Polygon(p).buffer(0); G=max(G.geoms,key=lambda a:a.area) if G.geom_type!='Polygon' else G; h=round(float(np.percentile(tri(D,p[:,0],p[:,1]),35)),1); q=np.array(G.simplify(4).exterior.coords)
    x0,z0,x1,z1=G.bounds; i0,j0,i1,j1=[int(v) for v in (*gi(x0-60,z0-60),*gi(x1+60,z1+60))]; j,i=[a.ravel() for a in np.mgrid[max(0,j0):min(4098,j1)+1,max(0,i0):min(4098,i1)+1]]; x=(i-1)*30.-61440; z=(j-1)*30.-61440; P_=shapely.points(x,z); d=shapely.distance(G,P_); far=tt.query(np.c_[x,z])[0]>45
    a=(d==0)&far; D[j[a],i[a]]=np.minimum(D[j[a],i[a]],h-1.); a=(d>0)&(d<45)&far; D[j[a],i[a]]=np.maximum(D[j[a],i[a]],h+1.)
    lake=dict(n=(r['names'] or {}).get('primary') or '',h=h,p=q.round().astype(int).ravel().tolist())
    if G.area>1e6:                                   # a big lake keeps its own blue: how much red, green and blue light the water sent back, away from the shore
        S_=np.load(C+'sat_core.npy',mmap_mode='r'); W_=G.buffer(-150); ox,oz=CORE['e0']-OE,ON-CORE['n1']; i0,i1,j0,j1=int((x0-ox)//10),int((x1-ox)//10),int((z0-oz)//10),int((z1-oz)//10); jj,ii=np.mgrid[j0:j1:8,i0:i1:8]; m=shapely.contains_xy(W_,ii*10.+ox,jj*10.+oz); lake['c']=[round(float(np.median(S_[b][jj[m],ii[m]]))/1e4,4) for b in range(3)]; print('lake',lake['n'],'%.1f km2, blue'%(G.area/1e6),lake['c'])
    lakes.append(lake)
# ---------- tiles ----------
def tiles():
    sel={4:{(i,j) for i in range(4) for j in range(4)},3:{(i,j) for i in range(8) for j in range(8)}}
    for lv,rad in((2,15000),(1,4200),(0,1150)):
        s=1920*2**lv; n=122880//s; o=set()
        for i in range(n):
            for j in range(n):
                cx,cz=(i+.5)*s-61440,(j+.5)*s-61440; d=np.hypot(np.maximum(abs(Q[::20,0]-cx)-s/2,0),np.maximum(abs(Q[::20,1]-cz)-s/2,0)).min()
                if d<rad and (i>>1,j>>1) in sel[lv+1] and CORE['e0']-OE<=cx<=CORE['e0']-OE+61440 and ON-CORE['n1']<=cz<=ON-CORE['n1']+61440: o|={((i>>1)*2+a,(j>>1)*2+b) for a in(0,1) for b in(0,1)}
        sel[lv]=o
    return sel
sel=tiles(); print('tiles',{k:len(v) for k,v in sel.items()})
# ---------- photo colours, with the hillside light of that morning taken back out ----------
def flatlight(a,px,x0,z0,sun=(0,0)):
    n=a.shape[1]; xs=x0+(np.arange(n)+.5)*px; zs=z0+(np.arange(n)+.5)*px; u,_=gi(xs,0*xs); _,v=gi(0*zs,zs)
    h=map_coordinates(gaussian_filter(D0,.6),np.meshgrid(v,u,indexing='ij'),order=1).astype('f4'); gz,gx=np.gradient(h,px)
    az,el=math.radians(sun[0]),math.radians(sun[1]); sx,sz,sy=math.sin(az)*math.cos(el),-math.cos(az)*math.cos(el),math.sin(el)
    ci=(-gx*sx-gz*sz+sy)/np.sqrt(1+gx**2+gz**2); snow=np.clip((a.min(0)-.25)/.2,0,1); c=.42
    f=np.clip((sy+c)/(np.maximum(ci,-.2)+c),.74,1.75); return a*(f**np.where(snow>0,.75,1.))
D0=np.load(C+'dem30.npy').astype('f4')
def shrink(a,k): n=a.shape[1]//k; return a[:,:n*k,:n*k].reshape(3,n,k,n,k).mean((2,4))
def pad(a,p=4): return np.pad(a,((0,0),(p,p),(p,p)),'edge')
def season(tag,sun):
    core=np.load(C+f'sat{tag}_core.npy').astype('f4')/10000; area=np.load(C+f'sat{tag}_area.npy').astype('f4')/10000; k=4
    hole=core[0]==0
    if hole.any(): core[:,hole]=np.repeat(np.repeat(area[:,(AREA['n1']-CORE['n1'])//40:,(CORE['e0']-AREA['e0'])//40:][:,:1536,:1536],4,1),4,2)[:,hole]
    void=area[0]==0
    if void.any():                                   # a far corner the photo does not reach: the usual colour for its height
        yy,xx=np.mgrid[0:area.shape[1],0:area.shape[2]]; hh=map_coordinates(D0,[(yy*40+20)/30+1,(xx*40+20)/30+1],order=1); b=np.clip(hh//150,0,60).astype(int)
        for c in range(3): t=np.bincount(b[~void],area[c][~void],61); n=np.bincount(b[~void],minlength=61); g=n>50; m=np.interp(np.arange(61),np.where(g)[0],(t/np.maximum(n,1))[g]); area[c][void]=m[b[void]]
    snow=np.clip((core.min(0)-.20)/.22,0,1)          # white in all three colours: snow or ice
    core=flatlight(core,10,CORE['e0']-OE,ON-CORE['n1'],sun); area=flatlight(area,40,-61440.,-61440.,sun)
    return {0:(pad(core),CORE,10),1:(pad(shrink(core,2)),CORE,20),2:(pad(shrink(core,4)),CORE,40),3:(pad(shrink(area,2)),AREA,80),4:(pad(shrink(area,4)),AREA,160)},snow
def snowline(snow):                                  # how white the ground is under each 5 m of path, and on a 30 m grid beside it
    u=(Q[:,0]+OE-CORE['e0'])/10-.5; v=(Q[:,1]-(ON-CORE['n1']))/10-.5; t=map_coordinates(gaussian_filter(snow,1.6),[v,u],order=1); return gaussian_filter1d(t,4)
IMG,SNOW=season('',T.GEO['sun'])
def enc(a,q):                                       # square root keeps detail in dark forest and bright snow
    im=(np.sqrt(np.clip(a,0,1))*255+.5).astype('u1').transpose(1,2,0); b=io.BytesIO(); Image.fromarray(im).save(b,'WEBP',quality=q,method=6); return b.getvalue()
cov=np.load(C+'cover10.npy')
def shuffle(a): a=a.astype('<u2').tobytes(); return a[0::2]+a[1::2]
def heights(lv,i,j):                                # 65 x 65 corners plus one spare all round, stored as steps from the row above
    k=2**lv; ii=np.clip(1+(i*64+np.arange(-1,66))*k,0,4098); jj=np.clip(1+(j*64+np.arange(-1,66))*k,0,4098); q=np.round(D[np.ix_(jj,ii)]*5).astype('i4')
    e=q.copy(); e[1:]-=q[:-1]; e[:,1:]-=e[:,:-1].copy(); return ((e<<1)^(e>>31)).astype('u2')
blobs=[];off=0;idx=[]
def add(b):
    global off; blobs.append(b); off+=len(b); return [off-len(b),len(b)]
J=[(lv,i,j) for lv in(4,3,2,1,0) for (i,j) in sorted(sel[lv])]
def job(t):
    lv,i,j=t; a,G,px=IMG[lv]; s=1920*2**lv; r=int(round(((j*s-61440)-(ON-G['n1']))/px)); c=int(round(((i*s-61440)-(G['e0']-OE))/px)); im=enc(a[:,r:r+200,c:c+200],76 if lv else 80)
    cv=sn=b''
    if lv==0: cv=(cov[r:r+192,c:c+192]//10).astype('u1').tobytes(); sn=(SNOW[r:r+192,c:c+192].reshape(64,3,64,3).mean((1,3))*15+.5).astype('u1').tobytes()
    return im,shuffle(heights(lv,i,j)),cv,sn
with cf.ThreadPoolExecutor(4) as ex: out=list(ex.map(job,J))
hz=zlib.compress(b''.join(o[1] for o in out),9); cz=zlib.compress(b''.join(o[2] for o in out),9)
head=dict(T.INFO,treeline=getattr(T,'TREELINE',4200)); head['tiles']=[[*t,*add(o[0])] for t,o in zip(J,out)]
print('pictures %.2f MB, heights %.2f MB, land cover %.2f MB'%(off/1e6,len(hz)/1e6,len(cz)/1e6)); head['heights']=add(hz); head['cover']=add(cz); head['snow']=add(zlib.compress(b''.join(o[3] for o in out),9)); head['pathsnow']=add(zlib.compress((snowline(SNOW)*255).astype('u1').tobytes(),9))
# ---------- small things: path, rivers, houses, places, peaks ----------
def ints(a,m): return np.round(np.asarray(a)*m).astype('i4')
def pack(a): a=ints(a,1); return add(zlib.compress(np.diff(a,axis=0,prepend=0).astype('<i4').tobytes(),9))
head['trail']=dict(step=STEP,n=len(Q),data=pack(np.c_[ints(Q,20),ints(H,20)]),bridges=[[round(a),round(b)] for a,b in spans],
    roads=[[int(S[a]),int(S[min(b,len(S)-1)])] for a,b in np.where(np.diff(np.r_[0,road.astype(int),0]))[0].reshape(-1,2)])
rr=[];rm=[]
for r in rivers: rr.append(np.c_[ints(r['p'],10),ints(r['h'],10)]); rm.append([len(r['h']),r['w'],r['n']])
head['rivers']=dict(m=rm,data=pack(np.vstack(rr)))
head['lakes']=lakes
hs=[]; named=[]
for r in rows('building'):
    b=r['bbox']
    if not(BOX[0]<b['xmin']<BOX[2] and BOX[1]<b['ymin']<BOX[3]): continue
    cx,cz=xy((b['xmin']+b['xmax'])/2,(b['ymin']+b['ymax'])/2); q=kt.query([cx,cz])
    if q[0]>420: continue
    g=shapely.from_wkb(r['geometry']); g=max(g.geoms,key=lambda a:a.area) if g.geom_type!='Polygon' else g
    c=np.array(g.exterior.coords)[:,:2]; m=shapely.Polygon(np.c_[xy(c[:,0],c[:,1])]).minimum_rotated_rectangle
    if m.geom_type!='Polygon': continue
    c=np.array(m.exterior.coords); a,b_=c[1]-c[0],c[2]-c[1]; la,lb=np.hypot(*a),np.hypot(*b_)
    if la<lb: a,la,lb=b_,lb,la
    if la<2.5 or la>60: continue
    if shapely.LineString(Q[max(0,q[1]-12):q[1]+13]).distance(m)<1.6: continue
    hs.append([m.centroid.x*10,m.centroid.y*10,(math.atan2(a[1],a[0])%math.pi)*1000,max(lb,2.4)*10,la*10])
    n=(r['names'] or {}).get('primary')
    if n: named.append([n,round(m.centroid.x),round(m.centroid.y),int(q[1]*STEP)])
hs=np.array(hs); hs=hs[np.lexsort((hs[:,1],hs[:,0]//2000))]; head['houses']=dict(n=len(hs),data=pack(hs)); head['named']=named; print('houses',len(hs))
pk=[]
for r in rows('land'):
    if r['class']!='peak': continue
    n=(r['names'] or {}); c=dict(n.get('common') or []); s=c.get('en') or n.get('primary') or ''; g=shapely.from_wkb(r['geometry']).centroid; x,z=xy(g.x,g.y)
    if not s or not s.isascii() or not s[0].isalpha() or s in T.SKIP_PEAKS or max(abs(x),abs(z))>61000 or not r['elevation'] or r['elevation']<T.PEAK_MIN: continue
    pk.append([T.PEAK_NAMES.get(s,s),int(r['elevation']),int(x),int(z),round(float(tri(D0,x,z)))])
pk.sort(key=lambda a:-a[1]); head['peaks']=pk
pl=[]
for n,lo,la,*r in T.PLACES:
    x,z=xy(lo,la); d,k=kt.query([x,z]); q=np.sort(kt.query_ball_point([x,z],d+10)); q=np.split(q,np.where(np.diff(q)>40)[0]+1)[0]; k=int(q[np.hypot(Q[q,0]-x,Q[q,1]-z).argmin()]); pl.append(dict(n=n,x=round(float(x)),z=round(float(z)),s=int(k*STEP),h=round(float(H[k])),off=round(float(d)),**(r[0] if r else {})))
pl.sort(key=lambda a:a['s']); head['places']=pl; head['length']=round(float(L[-1])); head['top']=[int(S[H.argmax()]),round(float(raw.max()))]
hj=json.dumps(head,ensure_ascii=False,separators=(',',':')).encode(); hj+=b' '*((4-(len(hj)%4))%4)
open(f'../treks/{T.INFO["id"]}.pack','wb').write(b'TREK'+np.uint32(len(hj)).tobytes()+hj+b''.join(blobs))
json.dump(dict(places=pl,peaks=pk,length=head['length'],bridges=len(spans)),open(f'../treks/{T.INFO["id"]}.summary.json','w'),ensure_ascii=False,indent=1)
print('pack %.2f MB, header %.0f KB'%((off+len(hj))/1e6,len(hj)/1e3)); print([(p['n'],p['s']/1000,p['h'],p['off']) for p in pl])
np.save(C+'trailH.npy',np.c_[S,Q,H,raw0])
for tag,day,sun in T.SEASONS:                         # each further season: the same tiles in another photo, in a file of its own
    IMG,SNOW=season(tag,sun); blobs=[]; off=0
    with cf.ThreadPoolExecutor(4) as ex: out=list(ex.map(job,J))
    h2=dict(id=T.INFO['id'],season=tag,photo=day,tiles=[add(o[0]) for o in out],snow=add(zlib.compress(b''.join(o[3] for o in out),9)),pathsnow=add(zlib.compress((snowline(SNOW)*255).astype('u1').tobytes(),9))); hj=json.dumps(h2,separators=(',',':')).encode(); hj+=b' '*((4-(len(hj)%4))%4)
    open(f'../treks/{T.INFO["id"]}-{tag}.pack','wb').write(b'TREK'+np.uint32(len(hj)).tobytes()+hj+b''.join(blobs)); sl=snowline(SNOW); print(tag,'%.2f MB'%(off/1e6),'path under snow: %.1f km'%((sl>.4).sum()*STEP/1000),'from km %.1f to %.1f'%tuple(S[np.where(sl>.4)[0][[0,-1]]]/1000))
if '--worst' in sys.argv:
    s=S[land]; bad=abs(res)>5; k=np.where(bad)[0]; g=np.split(k,np.where(np.diff(k)>8)[0]+1)
    for q in g: w=q[abs(res[q]).argmax()]; print('km %.2f-%.2f worst %.0f: ground %.0f path %.0f raw %.0f'%(s[q[0]]/1000,s[q[-1]]/1000,res[w],TH[w]-res[w],TH[w],raw[land][w]))
