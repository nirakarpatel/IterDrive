function building(name,p,lv,k,holes=[],est=0){
 const city=k===6,dorm=k===1,H=city?lv*3.25:lv*(dorm?3.35:3.9)+.58,off=dorm?0xe5c9af:0xf5f1e8,tint=city?pick([0xfff4ee,0xf2eee7,0xe6b88d,0xd4ded6,0xe7c1b3,0xdad1ba]):0xffffff;
 polygon(p,H,plain,city?0x918e89:0xc3bcac,4,holes);
 let best=0,index=0;each(p,(x,z,X,Z,l,u,v,i)=>{let score=l*(roadDist((x+X)/2,(z+Z)/2)<14?2:1);if(best<score){best=score;index=i}});
 for(let ring of [p,...holes])each(ring,(x,z,X,Z,l,u,v,i)=>{
 let a=atan2(v,u),cx=(x+X)/2,cz=(z+Z)/2,sg=inside(cx-v*.12,cz+u*.12,p)?-1:1,nx=-v*sg,nz=u*sg,front=i===index&&ring===p;
 function detail(d,y,w,h,th,c,ofs=0){box(cx+nx*d+u*ofs,y,cz+nz*d+v*ofs,w,h,th,c,a)}
 const bays=max(1,Math.round(l/(dorm?3.9:4.2)));
 face(l<2.8?plain:facades[k],[[x,0,z],[X,0,Z],[X,H,Z],[x,H,z]],bays/4,lv/2,l<2.8?off:tint);
 if(city)return;
 detail(.02,H+.32,l+.14,.72,.27,off);detail(.06,H+.72,l+.26,.11,.42,0xaaa79f);detail(0,.32,l,.61,.36,0x888782);
 if(l<4)return;
 for(let j=1;j<=lv;j++)detail(.09,j*H/lv,l+.25,.19,dorm?.77:.54,off);
 let step=dorm?2:3;
 for(let j=0;j<=bays;j+=step)detail(.15,H/2,.38,H+.62,.5,off,-l/2+j*l/bays);
 if((k===2||k===4||k===3)&&l>14&&ring===p){
 let w=min(8,l*.26),d=.46;
 face(facades[5],[[-1,0],[1,0],[1,H+.9],[-1,H+.9]].map(([s,y])=>[cx+nx*d+u*s*w/2,y,cz+nz*d+v*s*w/2]),1,lv/2);
 for(let s of [-1,1])detail(.39,H/2+.6,.68,H+1.6,1,off,s*w/2);
 detail(.4,H+1.25,w+1.2,.75,1.1,off)
 }
 if((front||(!dorm&&l>25))&&l>6){
 let w=min(l-.6,name.length*.43+1.4,11);
 detail(.64,2.02,min(w,6),4,.33,0x294354);
 for(let j=-1;j<=1;j++)detail(.86,1.85,.09,3.7,.08,0xe1e3da,j*1.2);
 detail(1.25,3.93,w+.25,.29,2.7,off);
 for(let s of [-1,1])detail(2.1,1.94,.31,3.9,.38,0xcac8c1,s*(w/2-.4));
 sign(name.toUpperCase(),cx+nx*2.63,3.86,cz+nz*2.63,w,1.04,a+(sg<0?pi:0),dorm?'#713a2a':'#103954');
 }
 });
 if(!city){let [x,z]=p[0];for(let a=0;a<18;a++){let b=pick(p),d=pick(p),X=(b[0]+d[0]+x)/3,Z=(b[1]+d[1]+z)/3;
 if(inside(X,Z,p)&&!holes.some(h=>inside(X,Z,h))){box(X,H+1.25,Z,5,2.5,4,off);box(X,H+2.6,Z,5.5,.25,4.5,0xa6a297);pole([X,H+2.6,Z],[X,H+4.4,Z],1,1,0x444852,12);polygon(Array.from({length:12},(_,i)=>[X+cos(i*pi/6),Z+sin(i*pi/6)]),H+4.407,plain,0x484a50);break}}}
}
for(let a of geo.build)building(...a);for(let [p,l] of geo.city)building('',p,l,6);
for(let s of [-1,1]){box(-129+s*6.5,3,-275,1.8,6,3,0xf5e6cd);box(-129+s*6.5,3,-276.58,1.05,6,.18,0x963d35);box(-129+s*10,1.4,-275,6,2.8,.7,0xe6cfac)}
box(-129,6.4,-275,16,1.45,2.1,0xefe8d8);sign('I T E R    •    S O A',-129,5.73,-276.1,14,1.35,pi);sign('I T E R    •    S O A',-129,5.73,-273.9,14,1.35,0);
for(let [x,z,a,text] of [[-38,31,-1,'E BLOCK LAWN'],[77,49,-.38,'HOSTELS  →'],[97,164,1.55,'SOUTH HOSTELS'],[-103,-113,.25,'CENTRAL LIBRARY'],[93,-10,1.8,'F BLOCK']]){
 box(x,1,z,4.4,2,.25,0x313639,a);for(let s of [-1,1])sign(text,x-s*sin(a)*.14,.79,z+s*cos(a)*.14,4.3,1.14,a+(s<0?pi:0))
}
function treeMap(variant){return paint(512,512,(c)=>{
 c.translate(256,438);c.scale(.74,.83);c.translate(-256,-454);function stem(x,y,l,a,n){let X=x+l*sin(a),Y=y-l*cos(a);X=clamp(X,-35,550);Y=clamp(Y,8,440-Math.abs(X-256)*.33);
 c.strokeStyle=n>2?'#514437':'#394124';c.lineWidth=n*n*.48+.5;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
 if(n>0){for(let i=-1;i<=1;i++)stem(X,Y,l*(.59+rand()*.18),a+i*.67+(rand()-.5)*.5,n-1)}
 if(n<=1){
 let b=rand(),flower=variant===2&&rand()<.22;
 for(let j=0;j<105;j++){
 let r=rand()**.56*25,t=rand()*6.28,q=clamp(.19+b*.31+(256-Y)/600-r*sin(t)*.012+rand()*.25,.08,.97);
 c.fillStyle=flower?'hsl('+Math.floor(5+rand()*23)+',86%,'+(31+q*33)+'%)':'hsl('+(variant===1?93:82)+','+(30+q*32)+'%,'+(11+q*32)+'%)';c.beginPath();c.ellipse(X+cos(t)*r,Y+sin(t)*r,1+rand()*4,1+rand()*2,rand()*pi,0,7);c.fill()
 }}
 }
 for(let i=-2;i<=2;i++)stem(256,454,100+rand()*21,i*.42,4);
 })}
const treemats=[0,1,2].map(i=>{let m=lit(treeMap(i),{alphaTest:.41});m.chunk=true;return m});
const soft=paint(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.45,'#ffffff88');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,128,128)});
let shadow=new T.MeshBasicMaterial({map:soft,transparent:true,opacity:.45,depthWrite:false,side:T.DoubleSide,color:0x12170f});
function patch(x,z,y,w,d,mat){face(mat,[[x-w,y,z-d],[x+w,y,z-d],[x+w,y,z+d],[x-w,y,z+d]])}
function tree(x,z,h,kind=0){
 if(blocked(x,z,1.4)||roadDist(x,z)<.8)return;
 obstacles.push([x,z,.23]);let r=rand()*6.28;
 if(kind===3){
 pole([x,0,z],[x,h,z],.2,.125,0x907050);
 for(let j=0;j<13;j++){let a=r+j*2.4,u=cos(a),v=sin(a),l=h*(.28+.14*rand()),dy=rand()*2-.9,col=pick([0x487334,0x719238,0x649032,0x8ba743]);
 function pt(t,s){let w=.43*sin(pi*t)**.62*s;return [x+u*l*t-v*w,h+dy*t+sin(pi*t)*1.03-abs(w)*.8,z+v*l*t+u*w]}
 for(let k=0;k<6;k++)for(let s of [-1,1])face(plain,[pt(k/6,0),pt((k+1)/6,0),pt((k+1)/6,s),pt(k/6,s)],1,1,col)
 }
 }else{
 let w=h*(.51+rand()*.17);
 pole([x,0,z],[x,h*.54,z],h*.027,.095,0x67523e,6);
 for(let j=0;j<3;j++){let a=r+j*pi/3,u=cos(a)*w,v=sin(a)*w;face(treemats[kind],[[x-u,h*.215,z-v],[x+u,h*.215,z+v],[x+u,h*1.24,z+v],[x-u,h*1.24,z-v]],1,1,0xffffff)}
 }
 patch(x,z,.098,h*.45,h*.45,shadow)
}
for(let i=0;i<11;i++)tree(-47+i*10,1+i*3.2,7+rand()*2,3);
for(let [x,z] of [[-91,32],[-85,45],[-98,-12],[-58,24],[-22,26],[8,34],[51,36],[72,55],[76,81],[101,66],[-66,6],[-51,-12],[-25,10],[47,58]])tree(x,z,10,2);
let lamps=[],lampMat=new T.MeshBasicMaterial({color:0xfff5db,side:T.DoubleSide});
function lamp(x,z,u,v){
 if(blocked(x,z,.45)||roadDist(x,z)<.48||lamps.some(p=>hypot(p[0]-x,p[1]-z)<19))return;
 pole([x,0,z],[x,6.2,z],.115,.055,0x394551);
 pole([x,5.9,z],[x+u*1.4,6.5,z+v*1.4],.06,.052,0x444853,5);
 box(x+u*1.4,6.5,z+v*1.4,.88,.15,.32,0x222f3a,atan2(v,u));
 box(x+u*1.4,6.409,z+v*1.4,.78,.06,.28,0xffffff,atan2(v,u),lampMat);
 lamps.push([x,z,u,v]);obstacles.push([x,z,.12])
}
for(let [a,b,c,d,r] of segments){
 let l=hypot(c-a,d-b),u=(c-a)/l,v=(d-b)/l;
 if(r<3||abs(a)>200||abs(b)>370)continue;
 for(let j=5;j<l;j+=23){let s=rand()<.5?-1:1;
 lamp(a+u*j-v*(r+1)*s,b+v*j+u*(r+1)*s,v*s,-u*s)}
 for(let j=6;j<l;j+=10)for(let s of [-1,1])if(rand()<.64)tree(a+u*j-v*(r+2.55)*s,b+v*j+u*(r+2.55)*s,6+rand()*5,pick([0,1,1,2,3,3]))
}
for(let j=0;j<1240;j++){let x=rand()*760-380,z=rand()*820-425;
 if(!geo.grounds.some(g=>inside(x,z,g[1]))&&roadDist(x,z)>2.5)tree(x,z,6+rand()*10,pick([0,0,1,1,2]))}
const pool=new T.MeshBasicMaterial({map:soft,side:T.DoubleSide,color:0xffc077,transparent:true,opacity:.38,blending:T.AdditiveBlending,depthWrite:false});
for(let [x,z,u,v] of lamps)patch(x+u*3,z+v*3,.12,7.5,7.5,pool);
const flareMat=new T.SpriteMaterial({map:soft,color:0xffc36b,blending:T.AdditiveBlending,transparent:true,depthWrite:false}),glows=new T.Group;scene.add(glows);
for(let [x,z,u,v] of lamps){let g=new T.Sprite(flareMat);g.scale.set(2,2,1);g.position.set(x+u*1.4,6.37,z+v*1.4);glows.add(g)}



// Roadside details
for(let [p,...holes] of geo.tarmac)for(let ring of [p,...holes])each(ring,(x,z,X,Z,l,u,v)=>{
 if(x< -162||x>165||z< -325||z>260||l<2.5)return;
 let n=Math.ceil(l/1.65),a=atan2(v,u);for(let j=0;j<n;j++){
 let cx=x+u*l*(j+.5)/n,cz=z+v*l*(j+.5)/n;
 if(roadDist(cx-v*.55,cz+u*.55)<0&&roadDist(cx+v*.55,cz-u*.55)<0)continue;
 box(cx,.1,cz,l/n,.14,.16,j%2?0x344350:0xdad9cb,a)
 }
});
for(let [x,z,a] of [[-130,-254,1.4],[-87,-148,1.04],[-131,-45,1.15],[-51,20,1.1],[3,52,.12],[86,81,1.55],[89,145,1.55],[105,174,0],[156,215,1.56],[81,10,-1.14]]){
 for(let j=-3;j<=3;j++)box(x-j*.9*sin(a),.091,z+j*.9*cos(a),2.36,.008,.46,0xe3e3d6,a)
}
function bench(x,z,a){
 for(let j=0;j<4;j++)box(x-.14*(j-1.5)*sin(a),.49,z+.14*(j-1.5)*cos(a),2.1,.09,.105,0xac6031,a);
 for(let j=0;j<3;j++)box(x-.29*sin(a),.72+j*.15,z+.29*cos(a),2.1,.126,.08,0xa46437,a);
 for(let s of [-1,1]){let X=x+s*.8*cos(a),Z=z+s*.8*sin(a);
 box(X,.26,Z,.12,.5,.48,0x35393d,a);box(X-.3*sin(a),.78,Z+.3*cos(a),.08,.62,.08,0x35393d,a)}
 patch(x,z,.062,1.5,1,shadow)
}
for(let j=0;j<4;j++){bench(-23+j*9,16+j*3,.36);bench(12+j*10,39,0)}
function parked(x,z,a,col){
 let u=cos(a),v=sin(a),pos=(t,y,d=0)=>[x+u*t-v*d,y,z+v*t+u*d],c=0x19232d;
 for(let s of [-1,1]){
 let X=x+s*u*.56,Z=z+s*v*.56;
 for(let j=0;j<10;j++){let t=j*pi/5,b=t+pi/5;
 pole(pos(.56*s+.258*cos(t),.35+.258*sin(t)),pos(.56*s+.258*cos(b),.35+.258*sin(b)),.06,.06,0x171b1e,5);
 if(j%2===0)pole(pos(.56*s,.35),pos(.56*s+.24*cos(t),.35+.24*sin(t)),.019,.019,0x9eabb2,4)}
 pole(pos(.56*s,.35),pos(.31*s,.74),.044,.036,0x757b7c,5)
 }
 box(...pos(-.21,.73),.86,.285,.375,col,a);box(...pos(-.16,.896),.76,.111,.35,c,a);
 box(...pos(.04,.45),.51,.29,.31,c,a);
 pole(pos(.56,.35),pos(.375,1.08),.066,.056,c);box(...pos(.38,1.09),.09,.06,.687,c,a);
 box(...pos(.41,.99),.22,.19,.28,col,a);box(...pos(.53,1),.047,.15,.22,0xffefd7,a);
 box(...pos(-.65,.77),.08,.069,.25,0xbd2516,a);patch(x,z,.097,1.27,1.23,shadow)
}
for(let [X,Z,dx,dz,a,n] of [[11,42,1.52,0,1.23,8],[41,42,1.55,0,1.36,7],[-98,-158,-.82,-1.44,-.26,6],[94,116,.04,1.57,3.35,11],[-27,117,1.55,-.07,4.4,12],[51,-39,1.6,.4,1.3,9]]){
 for(let j=0;j<n;j++){let x=X+dx*j,z=Z+dz*j;if(!blocked(x,z,.8)&&roadDist(x,z)>1.1)parked(x,z,a+rand()*.25,pick([0x333437,0x194774,0xcc4125,0xffeeda]))}
}
for(let [x,z,a,len] of [[-31,32,.08,11],[8,41,-.02,36],[36,19,.42,19],[-46,6,1.06,17],[94,105,1.55,44],[-77,43,1.08,31]]){
 for(let d=0;d<len;d+=1.1){
 let X=x+d*cos(a),Z=z+d*sin(a);if(roadDist(X,Z)<1.4||blocked(X,Z,.62))continue;
 box(X,.21,Z,1.11,.43,.85,0xb7a384,a);
 box(X,.62,Z,1.11,.46+rand()*.2,.88,pick([0x42631e,0x577f20,0x506e2a]),a);
 for(let j=0;j<5;j++)box(X+rand()-.5,.9+rand()*.09,Z+rand()*.74-.37,.123,.098,.123,pick([0xff8664,0xffbf29,0xf14539,0xd6446a]),a)
 }}
// Basketball hoops
for(let [x,z,s] of [[-92,19,1],[-65,6,-1]]){
 pole([x,0,z],[x,3.8,z],.11,.11,0x39434a);box(x,3.54,z,.12,1.18,1.96,0xe6e7df,-.49);
 for(let j=0;j<12;j++){let a=j*pi/6,b=a+pi/6;ribbon(x+s*.52+.27*cos(a),z-s*.26+.27*sin(a),x+s*.52+.27*cos(b),z-s*.26+.27*sin(b),.05,3.08,0xe45e2e)}
}
finish();
