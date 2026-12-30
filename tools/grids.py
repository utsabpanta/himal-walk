"""Reads the open data for one trek's area onto one metric grid and keeps it in a cache folder: grids.py <trek> dem cover sat:20251026:C sat:20200210:B:winter patch:20251016:C"""
import numpy as np, rasterio, os, sys, importlib, concurrent.futures as cf
from rasterio.warp import reproject, Resampling
from rasterio.vrt import WarpedVRT
from rasterio.transform import from_origin
from rasterio.windows import from_bounds
from place import cache, grids
os.environ.setdefault('GDAL_DISABLE_READDIR_ON_OPEN','EMPTY_DIR'); os.environ.setdefault('GDAL_HTTP_MAX_RETRY','3')
T=importlib.import_module(sys.argv[1]); G=T.GEO; C=cache(T); AREA,CORE=grids(T); CRS=f"EPSG:{G['epsg']}"
def dem():
    out=np.full((4099,4099),np.nan,'f4'); TF=from_origin(AREA['e0']-45,AREA['n1']+45,30,30)   # cell centres sit on the tile corners, one row spare all round
    def one(a):
        n,e=a; k=f'Copernicus_DSM_COG_10_N{n}_00_E{e:03d}_00_DEM'
        with rasterio.open(f'/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/{k}/{k}.tif') as r: return r.read(1),r.transform,r.crs
    with cf.ThreadPoolExecutor(6) as ex:
        for a,t,c in ex.map(one,[(n,e) for n in G['dem'][0] for e in G['dem'][1]]):
            o=np.full_like(out,np.nan); reproject(a,o,src_transform=t,src_crs=c,dst_transform=TF,dst_crs=CRS,resampling=Resampling.cubic,dst_nodata=np.nan)
            m=np.isfinite(o)&~np.isfinite(out); out[m]=o[m]
    bad=np.isnan(out)                                # hairline seams between source squares
    if 0<bad.sum()<40000:
        from scipy.ndimage import distance_transform_edt as edt; j,i=edt(bad,return_distances=False,return_indices=True); out=out[j,i]
    print('dem gaps',bad.sum(),'highest %.0f m'%np.nanmax(out)); np.save(C+'dem30.npy',out)
def cover():
    S=CORE; TF=from_origin(S['e0'],S['n1'],10,10); o=np.zeros((6144,6144),'u1'); W,So,E,N=G['box']
    for t in G['cover']:
        with rasterio.open(f'/vsicurl/https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_{t}_Map.tif') as r:
            b=r.bounds; w=from_bounds(max(W,b.left),max(So,b.bottom),min(E,b.right),min(N,b.top),r.transform).round_offsets().round_lengths(); a=r.read(1,window=w); p=np.zeros_like(o)
            reproject(a,p,src_transform=r.window_transform(w),src_crs=r.crs,dst_transform=TF,dst_crs=CRS,resampling=Resampling.nearest); o=np.where(o==0,p,o)
    np.save(C+'cover10.npy',o); print('cover',dict(zip(*[v.tolist() for v in np.unique(o,return_counts=True)])))
def sat(day='20251026',s='C',tag=''):
    def find(z,t):                                   # the same day can hold more than one copy of a tile
        for k in (0,1,2):
            u=f"/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/{int(z[:2])}/{z[2]}/{t}/{day[:4]}/{int(day[4:6])}/S2{s}_{z}{t}_{day}_{k}_L2A/B%s.tif"
            try:
                with rasterio.open(u%'04'): return u
            except rasterio.errors.RasterioIOError: pass
        print('no photo for',z,t); return None
    with cf.ThreadPoolExecutor(8) as ex: U=[u for u in ex.map(lambda a:find(*a),G['sat']) if u]
    def one(a):
        u,B,px=a
        with rasterio.open(u) as r0:
            with (WarpedVRT(r0,crs=CRS,resampling=Resampling.average) if r0.crs.to_epsg()!=G['epsg'] else r0) as r:
                b=r.bounds; L,R=max(B['e0'],b.left),min(B['e0']+B['size'],b.right); D,Up=max(B['n1']-B['size'],b.bottom),min(B['n1'],b.top)
                if R-L<px or Up-D<px: return None
                c0,c1=int(np.ceil((L-B['e0'])/px)),int((R-B['e0'])//px); r0_,r1=int(np.ceil((B['n1']-Up)/px)),int((B['n1']-D)//px)      # snapped to the output grid
                w=from_bounds(B['e0']+c0*px,B['n1']-r1*px,B['e0']+c1*px,B['n1']-r0_*px,r.transform)
                return r.read(1,window=w,out_shape=(r1-r0_,c1-c0),resampling=Resampling.average),r0_,r1,c0,c1
    for name,B,px in(('core',CORE,10),('area',AREA,40)):
        n=B['size']//px; o=np.zeros((3,n,n),'u2'); J=[(i,(u%b,B,px)) for u in U for i,b in enumerate(('04','03','02'))]
        with cf.ThreadPoolExecutor(12) as ex:
            for (i,_),v in zip(J,ex.map(lambda j:one(j[1]),J)):
                if v is None: continue
                a,r0,r1,c0,c1=v; q=o[i,r0:r1,c0:c1]; m=q==0; q[m]=a[m]
        print(name,tag,'gaps %.3f%%'%((o[0]==0).mean()*100),flush=True); np.save(C+f'sat{tag}_{name}.npy',o)
def patch(day,s='C',top='3600'):                     # small clouds below the snow, and their shadows, filled from a clear photo of another day
    from scipy.ndimage import gaussian_filter,binary_dilation,binary_opening
    if not os.path.exists(C+'satpatch_core.npy'): sat(day,s,'patch')
    wide=lambda q,r:np.repeat(np.repeat(gaussian_filter(q.reshape(q.shape[0]//4,4,-1,4).mean((1,3)),r/4),4,0),4,1); D=np.load(C+'dem30.npy').astype('f4'); e0=CORE['e0']-AREA['e0']; n0=AREA['n1']-CORE['n1']
    for f in ('core','area'):
        p=C+f'sat_{f}.npy'; k=C+f'satraw_{f}.npy'
        if not os.path.exists(k): os.rename(p,k)
    a,b=(np.load(C+f'sat{t}_core.npy').astype('f4') for t in('raw','patch')); ix=((e0 if e0 else 0)+(np.arange(a.shape[1])+.5)*10)/30; iy=(n0+(np.arange(a.shape[1])+.5)*10)/30; low=D[np.ix_(iy.astype(int)+1,ix.astype(int)+1)]<float(top)
    ok=(b.min(0)>0)&(a.min(0)>0)&low; cloud=binary_opening(ok&(a.min(0)-b.min(0)>450)&(a[2]>.62*a[0]),iterations=1); near=wide(cloud.astype('f4'),45)>.004; sa,sb=(gaussian_filter(q.mean(0),1.2) for q in(a,b)); also=binary_dilation((b.min(0)>1500)&(b.min(0)-a.min(0)>300),iterations=8); shade=binary_opening(ok&near&~also&(sa<.62*sb),iterations=2)
    m=binary_dilation(cloud,iterations=9)|binary_dilation(shade,iterations=5); w=np.clip(gaussian_filter(m.astype('f4'),3)*1.5,0,1)*(b.min(0)>0)*(1-np.clip(gaussian_filter((also&~cloud).astype('f4'),2)*1.5,0,1))
    keep=(~m&ok).astype('f4'); tone=np.stack([wide(a[i]*keep,40)/np.maximum(wide(b[i]*keep,40),1) for i in range(3)]); b*=np.clip(tone,.7,1.4)
    o=a*(1-w)+b*w; np.save(C+'sat_core.npy',o.astype('u2')); n=a.shape[1]//4; A=np.load(C+'satraw_area.npy'); y,x=n0//40,e0//40; s_=lambda q:q.reshape(3,n,4,n,4).mean((2,4)); w4=w.reshape(n,4,n,4).mean((1,3)); q=A[:,y:y+n,x:x+n]; A[:,y:y+n,x:x+n]=np.where(w4>.02,s_(o),q).astype('u2'); np.save(C+'sat_area.npy',A)
    print('clouds filled %.2f km2, shadows %.2f km2'%(cloud.sum()/1e4,shade.sum()/1e4))
if __name__=='__main__':
    for a in sys.argv[2:]: f,*p=a.split(':'); globals()[f](*p)
