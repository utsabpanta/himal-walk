"""Puts the corrections in tools/lodges.fixes.json on top of src/lodges.js: python3 tools/fix_lodges.py      (--check changes nothing)
It needs no downloads and no packages. Doing it twice is the same as doing it once. Each correction is one line for one lodge:
  {"do":"remove", "name":"Old Lodge", "village":"Lho", "why":"closed, issue 12", "day":"2027-01-01"}
  {"do":"rename", "name":"Old Lodge", "to":"New Lodge", ...}
  {"do":"move",   "name":"Old Lodge", "lat":28.5841, "lon":84.6432, ...}
  {"do":"add",    "name":"New Lodge", "lat":28.5841, "lon":84.6432, "osm":"https://www.openstreetmap.org/node/1", ...}
"village" is a place on the trek. It is needed only where two lodges have the same name. Put a missing lodge on OpenStreetMap first and link it here,
because the app says that every name comes from a public map. Keep people's names, phone numbers and addresses out: everybody can read this file."""
import sys, os, json, re, math, zlib
HERE=os.path.dirname(os.path.abspath(__file__)); JS=os.path.join(HERE,'../src/lodges.js'); FIXES=os.path.join(HERE,'lodges.fixes.json')
HEAD='''// Made by tools/lodges.py. Lodges on public maps, Overture Maps release 2026-12-16: name, metres along the path, x, z, source, latitude, longitude.
// Source: o = a named building in OpenStreetMap, p = Overture Places, from Meta, Microsoft and Foursquare, op = both. Corrections from people who know the place are in tools/lodges.fixes.json.
// Terms: this whole list is offered under the Open Database License 1.0. © OpenStreetMap contributors, Overture Maps Foundation.
// The rows marked p or op also carry the notices of CDLA Permissive 2.0 (Meta, Microsoft) and of Apache 2.0 (Foursquare. Copyright 2024 Foursquare Labs, Inc. All rights reserved). See NOTICE.md and licenses/.
// A record is not a recommendation, and does not mean that the lodge is open.
'''
def utm(lon,lat,epsg):                               # map metres, good to a few millimetres inside a zone
    a,f,k=6378137.,1/298.257223563,.9996; n=f/(2-f); A=a/(1+n)*(1+n*n/4+n**4/64); e=2*math.sqrt(n)/(1+n); l=math.radians(lon-((epsg%100)*6-183)); s=math.sin(math.radians(lat))
    t=math.sinh(math.atanh(s)-e*math.atanh(e*s)); x=math.atan2(t,math.cos(l)); y=math.atanh(math.sin(l)/math.hypot(1,t)); c=(n/2-2*n*n/3+5*n**3/16,13*n*n/48-3*n**3/5,61*n**3/240)
    return 500000+k*A*(y+sum(q*math.cos(2*j*x)*math.sinh(2*j*y) for j,q in enumerate(c,1))),k*A*(x+sum(q*math.sin(2*j*x)*math.cosh(2*j*y) for j,q in enumerate(c,1)))
def trek(id):                                        # the path and the villages, from the app's own trek file, and where its map begins
    b=open(os.path.join(HERE,f'../treks/{id}.pack'),'rb').read(); n=int.from_bytes(b[4:8],'little'); h=json.loads(b[8:8+n]); o,l=h['trail']['data']; d=zlib.decompress(b[8+n+o:8+n+o+l]); v=[int.from_bytes(d[i:i+4],'little',signed=True) for i in range(0,len(d),4)]; x=z=0; P=[]
    for i in range(0,len(v),3): x+=v[i]; z+=v[i+1]; P.append((x*.05,z*.05))
    g=re.search(r"GEO=dict\(epsg=(\d+),core=\((\d+),(\d+)\)",open(os.path.join(HERE,id+'.py')).read()); e,c,m=map(int,g.groups()); return P,h['trail']['step'],h['places'],(e,c+30720,m-30720)
def spot(T,lat,lon):                                 # x, z and the nearest metre of the path
    P,step,_,(epsg,e0,n0)=T; e,n=utm(lon,lat,epsg); x,z=e-e0,n0-n; k=min(range(len(P)),key=lambda i:(P[i][0]-x)**2+(P[i][1]-z)**2); return x,z,k*step,math.hypot(P[k][0]-x,P[k][1]-z)
def read(): return {k:[json.loads(r.rstrip(',')) for r in re.findall(r'^    (\[.*\],?)$',b,re.M)] for k,b in re.findall(r'^  (\w+): \[\n(.*?)^  \],$',open(JS).read(),re.M|re.S)}
def write(O): js=HEAD+'export const LODGES = {\n'+''.join(f'  {k}: [\n'+''.join('    '+json.dumps(r,ensure_ascii=False)+',\n' for r in L)+'  ],\n' for k,L in O.items())+'};\n'; open(JS,'w').write(js); print(sum(map(len,O.values())),'lodges,',len(js),'bytes')
def mend(O,fixes=None):
    F=json.load(open(FIXES)) if fixes is None else fixes
    for id,L in F.items():
        if id=='//': continue
        assert id in O,'no trek '+id
        if not L: continue
        T=trek(id); near=lambda s:min(T[2],key=lambda p:abs(p['s']-s))['n']
        for f in L:
            at=f.get('village'); assert not at or at in [p['n'] for p in T[2]],f"{at} is not a place on {id}"; find=lambda n:[r for r in O[id] if r[0]==n and (not at or near(r[1])==at)]; G=find(f['name']); do=f['do']; assert len(G)<2,f"{f['name']}: two lodges have this name on {id}. Say which village"
            if do=='remove': O[id]=[r for r in O[id] if r not in G]
            elif do=='rename': assert G or find(f['to']),f"no {f['name']} on {id}"; [r.__setitem__(0,f['to']) for r in G]
            elif do in('move','add'):
                x,z,s,d=spot(T,f['lat'],f['lon']); assert d<400,f"{f['name']} stands {d:.0f} m from the path"
                if do=='move': assert G,f"no {f['name']} on {id}"
                elif not G: assert f.get('osm','').startswith('https://www.openstreetmap.org/'),f"{f['name']}: put it on OpenStreetMap first, and link it as osm"; G=[[f['name'],0,0,0,'o',0,0]]; O[id]+=G
                G[0][1:4]=[int(s),round(x),round(z)]; G[0][5:]=[round(f['lat'],5),round(f['lon'],5)]
            else: raise SystemExit('do is remove, rename, move or add, not '+do)
        O[id].sort(key=lambda r:r[1])
    return O
if __name__=='__main__':
    O=mend(read())
    if '--check' in sys.argv: print('the corrections fit:',sum(map(len,O.values())),'lodges')
    else: write(O)
