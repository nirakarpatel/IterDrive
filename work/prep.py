from data import *
import numpy as np, shapely as sh, random
from shapely.geometry import Polygon,LineString,Point,box
from shapely.ops import unary_union
from shapely.affinity import rotate
random.seed(9)
h,pr=np.load('raster.npy')
def xy(p):return [[round((x-255)*.69,1),round((y-484)*.664,1)] for x,y in p]
def height(poly):
 a,b,c,d=map(round,poly.bounds)
 z,x=np.mgrid[b:d+1,a:c+1]
 mask=sh.contains_xy(poly,x,z)
 r=np.rint(1200+2*z+.014*x).astype(int)[mask]; col=np.rint(1000+2*x-.014*z).astype(int)[mask]
 v=h[r,col][pr[r,col]>.45]
 return round(float(np.percentile(v,73)),1) if v.size>10 else 0
build=[];roads=[];grounds=[];area=None;water=[]
def add(name,p,lv=0,k=0,holes=[]):
 if p[0]==p[-1]:p=p[:-1]
 poly=Polygon(p,holes)
 assert poly.is_valid,name
 est=height(poly)
 if not lv:lv=max(2,min(9,round(est/3.35))) if est else 5
 print(name,est,lv)
 build.append([name,p,lv,k,holes,est])
for i,t,p in w:
 if i==491040107:area=p
 if i==870599558:water=[a for a in p if abs(a[1])<530]
 if 'highway' in t and t['highway'] not in ['steps','construction','proposed']:
  if i==366637178:p[0]=[49,-205]
  if i==1523416744:p[1:3]=[[-83,-83],[-81,-63],[-81,-48]]
  if i in [1366786152,1366786153,1523416728]:continue
  for line in sh.get_parts(LineString(p).intersection(box(-415,-453,415,414))):
   if line.length>0: roads.append([2.5 if t['highway'] in ['path','footway'] else 7.6 if t['highway']=='service' else 8.6, list(line.coords)])
 if i in [1523416735,1523416737,1523416741]:grounds.append([t['name'],p])
 if t.get('building') and t.get('name') and abs(p[0][0])<160 and abs(p[0][1])<340:
  name=t['name'].replace('ITER Administrative Block','Administrative Block').replace('S-Block (Sports Complex)','Sports Complex')
  holes=[[[-70,-201],[-58,-206],[-57,-192],[-66,-181],[-74,-195]]] if 'Admin' in name else []
  if 'D-block' in name:holes=[[[-68,-86],[-57,-86],[-57,-63],[-68,-63]]]
  add(name,p,int(t.get('building:levels',0)),1 if 'Hostel' in name else 2 if 'Library' in name else 3 if 'Admin' in name or 'C-block' in name else 4 if 'Auditorium' in name or 'F-Block' in name else 0,holes)
add('E Block • West',xy([(196,466),(214,424),(295,458),(277,506),(257,499),(260,490)]),0,2,[xy([(226,455),(232,441),(248,448),(242,462)]),xy([(260,469),(267,455),(276,459),(269,474)])])
add('E Block • East',xy([(283,498),(299,464),(312,425),(369,449),(361,468),(374,474),(350,530),(326,519),(329,512),(310,504),(306,510)]),0,4,[xy([(310,488),(322,460),(338,466),(343,456),(352,461),(339,499)])])
hostels=[
[(133,539),(170,518),(213,594),(228,605),(229,635),(188,637),(172,608),(152,569)],
[(243,582),(355,580),(356,616),(338,616),(337,609),(324,609),(323,619),(308,619),(307,610),(292,611),(291,616),(275,616),(274,610),(261,610),(260,618),(245,618)],
[(214,655),(234,655),(234,663),(245,663),(245,655),(265,655),(265,663),(277,663),(277,654),(295,654),(296,662),(308,662),(309,653),(324,653),(325,696),(214,700)],
[(338,629),(370,628),(370,739),(342,739),(342,710),(335,710),(335,676),(342,676)],
[(394,631),(433,631),(433,738),(393,738),(393,700),(401,700),(401,688),(393,688)],
[(451,678),(464,678),(474,731),(450,731)],
[(285,759),(297,759),(297,867),(276,867),(276,759)],
[(363,754),(469,754),(469,789),(448,789),(448,780),(432,780),(432,788),(408,788),(408,780),(392,780),(392,788),(363,788)],
[(362,807),(467,807),(477,856),(439,856),(439,841),(362,841)]]
hostels[2]=[(x,y+12 if y<675 else y) for x,y in hostels[2]]
hostels[7]=[(x,min(y,780)) for x,y in hostels[7]]
for j,p in enumerate(hostels):
 holes=[xy([(407,650),(419,650),(419,668),(407,668)]),xy([(407,708),(420,708),(420,722),(407,722)])] if j==4 else []
 add(['Lawn Road Hostel','North Wing Hostel','West Court Hostel','Junction Hostel','East Court Hostel','Canal Hostel','Southwest Hostel','South Court Hostel','South End Hostel'][j],([[29,155],[40,155],[40,243],[29,243]] if j==6 else xy(p)),0,1,holes)
add('West Road Hostel',[[-124,35],[-114,31],[-93,88],[-103,92]],5,1)
add('Garden Hostel',[[-79,78],[-70,74],[-64,89],[-57,93],[-58,101],[-69,99]],5,1)
add('Corner Hostel',[[97,74],[117,74],[117,88],[97,88]],5,1)
add('South Annex',[[54,184],[69,184],[69,199],[54,199]],5,1)
add('South Residence',[[54,221],[69,221],[69,238],[54,238]],5,1)
roads.extend([[7.5,[[46,110],[52,114],[52,136]]],[5,[[89,94],[129,94],[129,174]]],[6,[[89,65],[89,57],[85,56]]],[4,[[21,173],[11,173],[10,228]]],[5,[[92,-18],[119,-28],[142,-29]]],[4,[[-114,-268],[-130,-265]]],[3,[[-38,-67],[-30,-99],[38,-86]]],[3,[[-37,-65],[31,-49]]],[3,[[-52,-4],[10,17],[57,34]]]])
# Generate surrounding residential massing only beyond the campus, constrained by streets and satellite building presence.
protected=unary_union([Polygon(area).buffer(6),LineString(water).buffer(4)]+[Polygon(b[1]).buffer(5) for b in build]+[LineString(p).buffer(wd/2+1.8) for wd,p in roads])
sh.prepare(protected)
city=[]
for x in range(-387,400,18):
 for z in range(-428,397,20):
  if random.random()<.16:continue
  a=random.uniform(4,8);b=random.uniform(5,9)
  poly=rotate(box(x-a,z-b,x+a,z+b),random.choice([0,7,10,-9]))
  if protected.intersects(poly):continue
  est=height(poly)
  if est<2.5 and random.random()<.79:continue
  city.append([[[round(x,1),round(y,1)] for x,y in list(poly.exterior.coords)[:-1]],max(1,min(6,round(est/3.4)))])
json.dump(dict(build=build,roads=roads,grounds=grounds,area=area,water=water,city=city),open('geo.json','w'),separators=(',',':'))
print(len(city),len(roads))


