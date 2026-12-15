import json
data=json.load(open('osm.json',encoding='utf8'))['elements']
n={e['id']: [round((e['lon']-85.80127)*104500,1),round((20.24772-e['lat'])*110700,1)] for e in data if e['type']=='node'}
w=[(e['id'],e.get('tags',{}),[n[i] for i in e['nodes']]) for e in data if e['type']=='way']
for id,t,p in w:
 if any(-160<x<215 and -340<z<340 for x,z in p) and ('building' in t or 'highway' in t or 'leisure' in t or 'waterway' in t or id==491040107):
  print(id,t.get('name',t.get('building',t.get('highway',t.get('leisure',t.get('waterway'))))), ' '.join(f'{round(x)},{round(z)}' for x,z in p)[:330])
