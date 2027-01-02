"""Finds the tea houses and lodges that public map records show along each trek, and writes src/lodges.js.
python3 overture.py <trek> places/place buildings/building   first (Mardi Himal uses Annapurna's download), then   python3 lodges.py
Two open sources: names on buildings in OpenStreetMap, and the Places layer of Overture Maps (from Meta, Microsoft and Foursquare).
A record says that somebody mapped a lodge here once. It does not say that it is open, and many lodges have no record."""
import sys, os, json, re, zlib, importlib, collections, difflib
import numpy as np, pyarrow.parquet as pq, pyarrow.compute as pc, shapely
from pyproj import Transformer
from place import cache, grids
REACH=300                                            # metres from the path
LODGE=re.compile(r"\b(lodges?|loge|guest ?-?houses?|hotels?|tea ?-?house|tea ?shop|inn|home ?-?stay|resort|hostel|bhatti|motel)\b",re.I)
NOT=re.compile(r"\b(school|hospital|clinic|police|army|office|museum|monaster|gomp?a|temple|bank|treks?\b|trekking|expedition|travels?|tours?|adventure|heli|kathmandu|thamel|pvt|ltd|association|helipad|toilet|kitchen|store room|staff|package|pokhara|sarangkot|camping zone|station)",re.I)
PLAIN=re.compile(r"\b(the|and|n|at|lodges?|loge|guesthouses?|houses?|hotels?|restaurants?|resturants?|restro|tea|inn|home|stay|homestay|resorts?|hostel|cafe|bar|bakery|pvt|ltd|nepal|new|namche|baza+r|bazz?ar|chh?omrong)\b",re.I)
def core(n,towns=()):                                # what is left of a name without the words that every lodge uses
    t=re.sub(r'[^a-z0-9 ]',' ',n.lower()); t=re.sub(r'guest house','guesthouse',t); t=re.sub(r'view ?point','viewpoint',t); t=re.sub(r'(\w{4,})(lodge|hotel)\b',r'\1 \2',t); full=t
    for w in towns: t=t.replace(w,' ')
    t=''.join(PLAIN.sub(' ',t).split()); return t or ''.join(full.split())
def same(a,b,towns): p,q=core(a,towns),core(b,towns); return p==q or difflib.SequenceMatcher(None,p,q).ratio()>.86
def trail(id):                                       # the path as the app has it
    b=open(f'../treks/{id}.pack','rb').read(); n=int.from_bytes(b[4:8],'little'); h=json.loads(b[8:8+n]); o,l=h['trail']['data']; d=np.frombuffer(zlib.decompress(b[8+n+o:8+n+o+l]),'<i4').reshape(-1,3).cumsum(0)*.05; return h,d
def tidy(n):
    n=re.sub(r'\s+',' ',n).strip(' .,-'); n=re.sub(r'\s*,.*$','',n) if len(n)>38 else n; n=re.sub(r'\s*&\s*',' & ',n); return n[0].upper()+n[1:]
OUT={}; ALL=['manaslu','annapurna','mardi','everest']
for id in ALL:
    T=importlib.import_module(id); C=cache(T if id!='mardi' else importlib.import_module('annapurna')); AREA,_=grids(T); H,Q=trail(id); OE,ON=AREA['e0']+61440,AREA['n1']-61440; UT=Transformer.from_crs(4326,T.GEO['epsg'],always_xy=True)
    def at(g):
        c=g.centroid; e,n=UT.transform(c.x,c.y); x,z=e-OE,ON-n; d=np.hypot(Q[:,0]-x,Q[:,1]-z); k=int(d.argmin()); return x,z,float(d[k]),k*H['trail']['step'],c
    places=H['places']; towns=sorted({w for p in places for w in [p['n'].lower(),*([p['t'].lower()] if p.get('t') else [])]},key=len,reverse=True); x0,y0,x1,y1=T.GEO['box']; rec=[]
    B=pq.read_table(C+'building.parquet'); B=B.filter(pc.is_valid(pc.struct_field(B['names'],'primary'))).to_pylist()
    for r in B:
        n=r['names']['primary']; en=dict(r['names'].get('common') or []).get('en'); n=en or n
        if not (LODGE.search(n) or r['class']=='hotel') or NOT.search(n): continue
        x,z,d,s,c=at(shapely.from_wkb(r['geometry']))
        if d<=REACH: rec.append(dict(n=n,x=x,z=z,d=d,s=s,src='o',lon=c.x,lat=c.y,b=1))
    P=pq.read_table(C+'place.parquet').to_pylist(); pin=collections.Counter(); got=[]
    for r in P:
        n=(r['names'] or {}).get('primary') or ''
        if not n or not n.isascii() or NOT.search(n) or not (LODGE.search(n) or re.search(r'\bmountain home\b',n,re.I)) or r.get('operating_status') in ('permanently_closed','temporarily_closed') or (r.get('confidence') or 0)<.45: continue
        x,z,d,s,c=at(shapely.from_wkb(r['geometry'])); 
        if d>REACH: continue
        pin[(round(c.x,5),round(c.y,5))]+=1; got.append(dict(n=n,x=x,z=z,d=d,s=s,src='p',lon=c.x,lat=c.y,b=0,by=sorted({q['dataset'] for q in r['sources'] if q['dataset']!='Overture'})))
    dropped=collections.Counter()
    for r in got:
        near=min(places,key=lambda p:abs(p['s']-r['s'])); 
        if pin[(round(r['lon'],5),round(r['lat'],5))]>1: dropped['shared pin']+=1; continue           # several businesses on one spot: a pin dropped for a whole village
        if any(re.search(r'\b'+re.escape(w)+r'\b',r['n'].lower()) and abs(p['s']-r['s'])>3500 for p in places for w in [p['n'].lower()]): dropped['another village']+=1; continue
        m=next((q for q in rec if q['src']!='p' and abs(q['s']-r['s'])<900 and same(q['n'],r['n'],towns)),None)
        if m: m['src']='op'; continue
        rec.append(r)
    keep=[]                                          # one line per lodge: a lodge with two named buildings is one lodge
    for r in sorted(rec,key=lambda r:(r['src']=='p',r['d'])):
        if any(abs(q['s']-r['s'])<600 and same(q['n'],r['n'],towns) for q in keep): dropped['named twice']+=1; continue
        keep.append(r)
    keep.sort(key=lambda r:(r['s'],r['d']))
    OUT[id]=[[tidy(r['n']),int(r['s']),round(r['x']),round(r['z']),r['src'],round(r['lat'],5),round(r['lon'],5)] for r in keep]; c=collections.Counter(r['src'] for r in keep)
    print(id,len(keep),'lodges; on a mapped building only',c['o'],', in both',c['op'],', in the places layer only',c['p'],'; left out',dict(dropped))
    if '--list' in sys.argv:
        for r in keep: p=min(places,key=lambda p:abs(p['s']-r['s'])); print('  %6.1f km %-24s %-44s %s %3.0f m'%(r['s']/1000,p['n'],tidy(r['n']),r['src'],r['d']))
js='// Made by tools/lodges.py. Lodges on public maps, Overture Maps release 2026-12-16: name, metres along the path, x, z, source, latitude, longitude.\n// Source: o = a named building in OpenStreetMap (ODbL), p = Overture Places, from Meta, Microsoft and Foursquare (CDLA Permissive 2.0, Apache 2.0), op = both.\n// A record is not a recommendation, and does not mean that the lodge is open.\nexport const LODGES = {\n'
for id in ALL: js+=f'  {id}: [\n'+''.join('    '+json.dumps(r,ensure_ascii=False)+',\n' for r in OUT[id])+'  ],\n'
open('../src/lodges.js','w').write(js+'};\n'); print(len(js),'bytes')
