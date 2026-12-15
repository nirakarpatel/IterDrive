import json
data=json.load(open('osm.json',encoding='utf8'))['elements']
n={e['id']: [round((e['lon']-85.80127)*104500,1),round((20.24772-e['lat'])*110700,1)] for e in data if e['type']=='node'}
w=[(e['id'],e.get('tags',{}),[n[i] for i in e['nodes']]) for e in data if e['type']=='way']
