"""What people decide about this trek: names, stages, notes. Everything measured comes from the data."""
INFO=dict(id='manaslu',name='Manaslu Circuit',local='मनास्लु',pass_=dict(n='Larkya La',sign=5106,osm=5160),start='Machha Khola',end='Dharapani',photo='2025-10-26')
# where it is: map zone, north-west corner of the detailed square, the box (west, south, east, north) to fetch map data for, and the tiles that cover it
GEO=dict(epsg=32645,core=(238720,3182160),box=(84.1,27.9,85.2,28.9),dem=((27,28,29),(84,85)),cover=('N27E084',),sat=(('45R','TL'),('45R','TM'),('45R','UL'),('45R','UM'),('45R','TN'),('45R','UN')),day='2025-10-26',sun=(160.2,47.0))
# the way it goes: points to pass through, and the name the path has on the map
ROUTE=dict(named=('Manaslu Circuit',),via=[('Machha Khola',84.8738,28.2293),('Jagat',84.8959,28.3514),('Philim',84.8966,28.3933),('Deng',84.867,28.4791),('Namrung',84.7679,28.5451),('Lho',84.702,28.574),('Samagaon',84.644,28.5847),('Samdo',84.6341,28.6509),('Larke Phedi',84.5843,28.659),('Bimthang',84.4708,28.6345),('Dharapani',84.3584,28.519)])
PLACES=[
('Machha Khola',84.8738,28.2293),('Khorlabesi',84.8831,28.2544),('Tatopani',84.8985,28.2757,dict(t='hot springs')),('Dobhan',84.9059,28.2955),('Jagat',84.8959,28.3514),('Salleri',84.8884,28.3601),
('Philim',84.8966,28.3933),('Chisopani',84.8947,28.4091),('Nyak Phedi',84.9002,28.4416),('Pewa',84.8833,28.4623),('Deng',84.867,28.4791),('Bihi',84.8625,28.5083),('Ghap',84.8257,28.5312),('Namrung',84.7679,28.5451),('Lhi',84.7383,28.5613),('Lho',84.702,28.574),
('Shyala',84.6726,28.5742),('Samagaon',84.644,28.5847),('Samdo',84.6341,28.6509),('Larke Bazar',84.6245,28.6579),('Dharmasala',84.5843,28.659,dict(t='Larke Phedi')),('Larkya La',84.52041,28.66389,dict(k='pass')),('Bimthang',84.4708,28.6345),('Surki Khola',84.419,28.5922),('Gowa',84.4087,28.5735),('Tilije',84.3812,28.5452),('Dharapani',84.3584,28.519)]
SKIP_PEAKS={'Manaslu East Pinnacle','Manaslu North','K’o-chiang'}
PEAK_NAMES={'Himachuli':'Himalchuli'}
# more seasons: name, day of the photo, and where the sun stood in it (degrees from north, degrees up)
SEASONS=[('winter','2020-02-10',(151.5,42.4))]
PEAK_MIN=5900
