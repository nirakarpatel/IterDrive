import json,pyproj
tr=pyproj.Transformer.from_crs(4326,32645,always_xy=True)
x,y=tr.transform(85.80127,20.24772)
for s in json.load(open('m.json'))['tilesets'][0]['sources']:
 a=s['affineTransform']
 if a['translateX']<x<a['translateX']+12500 and a['translateY']>y>a['translateY']-12500:
  print(x,y,s)
  tile=s['uris'][0]
import rasterio as rio, numpy as np
url=(json.load(open('m.json'))['uriPrefix']+tile).replace('gs://','https://storage.googleapis.com/')
print(url,flush=True)
with rio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',GDAL_HTTP_TIMEOUT=12):
 with rio.open('/vsicurl/'+url) as f:
  print(f.profile,flush=True)
  r,c=f.index(x,y)
  arr=f.read([2,3],window=rio.windows.Window(c-1000,r-1200,2000,2400))
  print(arr.max(axis=(1,2)))
  np.save('raster.npy',arr)
