"""What people decide about this trek: names, stages, notes. Everything measured comes from the data."""
INFO=dict(id='mardi',name='Mardi Himal',local='मर्दी हिमाल',start='Kande',end='Mardi Himal Base Camp',photo='2025-10-26')
# the same land and photos as the Annapurna Base Camp trek next door, so its downloads can be used again
GEO=dict(epsg=32644,core=(741600,3177120),box=(83.35,28.0,84.3,28.85),dem=((27,28),(83,84)),cover=('N27E081','N27E084'),sat=(('44R','QS'),('44R','QT'),('44R','PS'),('44R','PT'),('45R','TL'),('45R','TM')),day='2025-10-26',sun=(159.0,46.7))
ROUTE=dict(named=('Kande-Australian Camp',),track=1.8,via=[('Kande',83.8241,28.2923),('Australian Camp',83.8283,28.3045),('Pothana',83.8305,28.3134),('Pittam Deurali',83.83,28.3299),('Forest Camp',83.8429,28.3833),('Low Camp',83.857,28.4032),('Badal Danda',83.8545,28.415),('High Camp',83.8678,28.4335),('Lower Viewpoint',83.8771,28.4486),('Upper Viewpoint',83.889,28.4578),('Mardi Himal Base Camp',83.9015,28.4641)])
PLACES=[
('Kande',83.8241,28.2923),('Australian Camp',83.8283,28.3045,dict(t='Thulakharka')),('Pothana',83.8305,28.3134),('Pittam Deurali',83.83,28.3299,dict(t='Bhichok')),('Forest Camp',83.8429,28.3833,dict(t='Kokar')),('Low Camp',83.857,28.4032),('Badal Danda',83.8545,28.415),
('High Camp',83.8678,28.4335),('Lower Viewpoint',83.8771,28.4486),('Upper Viewpoint',83.889,28.4578,dict(k='view',bare=True,t='sunrise',face=51)),('Mardi Himal Base Camp',83.9015,28.4641,dict(k='camp',t='MHBC'))]
SKIP_PEAKS=set()
PEAK_NAMES={'Machapuchare':'Machhapuchhre','Baraha Shikhar (Annapurna Fang Peak)':'Annapurna Fang','Annapurna Middle Peak':'Annapurna Central'}
PEAK_MIN=5500
SEASONS=[('winter','2020-02-10',(150.5,42.0))]
TREELINE=3260                                        # guides: the forest ends by Badal Danda and High Camp is open ridge; the land-cover map calls the scrub above that woods
