"""Finds the walked line between a trek's via points, keeping to ways that carry the trek's name where the map has them: route.py <trek>"""
import sys, importlib
from place import cache
T=importlib.import_module(sys.argv[1]); C=cache(T); NAMED=T.ROUTE['named']; TRACK=T.ROUTE.get('track',1.3)   # how much longer a road may be before the footpath wins
import pyarrow.parquet as pq, shapely, heapq, json, math, numpy as np
from pyproj import Transformer, Geod
G=Geod(ellps='WGS84')
S=pq.read_table(C+'segment.parquet').to_pylist()
nm=lambda s:(s.get('names') or {}).get('primary')
_v=T.ROUTE['via']; BX=(min(v[1] for v in _v)-.06,max(v[1] for v in _v)+.06,min(v[2] for v in _v)-.06,max(v[2] for v in _v)+.06)
adj={}
def key(p): return (round(p[0],6),round(p[1],6))
for i,s in enumerate(S):
    if s['subtype']!='road': continue
    g=shapely.from_wkb(s['geometry'])
    if g.geom_type!='LineString': continue
    c=list(g.coords)
    if not(BX[0]<c[0][0]<BX[1] and BX[2]<c[0][1]<BX[3]): continue
    br=[]
    for f in s['road_flags'] or []:
        if 'is_bridge' in f['values']: br.append(f['between'] or [0,1])
    gone=any('is_abandoned' in f['values'] for f in s['road_flags'] or [])      # an old bridge or path that people no longer use
    named=nm(s) in NAMED; foot=s['class'] in('path','footway','steps')
    cum=[0]
    for a,b in zip(c,c[1:]): cum.append(cum[-1]+G.inv(*a[:2],*b[:2])[2])
    tot=cum[-1] or 1
    for a,b,u,v in zip(c,c[1:],cum,cum[1:]):
        m=((u+v)/2)/tot; isb=any(x<=m<=y for x,y in br)
        d=v-u; w=3 if gone else 0 if named else 1 if foot else 2
        for p,q in((a,b),(b,a)): adj.setdefault(key(p),[]).append((key(q),w,d,isb,named,s['class'],i))
JOIN=T.ROUTE.get('join',0)                           # metres: where the map leaves a path's loose end just short of another way, step across
if JOIN:
    from scipy.spatial import cKDTree
    K=list(adj); M=np.array([(k[0]*math.cos(math.radians(k[1]))*111320,k[1]*110800) for k in K]); tr=cKDTree(M)
    for a,(k,m) in enumerate(zip(K,M)):
        if len({e[0] for e in adj[k]})>1: continue
        for b in tr.query_ball_point(m,JOIN):
            if b==a or K[b] in {e[0] for e in adj[k]}: continue
            d=float(np.hypot(*(M[b]-m)))
            for p,q in((K[a],K[b]),(K[b],K[a])): adj[p].append((q,1,d*3,False,False,'path',adj[k][0][6]))
def near(lon,lat): return min(adj,key=lambda k:(k[0]-lon)**2*.77+(k[1]-lat)**2)
def path(a,b,track=TRACK):
    D={a:0};P={};h=[(0,a)]
    while h:
        d,u=heapq.heappop(h)
        if u==b: break
        if d>D[u]: continue
        for e in adj[u]:
            n=d+e[2]*(.25,1.,track,9.)[e[1]]
            if n<D.get(e[0],1e18): D[e[0]]=n;P[e[0]]=(u,e);heapq.heappush(h,(n,e[0]))
    out=[];u=b
    while u!=a: pu,e=P[u];out.append((u,e));u=pu
    return out[::-1]
if __name__=='__main__':
    wp=T.ROUTE['via']
    pts=[near(wp[0][1],wp[0][2])]; E=[]; tot=0
    for (n0,*a),(n1,*b) in zip(wp,wp[1:]):
        r=path(pts[-1],near(*b[:2]),*b[2:]); d=sum(e[2] for _,e in r); na=sum(e[2] for _,e in r if e[4]); tot+=d
        print(f"{n0}->{n1} {d/1000:.1f} km named {na/d:.0%} bridges", len({e[6] for _,e in r if e[3]}), 'classes',{c:round(sum(e[2] for _,e in r if e[5]==c)/1000,1) for c in {e[5] for _,e in r}})
        for u,e in r: pts.append(u);E.append(dict(d=e[2],bridge=e[3],named=e[4],cls=e[5],seg=S[e[6]]['id']))
    print('%.1f km, %d points'%(tot/1000,len(pts))); json.dump(dict(pts=pts,edges=E),open(C+'route.json','w'))
