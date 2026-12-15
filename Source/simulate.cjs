const fs=require('fs'),T=require('./three.js'),V=T.Vector3,geo=require('./geo.json'),{sin,cos,atan2,hypot,abs,max,min}=Math,clamp=(x,a,b)=>max(a,min(b,x)),pi=Math.PI;
const get=name=>fs.readFileSync(name+'.js','utf8');
let s=get('scene'),a=get('campus'),p=get('play');
const between=(s,start,end)=>s.slice(s.indexOf(start),s.indexOf(end));
let material=()=>({}),lit=material,plain={},shadow={},grass={},road={},stone={},scene=new T.Scene();
function paint(w,h,draw){const empty=()=>{},ctx=new Proxy({},{get:(_,key)=>key.endsWith('Gradient')?()=>({addColorStop:empty}):empty});draw(ctx,w,h);return new T.Texture()}
function face(){}function finish(){}function polygon(){}function box(){}function ribbon(){}function pole(){}function patch(){}function sign(){}
eval(between(s,'let seed','const scene')+between(s,'function each','function box')+between(s,'function inside','polygon([[-720')+between(s,'const litWindows','function sign')+a+between(p,'const spots','function toast')+between(p,'function fits','function render')+`
function toast(){} function setTour(b){auto=b} 
let hit=[],off=0,failed=0;
for(let [s,a,b,ang] of spots){yaw=ang;if(!fits(a,b)){failed++;console.log('spawn conflict',s)}}
for(let j=0;j<total;j+=.25){let q=path.getPointAt(j/total),F=path.getPointAt(min(1,(j+2.2)/total));yaw=atan2(q.x-F.x,q.z-F.z);if(roadDist(q.x,q.z)>0)off++;if(!fits(q.x,q.z))hit.push([q.x,q.z].map(Math.round))}
console.log({distance:total,spawnIssues:failed,treesAndLamps:obstacles.length,hits:hit.length,off},hit.slice(0,10));
for(mode=0;mode<=2;mode++){
 auto=true;distance=0;speed=0;let t=0;while(auto&&t<50000){update(1/120);t++}
 console.log('Guided run',mode,Math.round(t/120),'s',x,z);
 [,x,z,yaw]=spots[6];keys.w=true;for(let i=0;i<240;i++)update(1/120);console.log('manual speed',speed,'position',x,z);keys={};speed=0
}
`);

