const car=new T.Group,bike=new T.Group,vehicles=[null,bike,car],wheelSets=[[],[],[]];
scene.add(car,bike);
let parent=car;
function material(col,metal=.12,rough=.42){return new T.MeshStandardMaterial({color:col,roughness:rough,metalness:metal,side:T.DoubleSide})}
let enamel=material(0xe9eef1,.27,.22),paintBike=material(0xe04819,.28),black=material(0x151a22),rubber=material(0x111317,0,.92),silver=material(0xbcc5ca,.55),windowMat=material(0x182833,.43,.14),denim=material(0x273e58),coat=material(0x202733);
const red=new T.MeshBasicMaterial({color:0xff1e16}),beam=new T.MeshBasicMaterial({color:0xfff9de}),led=new T.MeshBasicMaterial({color:0xffb656});
function model(g,m,x=0,y=0,z=0,root=parent){let o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=false;o.receiveShadow=true;root.add(o);return o}
function part(x,y,z,w,h,d,m){return model(new T.BoxGeometry(w,h,d),m,x,y,z)}
function oval(x,y,z,w,h,d,m){let q=model(new T.SphereGeometry(1,24,16),m,x,y,z);q.scale.set(w,h,d);return q}
function rod(a,b,r,m,R=r){let A=new V(...a),B=new V(...b),D=B.clone().sub(A),p=A.lerp(B,.5),o=model(new T.CylinderGeometry(R,r,D.length(),12),m,...p.toArray());o.quaternion.setFromUnitVectors(new V(0,1,0),D.normalize());return o}
function wheel(x,y,z,r,w,id){
 let group=new T.Group;parent.add(group);group.position.set(x,y,z);wheelSets[id].push(group);
 function cyl(R,W,M){let o=model(new T.CylinderGeometry(R,R,W,36),M,0,0,0,group);o.rotation.z=pi/2}
 cyl(r,w*.82,rubber);cyl(r*.93,w,rubber);cyl(r*.71,w+.007,silver);cyl(r*.65,w+.014,black);cyl(r*.19,w+.04,silver);
 for(let i=0;i<8;i++){let a=i*pi/4,o=model(new T.BoxGeometry(w+.02,.032,r*.58),silver,0,-r*.36*sin(a),r*.36*cos(a),group);o.rotation.x=a}
}
function body(rows,mat){
 let p=[],ix=[];
 for(let [z,w,b,t,top] of rows){let h=t-b;
 for(let [x,y] of [[-w*.86,b],[-w,b+h*.29],[-w,b+h*.69],[-top,t-.036],[-top*.72,t],[top*.72,t],[top,t-.036],[w,b+h*.69],[w,b+h*.29],[w*.86,b]])p.push(x,y,z)}
 for(let j=0;j<rows.length-1;j++)for(let k=0;k<10;k++){let a=j*10+k,b=j*10+(k+1)%10;ix.push(a,a+10,b,b,a+10,b+10)}
 for(let k=1;k<9;k++){let j=(rows.length-1)*10;ix.push(0,k+1,k,j,j+k,j+k+1)}
 let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();model(g,mat)
}
body([[-2.28,.8,.21,.69,.75],[-2.09,.946,.18,.82,.83],[-1.47,.98,.18,.9,.84],[-.83,.96,.18,.92,.86],[.75,.97,.18,.94,.87],[1.49,.99,.19,.98,.87],[2.09,.949,.21,.94,.84],[2.22,.873,.27,.86,.8]],enamel);
body([[-1.25,.838,.85,.9,.79],[-.43,.81,.84,1.38,.68],[.49,.81,.86,1.42,.67],[.88,.807,.87,1.34,.68],[1.67,.848,.91,.96,.79]],windowMat);
body([[-.48,.68,1.348,1.387,.67],[.1,.708,1.376,1.447,.68],[.68,.699,1.345,1.417,.66],[.94,.66,1.293,1.353,.6]],enamel);
for(let s of [-1,1]){
 for(let z of [-1.44,1.44]){wheel(.89*s,.355,z,.354,.237,2);let arch=model(new T.TorusGeometry(.375,.029,8,32,pi),black,.977*s,.36,z);arch.rotation.y=pi/2}
 rod([s*.83,.9,-1.23],[s*.676,1.37,-.45],.046,enamel);rod([s*.815,.896,.22],[s*.7,1.405,.22],.049,black);
 rod([s*.83,.91,1.59],[s*.66,1.344,.836],.086,enamel,.068);
 rod([s*.96,.95,-.73],[s*1.09,1.035,-.74],.03,black);oval(s*1.088,1.054,-.733,.125,.064,.117,enamel);
 part(s*.98,.24,0,.045,.11,2.1,black);part(s*.967,.765,.05,.035,.04,.225,silver);
 part(s*.69,.703,2.207,.44,.146,.06,black);part(s*.66,.74,2.248,.46,.041,.016,red);part(s*.83,.679,2.248,.1,.076,.015,red);
 part(s*.695,.597,-2.282,.38,.1,.062,beam);
 part(s*.7,.392,2.221,.23,.028,.03,red);
 rod([s*.64,.29,2.18],[s*.64,.29,2.31],.086,silver);rod([s*.64,.29,2.25],[s*.64,.29,2.32],.068,black)
}
part(0,.709,2.23,1.18,.114,.03,black);part(0,.734,2.25,1.22,.017,.02,red);part(0,.306,2.23,1.56,.135,.042,black);
part(0,.956,2.088,1.66,.049,.17,black);part(0,1.055,1.5,.55,.035,.047,red);
const plate=paint(512,112,(c)=>{c.fillStyle='#f4f5f0';c.fillRect(0,0,512,112);c.fillStyle='#2358ad';c.fillRect(0,0,40,112);c.fillStyle='#101920';c.font='bold 73px Arial';c.fillText('OD 02 IT 2026',51,82,450)});
model(new T.PlaneGeometry(.57,.13),new T.MeshBasicMaterial({map:plate}),0,.526,2.245);
part(0,.441,-2.293,1.03,.266,.032,black);
for(let i=-5;i<=5;i++)part(i*.086,.443,-2.315,.023,.21,.023,silver);
for(let s of [-1,1]){
 part(s*.689,.384,-2.296,.247,.118,.047,black);
 part(s*.691,.408,-2.33,.19,.026,.022,beam);
 part(s*.707,.616,-2.302,.398,.064,.029,beam);
 part(s*.967,.584,.226,.012,.541,.016,black);
 part(s*.968,.768,.799,.042,.042,.184,silver);
}
part(0,.236,-2.25,1.63,.047,.19,black);
parent=bike;
wheel(0,.324,-.73,.32,.149,1);wheel(0,.324,.727,.324,.2,1);
oval(0,.586,0,.23,.29,.38,black);oval(0,.83,-.249,.254,.234,.374,paintBike);oval(0,.88,.367,.244,.103,.46,black);
part(0,.881,.739,.288,.158,.236,paintBike);part(0,.914,.871,.237,.071,.058,red);part(0,.743,.88,.207,.089,.03,silver);
for(let s of [-1,1]){
 rod([s*.108,.34,-.73],[s*.108,1.05,-.48],.039,silver);rod([s*.104,.324,.741],[s*.13,.52,.01],.049,black);
 rod([s*.136,.348,.603],[s*.15,.855,.387],.039,paintBike);
 rod([s*.11,1.03,-.48],[s*.36,1.116,-.43],.033,black);
 rod([s*.35,1.11,-.44],[s*.39,1.3,-.48],.013,silver);oval(s*.4,1.31,-.48,.081,.048,.05,black);
 rod([s*.14,.99,.217],[s*.242,.746,-.158],.114,denim,.094);rod([s*.242,.746,-.158],[s*.217,.407,.107],.085,denim,.075);oval(s*.22,.389,.057,.082,.073,.155,black);
 rod([s*.193,1.438,-.049],[s*.304,1.22,.02],.091,coat,.073);rod([s*.304,1.22,.02],[s*.356,1.121,-.417],.077,coat,.054);oval(s*.35,1.124,-.438,.067,.064,.084,black)
}
rod([.19,.37,.16],[.226,.561,.82],.062,silver,.086);
oval(0,1.008,-.64,.139,.124,.131,beam);rod([0,.968,.203],[0,1.432,-.049],.179,coat,.24);
oval(0,1.27,.225,.183,.265,.13,black).rotation.x=-.35;part(0,1.265,.353,.203,.025,.018,paintBike);
oval(0,1.68,-.152,.183,.203,.212,enamel);oval(0,1.692,-.222,.19,.117,.177,windowMat);oval(0,1.55,-.15,.173,.04,.164,black);
for(let root of [bike,car]){
 let size=root===car?2:1;
 let under=model(new T.PlaneGeometry(size*1.87,size*3.7),shadow,0,.045,0,root);under.material=shadow.clone();under.material.opacity=.87;under.rotation.x=-pi/2;under.castShadow=false;
}
const headlight=new T.SpotLight(0xffe6b8,0,47,.53,.65,1.35);scene.add(headlight,headlight.target);
const localLights=Array.from({length:4},()=>{let l=new T.PointLight(0xffc078,0,16,1.6);scene.add(l);return l});

