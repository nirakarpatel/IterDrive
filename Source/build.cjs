const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8'), images={};
for(const [k,f] of Object.entries({day:'kloofendal_48d_partly_cloudy_puresky',night:'qwantani_night_puresky',road:'asphalt_02',walk:'herringbone_pavement',grass:'leafy_grass'}))images[k]='data:image/jpeg;base64,'+fs.readFileSync(f+'.tex').toString('base64');
const game=['scene','campus','vehicle','play'].map(f=>read(f+'.js')).join('\n');
new Function(game);
const html=read('index.html').replace('/*THREE*/',()=> '/*'+read('three.license')+'*/\n'+read('three.js')).replace('/*GEO*/',()=>read('geo.json')).replace('/*ASSET*/',()=>JSON.stringify(images)).replace('/*GAME*/',()=>game);
fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/index.html',html);console.log(html.length);

