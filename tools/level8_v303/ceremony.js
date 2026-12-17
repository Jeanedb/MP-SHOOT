function f8Banner303(x,y,z,w,h,axis='h'){
 const v=axis==='v',a=f8Art301();
 f8Box303(x,y,z,v?.075:w,h,v?w:.075,f7Standard280(),[1,1,1,1],false,'standard',.25);
 for(const side of [-1,1]){
  f8Box303(x+(v?0:side*(w/2+.07)),y,z+(v?side*(w/2+.07):0),v?.12:.10,h+.2,v?.10:.12,a.brass,F8_FINISH301.gold,false,'standard-frame');
  f8Box303(x,y+side*(h/2+.07),z,v?.14:w+.25,.10,v?w+.25:.14,a.brass,F8_FINISH301.gold,false,'standard-frame');
 }
}
function f8Entrance303(){
 const a=f8Art301(),B=(...p)=>f8Box303(...p);
 f8ReorientStatus303();
 // Clear the central sightline to the crest; the original light and hanger move together.
 for(const l of f6.lamps.filter(l=>f8Room294(l.x,l.z)?.[0]==='Transfer vestibule'&&Math.abs(l.z)<.01)){
  const oldZ=l.z,cy=l.o.y;
  for(const o of objects)if(Math.abs(o.x-l.x)<.01&&Math.abs(o.z-oldZ)<.01&&
   (o===l.o||(Math.abs(o.y-cy)<.25&&o.sx<3.5&&o.sz<1.1)||(o.sx<.1&&o.sz<.1&&o.y>5)))o.z=-5.4;
  l.z=-5.4;
 }

 // The vestibule becomes an excessive ceremonial antechamber; its floor route is unchanged.
 B(-48.0,.014,0,16.6,.025,5.6,f7AtmosphereArt290().rug,[.8,.34,.31,1],false,'entrance-runner');
 for(const z of [-2.82,2.82])B(-48,.035,z,16.6,.018,.055,a.brass,F8_FINISH301.gold,false,'runner-trim');
 for(const x of [-53.8,-41.0])for(const z of [-8.65,8.65]){
  B(x,12,z,.83,24,.83,a.plain,[.12,.15,.14,1],true,'authority-column');
  B(x,12,z-.47,.16,23.5,.12,a.brass,F8_FINISH301.bronze,false,'column-flute');
  for(const y of [.23,14.5,23.6])B(x,y,z,1.35,.40,1.35,a.brass,F8_FINISH301.bronze,false,'column-cap');
 }
 for(const z of [-9.18,9.18])f8Banner303(-49.4,12.1,z,7.3,14.8);
 for(const z of [-8.65,8.65])B(-47.4,23.65,z,13.8,.45,1.05,a.brass,F8_FINISH301.bronze,false,'authority-entablature');
 B(-39.48,19.2,0,.31,6.0,11.6,a.plain,[.13,.17,.15,1],false,'authority-shield-back');
 f8Plaque301(-39.65,19.2,0,11.3,5.7,['THE SERGEANT MAJOR','AUTHORITY / WITHOUT EXCEPTION'],'v');
 f8Plaque301(-39.67,15.05,0,12.8,1.1,['YOUR PRESENCE HAS BEEN FOUND WANTING'],'v');
 f8Plaque301(-52.7,3.4,9.38,5.0,1.55,['ENTRY CONDITIONS','STANDARDS ARE NOT NEGOTIABLE','NEITHER IS YOUR ATTENDANCE'],'h');
 f8Plaque301(-48.8,2.55,-9.38,4.4,.65,['MOVEMENT CONTROL / FACILITY DIRECTORY'],'h');
 for(const x of [-53.4,-42.1])for(const z of [-7.7,7.7])f6Lamp256(x,z,3.2,1.4);
}
function f8HonourBust303(x,z,rot){
 const a=f8Art301(),g=f8Group301('honours-bronze303',a.bronze,F8_FINISH301.bronze,.24),polish=f8Group301('honours-polish303',a.bronze,F8_FINISH301.gold,.25);
 const E=(q,...p)=>f8Ellipsoid301(q.data,...p,12,8),B=(q,...p)=>f8BoxData301(q.data,...p);
 E(g,0,1.18,.01,.78,.63,.33);E(g,0,1.92,-.02,.47,.51,.33);E(g,0,1.67,-.18,.43,.25,.28);
 E(g,0,1.99,-.34,.13,.16,.14);B(g,0,2.39,.02,.95,.12,.63);E(polish,-.08,2.48,.015,.57,.15,.37);
 for(const side of [-1,1]){E(polish,side*.66,1.60,0,.22,.09,.30);B(polish,side*.19,2.10,-.33,.12,.07,.05);}
 B(polish,0,1.05,-.33,1.14,.13,.08);B(polish,0,1.05,-.39,.22,.19,.04);
 for(let i=0;i<3;i++)E(polish,-.45+i*.14,1.44,-.31,.055,.09,.035);
 for(const q of [g,polish])f8Commit301(q,x,0,z,rot);
}
function f8Honours303(){
 const a=f8Art301();
 const titles=[['EXEMPLARY SERVICE','PERSONALLY AUTHORIZED','HIS OWN COMMENDATION'],['PERFECT ATTENDANCE','PRESENT AT EVERY INSPECTION','HE ORDERED'],['EXCEPTIONAL HUMILITY','AWARDED UNANIMOUSLY','BY THE SERGEANT MAJOR']];
 for(const [i,z]of [-16.7,-21.7,-26.7].entries()){
  f8Box303(-38.73,.46,z,.67,.92,2.0,a.plain,[.20,.24,.21,1],true,'honours-plinth');
  f8Box303(-38.70,.96,z,.74,.10,2.1,a.brass,F8_FINISH301.bronze,false,'honours-plinth-cap');
  f8HonourBust303(-38.70,z,-Math.PI/2);
  f8Plaque301(-39.0,3.8,z,4.0,1.50,titles[i],'v');
 }
 const regulations=[['REGULATION 08.001','STANDING STILL IS','A FORM OF MOVEMENT'],['REGULATION 08.002','NO REGULATION MAY BE REMOVED','WITHOUT TWO NEW REGULATIONS'],['REGULATION 08.003','IMPROVEMENT IS MANDATORY','SATISFACTION IS INSUBORDINATION']];
 for(const [i,z]of [-16.7,-21.7,-26.7].entries())f8Plaque301(-20.22,2.5,z,4.1,2.35,regulations[i],'v');
 f8Plaque301(-29.6,6.0,-30.08,11.2,2.2,['HALL OF EXEMPLARY SERVICE','PREDECESSORS FOUND INSUFFICIENT','CURRENT INCUMBENT: WITHOUT FAULT'],'h');
 for(const z of [-17.3,-25.8])f6Lamp256(-29.6,z,6.7,2.0);
}
function f8Casualty303(){
 const a=f8Art301();
 f8Plaque301(-43.2,3.15,-49.35,8.2,2.1,['INJURY IS A FAILURE OF INITIATIVE','TAKE ONE ASPIRIN / RESUME DUTIES','DEATH DOES NOT EXCUSE A LATE RETURN'],'h','white');
 const x=-49.66,z=-40.8;
 f8Box303(x,1.0,z,.65,2.0,1.5,a.plain,[.63,.69,.60,1],true,'medical-cabinet');
 f8Box303(x+.40,1.23,z,.30,.10,1.4,a.plain,[.76,.81,.73,1],false,'medical-shelf');
 const bottle=f8Box303(x+.40,1.52,z,.22,.43,.22,a.plain,[.88,.89,.79,1],false,'aspirin');bottle.mesh=detachmentUpgradeAssets().cylY;
 f8Box303(x+.40,1.76,z,.25,.08,.25,a.plain,[.24,.29,.26,1],false,'aspirin-cap');
 f8Plaque301(x+.54,1.54,z,.68,.33,['ASPIRIN'],'v','white');
 f8Box303(x+.20,2.20,z,.25,.85,1.8,a.plain,[.63,.69,.60,1],false,'medical-header');
 f8Plaque301(x+.35,2.2,z,2.0,.74,['STANDARD TREATMENT','ALL CONDITIONS'],'v','white');
}
