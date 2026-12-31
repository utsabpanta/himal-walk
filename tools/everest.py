"""What people decide about this trek: names, stages, notes. Everything measured comes from the data."""
INFO=dict(id='everest',name='Everest Base Camp',local='सगरमाथा',start='Lukla',end='Everest Base Camp',photo='2024-10-28')
GEO=dict(epsg=32645,core=(447360,3115680),box=(86.35,27.45,87.3,28.35),dem=((27,28),(86,87)),cover=('N27E084','N27E087'),sat=(('45R','VL'),('45R','VM'),('45R','WL'),('45R','WM')),day='2024-10-28',sun=(157.7,46.3))
# the usual way by Tengboche and Dingboche. From Gorak Shep, up Kala Patthar and back first, then on to base camp
ROUTE=dict(named=(),track=1.6,via=[('Lukla',86.7307,27.689),('Cheplung',86.7178,27.7038),('Nurning Ghat',86.716,27.7186),('Phakding',86.7127,27.7401),('Benkar',86.7178,27.7629),('Monjo',86.723,27.7719),('Jorsale',86.7221,27.7785),('Namche Bazaar',86.7125,27.8045),('Kyangjuma',86.7311,27.823),('Phunki Thanga',86.7464,27.8318),('Tengboche',86.7642,27.8360),('Deboche',86.7735,27.8419),('Pangboche',86.7902,27.8558),('Shomare',86.8054,27.8677),('Dingboche',86.8309,27.8935),('Thukla',86.8055,27.9237),('Lobuche',86.8101,27.9481),('Gorak Shep',86.8289,27.9807),('Kala Patthar',86.8284,27.9958),('Gorak Shep',86.8289,27.9807),('Everest Base Camp',86.8527,28.0043)])
PLACES=[
('Lukla',86.7307,27.689),('Cheplung',86.7178,27.7038),('Nurning Ghat',86.716,27.7186),('Phakding',86.7127,27.7401),('Benkar',86.7178,27.7629),('Monjo',86.723,27.7719,dict(t='Sagarmatha National Park')),('Jorsale',86.7221,27.7785),('Hillary Bridge',86.7188,27.7905),
('Namche Bazaar',86.7125,27.8045),('Kyangjuma',86.7311,27.823),('Phunki Thanga',86.7464,27.8318,dict(t='Phungi Thenga')),('Tengboche',86.7642,27.8360,dict(t='monastery')),('Deboche',86.7735,27.8419),('Pangboche',86.7902,27.8558),('Shomare',86.8054,27.8677),
('Dingboche',86.8309,27.8935),('Thukla',86.8055,27.9237,dict(t='Dughla')),('Lobuche',86.8101,27.9481),('Gorak Shep',86.8289,27.9807,dict(t='Gorakshep')),('Kala Patthar',86.8284,27.9958,dict(k='view',bare=True,t='sunrise viewpoint',face=95)),
('Everest Base Camp',86.8549,28.0024,dict(k='camp',t='EBC south base camp'))]
# lesser tops of the same mountains, which would only crowd the view
SKIP_PEAKS={'Everest South Peak','Lhotse North I','Lhotse North II','Lhotse Middle I','Lhotse Middle II','Lhotse Nup I','Lhotse Nup II','Nuptse II','Nuptse Shar I','Nuptse Shar II','Nuptse Shar III','Nuptse Nup I','Nuptse Nup II','Makalu East','Makalu Southeast','Changtse West','Shartse II','Chamlang East','Chamlang Central','Peak 4','Peak 41','Hongku Chuli West','Hungchi Northwest','Hungchi East'}
PEAK_NAMES={'Mount Everest':'Everest','Mount Makalu':'Makalu','Mount Lingtren':'Lingtren','Changtse Peak':'Changtse','Khumbutse Peak':'Khumbutse','Nuptse I':'Nuptse','Shartse I':'Shartse'}
PEAK_MIN=5900
SEASONS=[('winter','2020-02-27',(145.6,47.4))]
TREELINE=4100                                        # above this the land-cover map's woods are drawn as low scrub
