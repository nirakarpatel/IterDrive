import json
from shapely.geometry import Polygon,LineString
d=json.load(open('geo.json'))
for j,(n,p,*_) in enumerate(d['build']):
 f=Polygon(p)
 print(n,[b[0] for b in d['build'][:j] if Polygon(b[1]).intersects(f)],[(i,round(f.distance(LineString(s)),1)) for i,(w,s) in enumerate(d['roads']) if f.distance(LineString(s))<min(3,w*.5)])

