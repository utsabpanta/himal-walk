"""Makes the two smaller sizes of every picture on the trek pages: python3 tools/pictures.py      (needs Pillow)
Draw a picture at 1600 by 900 as pages/img/NAME.jpg, then run this for NAME-m.jpg (1200) and NAME-s.jpg (800)."""
import os
from PIL import Image
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../pages/img')
for f in sorted(os.listdir(D)):
    if f[:-4].endswith(('-m','-s')): continue
    im=Image.open(os.path.join(D,f)).convert('RGB'); assert im.size==(1600,900),f
    for k,w in (('m',1200),('s',800)): im.resize((w,w*9//16),Image.LANCZOS).save(os.path.join(D,f'{f[:-4]}-{k}.jpg'),quality=82,optimize=True,progressive=True)
