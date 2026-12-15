const icons={walk:'M13 4a1.6 1.6 0 1 0 .01 0 M6 11l4-4 4 1 3 4h3 M13 8l-2 6 4 3 1 5 M11 14l-3 5-4 2',bike:'M9 16a3.5 3.5 0 1 0-7 0 3.5 3.5 0 1 0 7 0 M22 16a3.5 3.5 0 1 0-7 0 3.5 3.5 0 1 0 7 0 M5 16l5-7h5l-4 7H5 M18.5 16 14 5h-3 M4 8h5',car:'M3 17V12L6 5H18L21 12V17H3 M4 11h16M6 14h2m8 0h2M5 17v2M19 17v2',cam:'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 0-8 0 4 4 0 1 0 8 0',mute:'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5',vol:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',map:'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2z M9 3v15 M15 6v15',help:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0 M9 9a3 3 0 1 1 5 2l-2 2v1M12 17h.01',pin:'M12 22s8-8 8-13a8 8 0 1 0-16 0c0 5 8 13 8 13 M15 9a3 3 0 1 0-6 0 3 3 0 1 0 6 0',close:'M5 5l14 14M5 19 19 5',play:'M6 3v18l14-9z',pause:'M8 4v16M16 4v16',sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0 M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',moon:'M21 15A10 10 0 0 1 9 3a9 9 0 1 0 12 12Z'};
function icon(s){return '<svg viewBox="0 0 24 24"><path d="'+icons[s]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)));
const spots=[['Main gate',-128,-288,3.02],['North hostels',-88,-268,1.6],['Administration',-110,-191,-2.58],['Bansuri Guru Auditorium',7,-176,2.87],['Central Library',-137,-78,-2.74],['Basketball court',-92,4,-1.13],['E Block Lawn',36,49,1.57],['F Block & cafeteria',91,-16,2.77],['Hostel turn',69,56,-1.53],['Hostel avenue',87,120,pi],['Southern hostels',148,203,1.54],['West hostel road',-75,93,.36],['ITER College Road',-196,-304,-1.01],['East approach',189,-20,1.43]];
let x,z,yaw,mode=2,speed=0,steer=0,view=0,orbit=0,tilt=0,zoom=1,night=false,auto=false,distance=0,origin=6,look=0,drag=null,toastTimer,keys={},audio=null,unmuted=false,walking=0,accum=0;
const route=[[-128,-291],[-129,-276],[-130,-265],[-126,-252],[-120,-213],[-113,-197],[-101,-177],[-90,-160],[-80,-145],[-76,-133],[-77,-121],[-82,-111],[-87,-109],[-93,-111],[-97,-109],[-99,-106],[-112,-101],[-133,-94],[-141,-89],[-143,-78],[-138,-60],[-123,-27],[-111,1],[-107,10],[-94,6],[-74,-6],[-67,-7],[-62,-2],[-50,22],[-40,40],[-33,46],[-21,46],[-12,47],[4,56],[49,57],[77,56],[84,60],[86,78],[87,120],[89,163],[93,173],[124,174],[148,174],[153,179],[155,198],[160,218],[161,250],[156,259],[126,260],[101,250],[56,249],[40,257],[28,257],[22,251],[21,199],[20,152],[24,146],[40,145],[46,149],[48,169],[53,173],[82,174],[89,168],[87,116],[85,65],[82,57],[63,55],[66,44],[90,-11],[91,-21],[85,-34],[79,-38],[35,-49],[32,-53],[37,-81]];
const path=new T.CatmullRomCurve3(route.map(([x,z])=>new V(x,0,z)));path.arcLengthDivisions=1800;path.updateArcLengths();const total=path.getLength();
function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,2400)}
function jump(i){origin=i;[,x,z,yaw]=spots[i];speed=orbit=tilt=steer=0;zoom=1;setTour(false);panel();shadowRefresh=true}
function setTour(b){auto=b;$('guide').classList.toggle('on',b);$('guide').innerHTML=icon(b?'pause':'play')+(b?'Leave tour':'Guided tour');if(b){distance=0;view=0;zoom=1;orbit=tilt=0;speed=0;origin=0;toast('Main gate  ·  Steer to take over')} }
function change(i){let old=mode;mode=i;if(i&&!auto&&!fits(x,z)){mode=old;toast('Move into an open space to switch vehicles');return}view=0;tilt=orbit=steer=0;zoom=1;speed=clamp(speed,-4,i===0?4:18);bike.visible=i===1;car.visible=i===2;[...$('modes').children].forEach((b,j)=>b.classList.toggle('on',j===i));shadowRefresh=true}
function lighting(b){
 night=b;for(let mat of [enamel,windowMat,paintBike,silver])mat.envMapIntensity=b?.06:mat===windowMat?.88:.57;sky.material.map=b?textures.night:textures.day;sky.material.color.set(b?0x404e70:0xffffff);scene.fog.color.set(b?0x132139:0xd7e5ef);scene.fog.density=b?.005:.0038;
 sun.intensity=b?.29:2.15;sun.color.set(b?0xabc6ff:0xffedcf);hemi.intensity=b?.46:1.7;hemi.color.set(b?0x8dacff:0xe0eeff);hemi.groundColor.set(b?0x706681:0xf6dabf);
 glows.visible=pool.visible=b;
 for(let [m,d,n] of litWindows){m.map=b?n:d;m.emissiveIntensity=b?.42:0}
 $('time').innerHTML=icon(b?'moon':'sun')+'<span>'+(b?'Night':'Day')+'</span>';
 for(let l of localLights)l.intensity=b?34:0;
}
function cycle(){view=(view+1)%(mode===0?2:3);orbit=tilt=0;zoom=1;toast((mode===0?['Walking view','Aerial view']:['Chase camera','Driver view','Aerial view'])[view])}
function sound(){
 if(!audio){let a=new AudioContext,osc=a.createOscillator(),gain=a.createGain(),filter=a.createBiquadFilter();osc.type='sawtooth';filter.frequency.value=176;osc.connect(filter).connect(gain).connect(a.destination);gain.gain.value=0;osc.start();audio={a,osc,gain}}
 unmuted=!unmuted;audio.a.resume();$('sound').innerHTML=icon(unmuted?'vol':'mute')
}
function panel(k){$('overlay').hidden=!k;$('places').hidden=k!=='map';$('tipsBox').hidden=k!=='help';$('title').textContent=k==='map'?'Campus map':'Controls';keys={};if(k==='map')drawMap(true);if(k&&audio)audio.gain.gain.value=0}
for(let [i,s] of spots.entries()){let b=document.createElement('button');b.innerHTML='<b>'+String(i+1).padStart(2,'0')+'</b>'+s[0];b.onclick=()=>jump(i);$('list').append(b)}
$('plan').onclick=e=>{let r=e.target.getBoundingClientRect(),s=min(r.width/680,r.height/940),a=(e.clientX-r.left-r.width/2)/s/1.34,b=(e.clientY-r.top-r.height/2)/s/1.34-30;let i=nearest(a,b);if(hypot(a-spots[i][1],b-spots[i][2])<29)jump(i)};
function nearest(a,b){let best=Infinity,j=0;spots.forEach(([,X,Z],i)=>{let d=hypot(X-a,Z-b);if(d<best){best=d;j=i}});return j}
function drawMap(big){
 let c=$(big?'plan':'mini').getContext('2d'),s=big?1.34:1.5,w=c.canvas.width,h=c.canvas.height;c.setTransform(1,0,0,1,0,0);c.fillStyle='#1c2a2c';c.fillRect(0,0,w,h);c.translate(w/2,h/2);c.scale(s,s);c.translate(big?0:-x,big?30:-z);
 function line(p,col,wd=0){c.beginPath();for(let v of p)c.lineTo(...v);if(wd){c.lineWidth=wd;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}}
 line(geo.area,'#304940');line(geo.water,'#367696',5);for(let [p] of geo.city)line(p,'#354348');
 for(let [d,p] of geo.roads)line(p,d<4?'#647973':'#93a39e',d);
 for(let [,p] of geo.grounds)line(p,'#468564');
 for(let [,p,,k,holes] of geo.build){line(p,k===1?'#b97e5d':'#ced4ce');for(let hole of holes)line(hole,'#364841')}
 if(auto)line(route,'#ffb12b',3);
 if(big){c.font='bold 14px Segoe UI';c.textAlign='center';c.textBaseline='middle';spots.forEach(([,a,b],i)=>{c.beginPath();c.arc(a,b,13,0,2*pi);c.fillStyle='#ffbf43';c.fill();c.fillStyle='#10202a';c.fillText(i+1,a,b)})}
 c.save();c.translate(x,z);c.rotate(-yaw);let r=big?8:14;c.beginPath();c.moveTo(0,-r*1.45);c.lineTo(r,r);c.lineTo(0,.56*r);c.lineTo(-r,r);c.closePath();c.strokeStyle='#172429';c.lineWidth=5;c.stroke();c.fillStyle=big?'#49e4e9':'#ffbe37';c.fill();c.restore();
 c.resetTransform();c.fillStyle='#101c23';c.beginPath();c.arc(w/2,29,22,0,7);c.fill();c.fillStyle='#fff';c.font='bold 26px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('N',w/2,30)
}
let actions={'1':()=>change(0),'2':()=>change(1),'3':()=>change(2),c:cycle,n:()=>lighting(!night),r:()=>jump(origin),t:()=>setTour(!auto),m:()=>panel('map'),v:sound,h:()=>panel('help')};
for(let [id,k] of Object.entries({radar:'m',map:'m',help:'h',camera:'c',time:'n',guide:'t',sound:'v'}))$(id).onclick=actions[k];
$('close').onclick=()=>panel();$('overlay').onclick=e=>{if(e.target===$('overlay'))panel()};
[...$('modes').children].forEach((b,i)=>b.onclick=()=>change(i));
const norm=e=>({arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'}[e.key.toLowerCase()]||e.key.toLowerCase());
function input(k,b){keys[k]=b;if(auto&&b&&['w','s','a','d',' '].includes(k))setTour(false)}
onkeydown=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let k=norm(e);
 if(!$('overlay').hidden){if(['escape','h','m'].includes(k))panel();return}
 if(['w','s','a','d',' '].includes(k))e.preventDefault();if(!e.repeat&&Object.hasOwn(actions,k))actions[k]();input(k,true)};
onkeyup=e=>input(norm(e),false);onblur=()=>{keys={};drag=null;if(audio)audio.gain.gain.value=0};
for(let b of document.querySelectorAll('[data-key]')){
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);input(b.dataset.key,true)};
 b.onlostpointercapture=()=>input(b.dataset.key,false)}
let canvas=$('world');canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e};
canvas.onpointermove=e=>{if(!drag||drag.pointerId!==e.pointerId)return;let dx=(e.clientX-drag.clientX)*.005;if(!mode&&!auto)yaw-=dx;else orbit-=dx;tilt=clamp(tilt+(e.clientY-drag.clientY)*.004,-.75,.89);drag=e;look=1.4};
canvas.onlostpointercapture=()=>drag=null;canvas.onwheel=e=>zoom=clamp(zoom+e.deltaY*.001,.55,2.75);
let shadowRefresh=true,shadowX=0,shadowZ=0;
jump(6);change(2);lighting(false);
function fits(a,b){
 if(mode===0)return !blocked(a,b,.32);
 for(let j of [-1,0,1]){let d=j*(mode===2?1.28:.65);if(blocked(a+sin(yaw)*d,b+cos(yaw)*d,mode===2?.94:.4))return false}
 return true
}
function approach(v,t,d){return v<t?min(v+d,t):max(v-d,t)}
function update(dt){
 let dir=Number(!!keys.a)-Number(!!keys.d),throttle=Number(!!keys.w)-Number(!!keys.s);
 if(auto){
 let q=path.getPointAt(distance/total),F=path.getPointAt(min(1,(distance+2.2)/total)),G=path.getPointAt(min(1,(distance+10)/total)),u=F.clone().sub(q).normalize(),v=G.clone().sub(F).normalize();
 speed=approach(speed,(mode?10.5:4.9)*clamp(u.dot(v),.38,1),dt*6);
 distance=min(total,distance+speed*dt);x=q.x;z=q.z;yaw=atan2(-u.x,-u.z);steer=u.z*v.x-u.x*v.z;
 if(distance>=total){speed=0;setTour(false);toast('Tour complete  ·  F Block')}
 }else{
 steer=approach(steer,dir,dt*5);
 if(mode===0){speed=approach(speed,throttle*(keys.shift?6.5:3.15),dt*17);yaw+=steer*dt*2.03}
 else{
 let cap=mode===2?21:23;
 if(keys[' '])speed=approach(speed,0,dt*18);
 else if(throttle)speed=approach(speed,throttle>0?cap:-6,dt*(throttle*speed<0?12:mode===1?7.7:6.15));
 else speed=approach(speed,0,dt*(1.7+abs(speed)*.09));
 if(abs(speed)>5&&roadDist(x,z)>1.45)speed=approach(speed,0,dt*14);
 yaw+=steer*dt*clamp(speed*(mode===2?.231:.357),-1.7,1.84)
 }
 let X=x-sin(yaw)*speed*dt,Z=z-cos(yaw)*speed*dt;
 if(fits(X,Z)){x=X;z=Z}else if(abs(X-x)>.00002&&fits(X,z)){x=X;speed*=.91}else if(abs(Z-z)>.00002&&fits(x,Z)){z=Z;speed*=.91}else speed=0
 }
 if(!drag){look-=dt;if(look<0&&abs(speed)>.3)orbit*=Math.exp(-dt*3)}
 walking+=dt*abs(speed);
}
function render(dt){
 let run=abs(speed),a=yaw+orbit,air=view===(mode?2:1),first=!air&&(mode===0||view===1);
 if(mode){let obj=vehicles[mode];obj.position.set(x,.096,z);obj.rotation.order='YXZ';obj.rotation.set(0,yaw,mode===1?steer*min(.37,run*.032):0);
 obj.visible=!first;for(let w of wheelSets[mode])w.rotation.x-=dt*speed/.34}
 let dist=air?47*zoom:first?0:(mode===1?5.35:7.35)*zoom;
 if(!air&&!first){for(let j=.55;j<=dist;j+=.43)if(blocked(x+sin(a)*j,z+cos(a)*j,.26,false)){dist=max(.5,j-.42);break}}
 if(!air&&!first&&dist<(mode===2?3.2:1.9)){first=true;dist=0;vehicles[mode].visible=false}
 let high=air?66*zoom:first?(mode?1.41:1.71+.033*sin(walking*2.95)):1.16+dist*(.276+tilt*.34);
 cam.position.set(x+sin(a)*dist,high,z+cos(a)*dist);cam.rotation.order='YXZ';cam.rotation.set(air?-1.0:first?-.046-tilt:-.189-tilt*.38,a,0);
 cam.fov=air?55:first?72:60+run*.32;cam.updateProjectionMatrix();sky.position.copy(cam.position);
 if(shadowRefresh||hypot(shadowX-x,shadowZ-z)>10){
 shadowX=x;shadowZ=z;sun.position.set(x-73,115,z+59);sun.target.position.set(x,0,z);renderer.shadowMap.needsUpdate=true;shadowRefresh=false}
 headlight.intensity=night&&mode?295:0;headlight.position.set(x-2.32*sin(yaw),1,z-2.32*cos(yaw));headlight.target.position.set(x-12*sin(yaw),0,z-12*cos(yaw));
 if(night){let nearby=lamps.slice().sort((a,b)=>hypot(a[0]-x,a[1]-z)-hypot(b[0]-x,b[1]-z));localLights.forEach((l,i)=>{let [X,Z,u,v]=nearby[i];l.position.set(X+u*1.5,5.9,Z+v*1.5)})}
 renderer.render(scene,cam);
 if(audio){let {a,osc,gain}=audio;osc.frequency.setTargetAtTime((mode===1?52:31)+run*(mode===1?6:3.5),a.currentTime,.1);gain.gain.setTargetAtTime(unmuted&&mode&&document.hasFocus()?.037+run*.001:0,a.currentTime,.08)}
 accum+=dt;if(accum>.1){accum=0;drawMap(false);$('place').textContent=spots[nearest(x,z)][0];$('num').textContent=Math.round(run*3.6);$('gear').textContent=!mode?'W':speed<0?'R':speed>.1?'D':'P';$('progress').setAttribute('stroke-dasharray',(1+run*4.2)+' 100')}
}
let prev=0;function loop(t){let dt=clamp((t-prev)/1000,0,.09);prev=t;if($('overlay').hidden){for(let n=0;n<4;n++)update(dt/4);render(dt)}requestAnimationFrame(loop)}
Promise.all(loading).then(()=>{const reflect=paint(1024,512,c=>c.drawImage(textures.day.image,0,0,1024,512));reflect.mapping=T.EquirectangularReflectionMapping;for(let mat of [enamel,windowMat,paintBike,silver]){mat.envMap=reflect;mat.envMapIntensity=mat===windowMat?.88:.57}drawMap(false);render(0);$('wait').hidden=true;requestAnimationFrame(loop)}).catch(e=>{$('status').textContent='Could not start  ·  '+e});

