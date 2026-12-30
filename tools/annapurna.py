"""What people decide about this trek: names, stages, notes. Everything measured comes from the data."""
INFO=dict(id='annapurna',name='Annapurna Base Camp',local='अन्नपूर्ण',start='Nayapul',end='Annapurna Base Camp',photo='2025-10-26')
GEO=dict(epsg=32644,core=(741600,3177120),box=(83.35,28.0,84.3,28.85),dem=((27,28),(83,84)),cover=('N27E081','N27E084'),sat=(('44R','QS'),('44R','QT'),('44R','PS'),('44R','PT'),('45R','TL'),('45R','TM')),day='2025-10-26',sun=(159.0,46.7))
# up the old way by Ghorepani, with Poon Hill as a side trip there and back, and on to base camp
ROUTE=dict(named=(),track=2.4,via=[('Nayapul',83.7690,28.2995),('Birethanti',83.7748,28.3095),('Hile',83.7412,28.3436,1.4),('Tikhedhunga',83.7422,28.3491),('Ulleri',83.7354,28.3567),('Banthanti',83.7324,28.3683),('Nangethanti',83.7103,28.3842),('Ghorepani',83.6999,28.4025),('Poon Hill',83.6895,28.4001),('Ghorepani',83.6999,28.4025),('Deurali Pass',83.7127,28.3955),('Ban Thanti',83.749,28.3942),('Tadapani',83.7653,28.3965),('Chuile',83.7766,28.4062),('Gurjung',83.7864,28.409),('Chhomrong',83.8183,28.4185),('Sinuwa',83.8385,28.4353),('Bamboo',83.8569,28.457),('Dovan',83.8699,28.4699),('Himalaya',83.8886,28.4848),('Deurali',83.8983,28.4976),('Machhapuchhre Base Camp',83.9075,28.5268),('Annapurna Base Camp',83.8778,28.5308)])
PLACES=[
('Nayapul',83.7690,28.2995),('Birethanti',83.7748,28.3095),('Hile',83.7412,28.3436),('Tikhedhunga',83.7422,28.3491),('Ulleri',83.7354,28.3567),('Banthanti',83.7324,28.3683),('Nangethanti',83.7103,28.3842),('Ghorepani',83.6999,28.4025),
('Poon Hill',83.6895,28.4001,dict(k='view',t='viewpoint sunrise',face=342)),('Deurali Pass',83.7127,28.3955),('Ban Thanti',83.749,28.3942),('Tadapani',83.7653,28.3965),('Chuile',83.7766,28.4062),('Gurjung',83.7864,28.409),('Chhomrong',83.8183,28.4185),
('Sinuwa',83.8385,28.4353),('Bamboo',83.8569,28.457),('Dovan',83.8699,28.4699),('Himalaya',83.8886,28.4848),('Hinku Cave',83.8927,28.4931),('Deurali',83.8983,28.4976),('Machhapuchhre Base Camp',83.9075,28.5268,dict(t='MBC Fishtail')),('Annapurna Base Camp',83.8778,28.5308,dict(k='camp',t='ABC'))]
SKIP_PEAKS=set()
PEAK_NAMES={'Machapuchare':'Machhapuchhre','Baraha Shikhar (Annapurna Fang Peak)':'Annapurna Fang','Annapurna Middle Peak':'Annapurna Central'}
PEAK_MIN=5500
SEASONS=[('winter','2020-02-10',(150.5,42.0))]
TREELINE=3750                                        # above this the land-cover map's woods are drawn as low scrub
