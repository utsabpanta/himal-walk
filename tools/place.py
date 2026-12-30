"""Where a trek's cached downloads live, and the grids everything is measured on."""
import os
def cache(T):
    c=os.path.join(os.environ.get('TREK_CACHE','cache'),T.INFO['id'],''); os.makedirs(c,exist_ok=True); return c
def grids(T):                                        # CORE: 61.44 km square in full detail. AREA: 122.88 km square around it, for the far mountains
    e,n=T.GEO['core']; return dict(e0=e-30720,n1=n+30720,size=122880),dict(e0=e,n1=n,size=61440)
