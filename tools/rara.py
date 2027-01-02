"""What people decide about this trek: names, stages, notes. Everything measured comes from the data."""
INFO=dict(id='rara',name='Rara Lake',local='रारा ताल',start='Jumla',end='Rara Lake',photo='2024-11-18')
GEO=dict(epsg=32644,core=(578880,3284160),box=(81.49,28.84,82.78,29.97),dem=((28,29),(81,82)),cover=('N27E081',),sat=(('44R','NS'),('44R','NT'),('44R','NU'),('44R','PS'),('44R','PT'),('44R','PU')),day='2024-11-18',sun=(163.3,39.6))
# the eastern way, by Danphe Lagna and Ghurchi Lagna. Most companies go out by Sinja and come back this way, but public maps hold no path for parts of the Sinja side
ROUTE=dict(named=('Chautha-Neurigad','Nurigad-Jumla'),track=1.6,join=40,via=[('Jumla',82.1833,29.2745),('Chere Chaur',82.1707,29.3248),('Danphe Lagna',82.1602,29.3443),('Khali Lagna',82.1608,29.3587),('Nauri Ghat',82.1417,29.3983),('Chautha',82.1070,29.4309),('Bulbule',82.1167,29.4483),('Ghurchi Lagna',82.1308,29.4682),('Pina',82.1464,29.4961),('Jhyari',82.1196,29.5094,1.1),('South shore',82.0815,29.5130),('Lake outlet',82.0662,29.526),('Rara Lake',82.0761,29.5378),('Murma Top',82.0397,29.5362)])
PLACES=[
('Jumla',82.1833,29.2745,dict(t='Khalanga Bazaar')),('Chere Chaur',82.1707,29.3248),('Danphe Lagna',82.1602,29.3443,dict(k='pass',bare=True)),('Khali Lagna',82.1608,29.3587),('Nauri Ghat',82.1417,29.3983,dict(t='Nurigad')),('Chautha',82.1070,29.4309),('Bulbule',82.1167,29.4483),('Ghurchi Lagna',82.1308,29.4682,dict(k='pass',bare=True)),
('Pina',82.1464,29.4961),('Jhyari',82.1196,29.5094,dict(t='Jhari')),('Lake outlet',82.0662,29.526),('Rara Lake',82.0761,29.5378,dict(t='park office')),('Murma Top',82.0397,29.5362,dict(k='view',bare=True,t='over the lake',face=99))]
SKIP_PEAKS={'Mukuteshwar Himal'}
PEAK_NAMES={}
PEAK_MIN=4400
SEASONS=[('winter','2022-02-12',(152.1,42.5))]
TREELINE=3800                                        # the woods reach about this high here; the land-cover map calls the scrub above that woods
