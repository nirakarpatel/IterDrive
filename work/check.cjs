const fs=require('fs'),T=require('./three.js'),V=T.Vector3,geo=require('./geo.json'),{sin,cos,atan2,hypot,abs,max,min}=Math,clamp=(x,a,b)=>max(a,min(b,x)),pi=Math.PI;
let src=fs.readFileSync('scene.js','utf8'),play=fs.readFileSync('play.js','utf8');
eval(src.slice(src.indexOf('function each'),src.indexOf('polygon([[-720'))+play.slice(play.indexOf('const spots='),play.indexOf('function toast'))+play.slice(play.indexOf('function fits'),play.indexOf('function approach'))+`
let hits=[],off=[],m=0;
for(let j=0;j<total;j+=.25){
let q=path.getPointAt(j/total),F=path.getPointAt(min(1,(j+2.2)/total));yaw=atan2(q.x-F.x,q.z-F.z);let d=roadDist(q.x,q.z);m=max(m,d);if(d>0)off.push([q.x,q.z].map(Math.round));if(!fits(q.x,q.z))hits.push([q.x,q.z].map(Math.round))}
console.log(total,hits.length,hits.slice(0,5),off.length,off.slice(0,5),m)
for(let [s,a,b,ang] of spots){yaw=ang;if(!fits(a,b)||roadDist(a,b)>0)console.log(s,fits(a,b),roadDist(a,b))}
`)

