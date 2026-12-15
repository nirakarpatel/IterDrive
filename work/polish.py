def update(path,edits):
 s=open(path,encoding='utf8').read()
 for a,b in edits:
  assert a in s,a
  s=s.replace(a,b)
 open(path,'w',encoding='utf8').write(s)
update('campus.js',[
("function stem(x,y,l,a,n)","c.translate(256,438);c.scale(.74,.83);c.translate(-256,-454);function stem(x,y,l,a,n)"),
("Y=y-l*cos(a);","Y=y-l*cos(a);X=clamp(X,-35,550);Y=clamp(Y,8,440-Math.abs(X-256)*.33);"),
("i*.49,4","i*.42,4"),
("h*(.45+rand()*.2)","h*(.51+rand()*.17)"),
("h*.19","h*.215"),("h*1.16","h*1.24"),
("0x444852,12);break","0x444852,12);polygon(Array.from({length:12},(_,i)=>[X+cos(i*pi/6),Z+sin(i*pi/6)]),H+4.407,plain,0x484a50);break"),
("if(city)return;","if(city)return;"),
("0xffb054","0xffc077"),
("finish();","")])
update('play.js',[
("[-82,-111],[-91,-106],[-112,-101]","[-82,-111],[-87,-109],[-93,-111],[-97,-109],[-99,-106],[-112,-101]"),
("4.7:6.35","5.35:7.35"),
("1.25+dist*(.31+tilt*.48)","1.16+dist*(.276+tilt*.48)"),
("-.16-tilt*.38","-.189-tilt*.38"),
("first?72:61","first?72:60"),
("orbit-=dx;tilt","orbit-=dx;tilt"),
("if(fits(X,Z))","if(fits(X,Z))"),
("function jump(i){","function jump(i){"),
("if(audio){let {a,osc,gain}","if(audio){let {a,osc,gain}"),
("Promise.all(loading).then(()=>{drawMap","Promise.all(loading).then(()=>{const reflect=paint(1024,512,c=>c.drawImage(textures.day.image,0,0,1024,512));reflect.mapping=T.EquirectangularReflectionMapping;for(let mat of [enamel,windowMat,paintBike,silver]){mat.envMap=reflect;mat.envMapIntensity=mat===windowMat?.88:.57}drawMap"),
("night=b;sky","night=b;for(let mat of [enamel,windowMat,paintBike,silver])mat.envMapIntensity=b?.06:mat===windowMat?.88:.57;sky"),
("let X=x-sin(yaw)","let X=x-sin(yaw)"),
("else if(fits(X,z))","else if(abs(X-x)>.00002&&fits(X,z))"),("else if(fits(x,Z))","else if(abs(Z-z)>.00002&&fits(x,Z))")])
update('vehicle.js',[("o.castShadow=true","o.castShadow=false"),("size*1.66,size*3.3","size*1.87,size*3.7"),("under.rotation.x","under.material=shadow.clone();under.material.opacity=.87;under.rotation.x")])
update('build.cjs',[("day:'qwantani_afternoon_puresky'","day:'kloofendal_48d_partly_cloudy_puresky'")])

