"""Fetches one trek's map extracts from Overture Maps (open data on AWS): overture.py <trek>   (or name single layers after it, like base/water)"""
import sys, os, time, importlib
from urllib.parse import urlparse
import pyarrow.fs as fs, pyarrow.dataset as ds, pyarrow.parquet as pq, concurrent.futures as cf
from place import cache
T=importlib.import_module(sys.argv[1]); C=cache(T); W,S,E,N=T.GEO['box']
kw={}
if os.environ.get('HTTPS_PROXY'): p=urlparse(os.environ['HTTPS_PROXY']); kw=dict(proxy_options={'scheme':'http','host':p.hostname,'port':p.port})
s3=fs.S3FileSystem(anonymous=True,region='us-west-2',request_timeout=60,connect_timeout=20,**kw)
R="overturemaps-us-west-2/release/2026-12-16.0/"
def one(a):
    th,ty=a.split('/'); t=time.time(); d=ds.dataset(f"{R}theme={th}/type={ty}/",filesystem=s3,format='parquet'); b=lambda k: ds.field('bbox',k)
    q=d.to_table(filter=(b('xmin')<E)&(b('xmax')>W)&(b('ymin')<N)&(b('ymax')>S)); pq.write_table(q,C+f'{ty}.parquet'); print(ty,q.num_rows,round(time.time()-t),'s',flush=True)
with cf.ThreadPoolExecutor(6) as ex: list(ex.map(one,sys.argv[2:] or ['transportation/segment','base/water','base/land','buildings/building','divisions/division','places/place','base/infrastructure']))
