from shapely.geometry import LineString,box,Polygon
from shapely.ops import unary_union
import shapely as sh, json
d=json.load(open('geo.json'))
def surface(rad,filter):
 g=unary_union([LineString(p).buffer(w/2+rad,quad_segs=4) for w,p in d['roads'] if filter(w)]).simplify(.12)
 return [[[list(map(lambda f: round(f,2),x)) for x in ring.coords[:-1]] for ring in [p.exterior,*p.interiors]] for p in sh.get_parts(g) if p.area>1]
d['side']=surface(1.55,lambda w:True)
d['tarmac']=surface(0,lambda w:w>3)
d['white']=surface(-.26,lambda w:w>3)
json.dump(d,open('geo.json','w'),separators=(',',':'))
