from data import *
import numpy as np
from PIL import Image,ImageDraw
h,pr=np.load('raster.npy')
im=Image.fromarray(np.clip(np.dstack([h*10,pr*200,h*5]),0,255).astype('uint8'))
dr=ImageDraw.Draw(im)
def co(x,z):return round(1000+2*x-0.014*z),round(1200+2*z+0.014*x)
for i,t,p in w:
 if t.get('highway') or t.get('building'):dr.line([co(*pt) for pt in p],'#ffffff' if t.get('highway') else '#4488ff',2)
im.crop((600,500,1400,1800)).resize((600,975)).save('analysis.png')
