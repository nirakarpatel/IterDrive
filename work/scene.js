'use strict';
const $=id=>document.getElementById(id),T=THREE,V=T.Vector3,pi=Math.PI,{sin,cos,atan2,hypot,abs,max,min}=Math,clamp=(x,a,b)=>max(a,min(b,x));
let seed=157,rand=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(rand()*a.length)];
const scene=new T.Scene,cam=new T.PerspectiveCamera(64,1,.08,950),renderer=new T.WebGLRenderer({canvas:$('world'),antialias:true,powerPreference:'high-performance'});
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(min(devicePixelRatio,1.65,Math.sqrt(2800000/(innerWidth*innerHeight))));renderer.setSize(innerWidth,innerHeight,false)}
resize();onresize=resize;
scene.fog=new T.FogExp2(0xd7e5ef,.0038);
const sun=new T.DirectionalLight(0xffedcc,2.1),hemi=new T.HemisphereLight(0xe2f2ff,0xffe6cc,1.55);
scene.add(sun,sun.target,hemi);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-70,right:70,top:70,bottom:-70,near:1,far:300});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00018;sun.shadow.normalBias=.043;
const textures={},loader=new T.TextureLoader,loading=[];
function tex(t){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;t.colorSpace=T.SRGBColorSpace;return t}
for(const k in assets)loading.push(new Promise((ok,bad)=>{textures[k]=tex(loader.load(assets[k],ok,undefined,bad))}));
function paint(w,h,fn){let c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return tex(new T.CanvasTexture(c))}
const sky=new T.Mesh(new T.SphereGeometry(770,60,32),new T.MeshBasicMaterial({map:textures.day,side:T.BackSide,fog:false,depthWrite:false}));sky.scale.x=-1;sky.rotation.y=1.2;sky.renderOrder=-2;scene.add(sky);
const lit=(map,opt={})=>new T.MeshLambertMaterial({map,side:T.DoubleSide,vertexColors:true,...opt}),plain=lit(null),road=lit(textures.road),grass=lit(textures.grass),stone=lit(textures.walk);
const batches=new Map,colors=new Map;
function color(n){if(!colors.has(n))colors.set(n,new T.Color(n));return colors.get(n)}
function batch(mat,x,z){
 let key=mat.id+':'+(mat===plain||mat.chunk?Math.floor(x/120)+':'+Math.floor(z/120):'all');
 if(!batches.has(key))batches.set(key,{m:mat,p:[],uv:[],c:[],idx:[]});return batches.get(key)
}
function face(mat,pts,u=1,v=1,tint=0xffffff,uv=null,ix=null){
 let b=batch(mat,pts[0][0],pts[0][2]),c=color(tint),o=b.p.length/3;
 for(let p of pts){b.p.push(...p);b.c.push(c.r,c.g,c.b)}
 if(uv)for(let a of uv)b.uv.push(...a);else b.uv.push(0,0,u,0,u,v,0,v);
 for(let i of ix||[0,1,2,0,2,3])b.idx.push(o+i)
}
function finish(){
 for(let {m,p,uv,c,idx} of batches.values()){
 let g=new T.BufferGeometry;
 for(let [name,arr,n] of [['position',p,3],['uv',uv,2],['color',c,3]])g.setAttribute(name,new T.Float32BufferAttribute(arr,n));
 g.setIndex(idx);g.computeVertexNormals();let mesh=new T.Mesh(g,m);
 mesh.receiveShadow=!m.isMeshBasicMaterial;mesh.castShadow=m!==grass&&m!==road&&m!==stone&&!m.isMeshBasicMaterial;mesh.frustumCulled=true;scene.add(mesh)
 }batches.clear()
}
function polygon(p,y,mat,tint,s=5,holes=[]){
 let rings=[p,...holes].map(r=>r.map(([x,z])=>new T.Vector2(x,z))),ix=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1)).flat(),pts=rings.flat();
 face(mat,pts.map(a=>[a.x,y,a.y]),1,1,tint,pts.map(a=>[a.x/s,a.y/s]),ix)
}
function each(p,fn,loop=true){for(let i=0;i<p.length-(loop?0:1);i++){
 let [x,z]=p[i],[X,Z]=p[(i+1)%p.length],l=hypot(X-x,Z-z);if(l>.01)fn(x,z,X,Z,l,(X-x)/l,(Z-z)/l,i)
}}
function box(x,y,z,w,h,d,col,a=0,mat=plain){
 let cs=cos(a),sn=sin(a),pt=(u,v,r)=>[x+u*cs-r*sn,y+v,z+u*sn+r*cs];
 w/=2;d/=2;h/=2;
 let P=[pt(-w,-h,-d),pt(w,-h,-d),pt(w,-h,d),pt(-w,-h,d)],Q=P.map(([x,y,z])=>[x,y+2*h,z]);
 for(let i=0;i<4;i++){let j=(i+1)%4;face(mat,[P[i],P[j],Q[j],Q[i]],1,1,col)}
 face(mat,Q,1,1,col);if(y>h+.2)face(mat,P,1,1,col)
}
function ribbon(x,z,X,Z,w,y,col,mat=plain){let l=hypot(X-x,Z-z),a=w*(Z-z)/(2*l),b=w*(x-X)/(2*l);
 face(mat,[[x+a,y,z+b],[X+a,y,Z+b],[X-a,y,Z-b],[x-a,y,z-b]],1,1,col)}
function pole(a,b,r,R,c,N=7){
 let A=new V(...a),B=new V(...b),dir=B.clone().sub(A).normalize(),u=dir.clone().cross(abs(dir.y)>.95?new V(0,0,1):new V(0,1,0)).normalize(),v=dir.clone().cross(u);
 function pt(P,r,i){return P.clone().addScaledVector(u,r*cos(i*2*pi/N)).addScaledVector(v,r*sin(i*2*pi/N)).toArray()}
 for(let i=0;i<N;i++)face(plain,[pt(A,r,i),pt(A,r,i+1),pt(B,R,i+1),pt(B,R,i)],1,1,c)
}
function inside(x,z,p){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){let [a,b]=p[i],[c,d]=p[j];if((b>z)!=(d>z)&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit}return hit}
const segments=[],solids=[],obstacles=[];
function addSolid(p){let xs=p.map(a=>a[0]),zs=p.map(a=>a[1]);solids.push({p,x:min(...xs),X:max(...xs),z:min(...zs),Z:max(...zs)})}
for(let [,p] of geo.build)addSolid(p);for(let [p] of geo.city)addSolid(p);
function dseg(x,z,a,b,c,d){let dx=c-a,dz=d-b,t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz),0,1);return hypot(x-a-dx*t,z-b-dz*t)}
function blocked(x,z,r=1,objects=true){
 if(abs(x)>393||z< -432||z>395)return true;
 for(let b of solids)if(x>=b.x-r&&x<=b.X+r&&z>=b.z-r&&z<=b.Z+r){
 if(inside(x,z,b.p))return true;
 for(let i=0,j=b.p.length-1;i<b.p.length;j=i++)if(dseg(x,z,...b.p[i],...b.p[j])<r)return true}
 if(objects)for(let [a,b,s] of obstacles)if(abs(a-x)<s+r&&hypot(a-x,b-z)<s+r)return true;
 return false
}
for(let [w,p] of geo.roads)each(p,(x,z,X,Z)=>segments.push([x,z,X,Z,w/2]),false);
function roadDist(x,z){let d=100;for(let [a,b,c,e,r] of segments)if(x>min(a,c)-25&&x<max(a,c)+25&&z>min(b,e)-25&&z<max(b,e)+25)d=min(d,dseg(x,z,a,b,c,e)-r);return d}
polygon([[-720,-720],[720,-720],[720,720],[-720,720]],0,grass,0x91cb6a,6);
for(let [p,...h] of geo.side)polygon(p,.045,stone,0xffeede,4,h);
for(let [p,...h] of geo.tarmac)polygon(p,.068,road,0xd2d6e0,6,h);
for(let [p,...holes] of geo.white)for(let ring of [p,...holes])each(ring,(x,z,X,Z)=>ribbon(x,z,X,Z,.095,.081,0xf9efdc));
for(let [w,p] of geo.roads)if(w>=7)each(p,(x,z,X,Z,l,u,v)=>{
 if(l>19&&roadDist(x+u*l/2,z+v*l/2)<-3)for(let i=3;i<l-3;i+=6)ribbon(x+i*u,z+i*v,x+(i+2.4)*u,z+(i+2.4)*v,.105,.089,0xfff4d2)
},false);
each(geo.water,(x,z,X,Z)=>ribbon(x,z,X,Z,5,.025,0x477e85),false);
for(let [name,p] of geo.grounds){
 if(name.includes('Lawn')){polygon(p,.032,grass,0x91ee63,5);continue}
 polygon(p,.04,plain,name==='Futsal'?0x428766:0xb7674b);each(p,(x,z,X,Z)=>ribbon(x,z,X,Z,.15,.056,0xffffff));
 let [x,z]=p[0],[X,Z]=p[2],cx=(x+X)/2,cz=(z+Z)/2;
 for(let i=0;i<32;i++)ribbon(cx+3*cos(i*pi/16),cz+3*sin(i*pi/16),cx+3*cos((i+1)*pi/16),cz+3*sin((i+1)*pi/16),.15,.055,0xffffff)
}
const litWindows=[],nightItems=[],signs=new Map;
function facade(style,night){
 let dorm=style===1,glass=style===5;
 return paint(1024,512,(c,w,h)=>{
 const rect=(x,y,a,b,col)=>{c.fillStyle=col;c.fillRect(x,y,a,b)};
 for(let j=0;j<2;j++)for(let i=0;i<4;i++){c.save();c.translate(i*256,j*256);
 rect(0,0,256,256,['#eee6d4','#ede3d5','#f6f5ef','#f9f6ea','#eadfbe','#214859','#dcd8cf'][style]);
 if(style===3)rect(12,161,232,85,'#b95153');
 if(dorm){rect(7,8,242,233,'#ae9380');rect(14,18,228,207,'#c7b5a2');rect(140,47,74,179,'#584a40')}
 let groups=glass?1:style===2?3:dorm?1:2;
 for(let k=0;k<groups;k++){
 let x=glass?0:dorm?26:26+k*206/groups,y=glass?0:style===2?63:38,a=glass?256:dorm?95:206/groups-12,b=glass?256:style===2?114:130;
 rect(x-4,y-4,a+8,b+10,'#faf7ea');rect(x-3,y-3,a+6,b+6,'#353c42');
 let g=c.createLinearGradient(0,y,0,y+b),on=night&&rand()<.57;
 g.addColorStop(0,on?'#f9d394':night?'#152335':glass?'#44859e':'#567481');g.addColorStop(1,on?'#efad65':night?'#0d1722':glass?'#154760':'#233745');
 rect(x,y,a,b,g);rect(x,y,a,12,'#0003');
 if(!glass&&rand()<.55)rect(x+3,y,a*.31,b,'#dcd4c569');
 for(let n=1;n<(glass?4:2);n++)rect(x+n*a/(glass?4:2),y,glass?3:4,b,glass?'#1d333c':'#cecbc1');
 rect(x,y+b*.31,a,3,glass?'#152e42':'#afbbbd');
 if(!glass){rect(x-6,y+b+4,a+12,7,'#908e82');rect(x-5,y+b+2,a+12,4,'#fffbed')}
 }
 if(dorm){for(let k=0;k<13;k++)rect(10+k*19,159,3,65,'#3c3936');rect(4,156,248,6,'#302f30');rect(7,217,242,34,'#c2795a');rect(10,219,236,5,'#efe0ce')}
 if(!glass&&!dorm&&rand()<.24){rect(166,182,61,38,'#9c9e99');rect(167,182,58,34,'#f4f4ed');c.fillStyle='#8c8d8a';c.beginPath();c.arc(187,199,13,0,7);c.fill();for(let l=0;l<5;l++)rect(205,190+4*l,14,2,'#a5a6a4')}
 let shade=c.createLinearGradient(0,0,0,58);shade.addColorStop(0,'#23190c55');shade.addColorStop(1,'#33261600');rect(0,0,256,58,shade);
 rect(0,251,256,5,glass?'#15303c':'#a2998d');c.restore()
 }
 })
}
const facades=Array.from({length:7},(_,i)=>{let d=facade(i,false),n=facade(i,true),m=lit(d,{emissiveMap:n,emissive:0xffffff,emissiveIntensity:0});litWindows.push([m,d,n]);return m});
function sign(label,x,y,z,width,height,a,bg='#153d58',fg='#fff9e8'){
 let key=[label,bg,fg].join('/');
 if(!signs.has(key)){let t=paint(1024,160,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle='#f4b146';c.fillRect(0,h-9,w,9);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.font='bold 92px Arial';c.fillText(label,512,80,947)});
 signs.set(key,new T.MeshBasicMaterial({map:t,side:T.DoubleSide}))}
 let u=cos(a)*width/2,v=sin(a)*width/2;
 face(signs.get(key),[[x-u,y,z-v],[x+u,y,z+v],[x+u,y+height,z+v],[x-u,y+height,z-v]])
}

