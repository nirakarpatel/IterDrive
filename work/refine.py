def update(path,edits):
 s=open(path,encoding='utf8').read()
 for a,b in edits:
  assert a in s,a
  s=s.replace(a,b)
 open(path,'w',encoding='utf8').write(s)
update('vehicle.js',[('parent=bike;',"""part(0,.441,-2.293,1.03,.266,.032,black);
for(let i=-5;i<=5;i++)part(i*.086,.443,-2.315,.023,.21,.023,silver);
for(let s of [-1,1]){
 part(s*.689,.384,-2.296,.247,.118,.047,black);
 part(s*.691,.408,-2.33,.19,.026,.022,beam);
 part(s*.707,.616,-2.302,.398,.064,.029,beam);
 part(s*.967,.584,.226,.012,.541,.016,black);
 part(s*.968,.768,.799,.042,.042,.184,silver);
}
part(0,.236,-2.25,1.63,.047,.19,black);
parent=bike;""")])
update('play.js',[("let high=air?66*zoom","let high=air?66*zoom"),("1.16+dist*(.276+tilt*.48)","1.16+dist*(.276+tilt*.34)"),
("if(mode){let obj=vehicles[mode]","if(mode){let obj=vehicles[mode]"),
("if(!air&&!first){for","if(!air&&!first){for"),
("let high=air?","if(!air&&!first&&dist<(mode===2?3.2:1.9)){first=true;dist=0;vehicles[mode].visible=false}\n let high=air?"),
("if(auto)line(route","if(auto)line(route"),
("if(b){distance=0;orbit=tilt=0;","if(b){distance=0;view=0;zoom=1;orbit=tilt=0;"),
("if(!e.repeat&&actions[k])","if(!e.repeat&&Object.hasOwn(actions,k))"),
("function change(i){mode=i;","function change(i){let old=mode;mode=i;if(i&&!auto&&!fits(x,z)){mode=old;toast('Move into an open space to switch vehicles');return}"),
("function jump(i){origin=i;","function jump(i){origin=i;"),
("function norm", "function norm") if False else ("let prev=0;function loop","let prev=0;function loop")])

