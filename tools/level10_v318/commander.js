// Detachment Commander. Use a native actor for targeting, damage and spatial queries.
// Separate the phase controller from the ordinary commander AI and its drops.
const meter318=document.createElement('div');
meter318.id='co318';meter318.hidden=true;
meter318.innerHTML='DETACHMENT COMMANDER<div><i></i></div><span></span>';
document.getElementById('gameHud').append(meter318);
function resetBoss318(){
 f9.co=null;meter318.hidden=true;
 f9.jump318={held:false,t:1,height:0};
 f9.ready318=f9.checkpoint?.x===89.5;
}
function body318(){
 return [{},{h:2.68,w:1.19,scale:3.19},{h:4.5,w:2.26,scale:5.6},{h:6.02,w:3.46,scale:7.6}][f9.co.phase];
}
// Rendering and ray hits use the same vertical position.
function lift318(b){
 if(b.mode==='change'&&b.phase===2)return 3*Math.sin(Math.PI*Math.min(1,b.age/1.55));
 if(b.mode==='warn'&&b.pattern==='dive')return 1.8*Math.sin(Math.PI*b.age/attacks318.dive[1]);
 return 0;
}
const attacks318={
 stamp:['APPROVED   /   MOVE OFF THE SEAL',1.49,23],
 file:['URGENT CORRESPONDENCE   /   STRAFE',1.28,16],
 denied:['AREA DENIED   /   LEAVE THE RED STRIP',1.68,23],
 summon:['REASSIGNMENT   /   INCOMING DETAIL',1.85,0],
 sweep:['CHAIN SWEEP   /   SPACE TO JUMP',1.48,22],
 dive:['DIVE   /   CLEAR THE IMPACT',1.37,29],
 split:['FINAL ORDER   /   BETWEEN THE LINES',1.42,29]
};
const cycles318=[[],['stamp','file','denied','summon','stamp'],['sweep','dive','denied','stamp'],['split','sweep','dive','file','stamp']];
function startBoss318(){
 const e=soldier317('office','commander',122.2,0);
 Object.assign(e,{co318:true,hp:168,maxHp:168,ready317:0});
 f9.co={e,phase:1,mode:'recover',time:2.35,age:0,pattern:'',marks:[],turn:0,hurt:0};
 f9.duty.stage='fight';f9.route=null;meter318.hidden=false;
 hudToast('BROCK','I did.','standard',2);
}
function hit318(dmg){
 const b=f9.co;
 if(!b||!b.e.alive||b.mode==='change'||dmg<=0)return 0;
 const e=b.e,prior=e.hp,min=[0,117.6,58.8,0][b.phase];
 e.hp=Math.max(min,e.hp-dmg);b.hurt=.1;hitMark=.18;
 if(e.hp===min){
  b.marks=[];b.time=1.55;b.age=0;b.turn=0;
  if(b.phase===3){
   b.mode='dead';e.alive=false;e.deathTime=performance.now();kills++;score+=2500;
   f9.duty.stage='won';meter318.hidden=true;
   for(const other of enemies)if(other.alive&&other.post317.group==='office'){
    other.alive=false;other.hp=0;other.deathTime=performance.now();
   }
   enemyProjectiles.length=0;
   hudToast('COMMAND RELIEVED','All three chains have fallen.','standard',3);
  }else{
   b.phase++;b.mode='change';
   if(b.phase===2)b.landing=player.x<114?116:111;
   hudToast('DETACHMENT COMMANDER',b.phase===2?'You wanted a field appointment, Corporal?':'This is my final order.','standard',1.6);
  }
 }
 return prior-e.hp;
}
const shotBefore318=applyPlayerHitToEnemy,blastBefore318=killEnemyFromWorldDamage;
applyPlayerHitToEnemy=(e,dmg,hit,w=currentWeapon)=>{
 if(!e.co318)return shotBefore318(e,dmg,hit,w);
 return hit318(dmg*(w==='lmg'?1.18:w==='launcher'?2.8:w==='shotgun'?shotgunFalloff214(hit?.t||0):1));
};
killEnemyFromWorldDamage=(e,dmg)=>e.co318?hit318(dmg):blastBefore318(e,dmg);
function order318(b){
 const cycle=cycles318[b.phase],x=player.x,z=player.z;
 b.pattern=cycle[b.turn++%cycle.length];
 if(b.pattern==='summon'&&b.called)b.pattern='file';
 const kind=b.pattern;
 b.mode='warn';b.age=0;b.time=attacks318[kind][1];b.marks=[];
 const disc=(x,z,r)=>b.marks.push({x,z,r});
 const line=(x,z,w,d)=>b.marks.push({x,z,w,d});
 if(kind==='stamp'||kind==='dive')disc(x,z,kind==='stamp'?3.16:3.78);
 if(kind==='summon'){
  for(const side of [-1,1])disc(x>113?99:129,side*11,1.45);
 }
 if(kind==='file'||kind==='split')for(let i=-1;i<=1;i++){
  if(kind==='file')line(115,z+i*6,41,2.42);
  else line(x+i*8,0,3.16,36);
 }
 if(kind==='denied')line(115,z,41,6.65);
 if(kind==='sweep')line(115,0,41,36);
}
function resolve318(b){
 const kind=b.pattern;
 b.mode='strike';b.age=0;b.time=kind==='denied'?1.7:.42;b.landed=false;
 if(kind==='summon'){
  b.called=true;
  for(const m of b.marks)soldier317('office','charger',m.x,m.z,true);
 }
 if(kind==='dive'){
  const m=b.marks[0];
  if(!blocked(m.x,m.z,1.2)&&m.x>97&&m.x<132&&Math.abs(m.z)<14&&Math.hypot(m.x-player.x,m.z-player.z)>1.6){
   b.e.x=m.x;b.e.z=m.z;
  }
 }
 if(kind==='sweep')b.landed=true;
 const hit=kind==='sweep'?f9.jump318.height<.38:kind!=='summon'&&inside318(b);
 if(hit){damagePlayer(attacks318[kind][2],.7);b.landed=true;}
}
function inside318(b){
 return b.marks.some(m=>m.r?Math.hypot(player.x-m.x,player.z-m.z)<m.r:
  Math.abs(player.x-m.x)<m.w/2&&Math.abs(player.z-m.z)<m.d/2);
}
function bossTick318(dt){
 const b=f9.co,e=b.e;
 b.time-=dt;b.age+=dt;b.hurt=Math.max(0,b.hurt-dt);
 if(b.phase>=2)for(const o of f9.shell318){
  o.y=Math.max(-32,o.y-Math.max(.4,o.top318-o.y+1)*dt*3.6);
  o.fpInvisiblePortal=o.y< -10;o.open9=o.y+o.sy*.5<.1;
 }
 if(b.mode==='dead'){if(b.age>3.7)complete318();return;}
 if(b.phase===2&&b.mode==='change'){
  // Clear the desk before advancing. The CO lands on the carpet, in the arena.
  const t=Math.min(1,Math.max(0,(b.age-.24)/1.07));
  e.x=122.2+(b.landing-122.2)*t*t*(3-2*t);
 }
 if(player.x<94.51)player.x=94.51;
 const j=f9.jump318;
 if(keys.Space&&!j.held&&j.t>=.78)j.t=0;
 j.held=!!keys.Space;j.t+=dt;j.height=Math.max(0,5.8*j.t-7.5*j.t*j.t);
 player.y=1.62+j.height;
 e.facing=Math.atan2(player.x-e.x,e.z-player.z);
 if(b.mode==='strike'&&b.pattern==='denied'&&!b.landed&&inside318(b)){
  damagePlayer(18,.66);b.landed=true;
 }
 if(b.time<=0){
  if(b.mode==='recover')order318(b);
  else if(b.mode==='warn')resolve318(b);
  else {b.mode='recover';b.time=b.phase===1?1.6:b.phase===2?1.35:1.02;b.marks=[];b.age=0;}
 }
 if(b.phase>1&&b.mode==='recover'&&distance317(e)>5){
  const speed=dt*(b.phase===2?2.65:3.55);
  const x=e.x+Math.sin(e.facing)*speed,z=e.z-Math.cos(e.facing)*speed;
  if(x>97&&x<132&&Math.abs(z)<14&&!blocked(x,z,1.05)){e.x=x;e.z=z;}
 }
 meter318.querySelector('i').style.width=(100*e.hp/e.maxHp)+'%';
 const name=['','I   /   BY MY AUTHORITY','II   /   COMMAND PRESENCE','III   /   FINAL AUTHORITY'][b.phase];
 const label=meter318.querySelector('span');
 if(b.mode==='warn'){
  const jump=b.pattern==='sweep'&&b.time<=.60;
  label.textContent=(jump?'JUMP NOW   /   SPACE':attacks318[b.pattern][0])+'   '+b.time.toFixed(1);
 }else if(b.mode==='strike')label.textContent=b.pattern==='denied'?'AREA DENIED':'IMPACT';
 else label.textContent=b.mode==='change'?'TRANSFORMING':name;
}
window.addEventListener('keydown',e=>{if(e.code==='Space'&&activeLevel===10&&f9.co&&!uiPaused)e.preventDefault();},true);
const renderEnemyBefore318=fp114RenderEnemy;
fp114RenderEnemy=(e,w,h,vp)=>{if(!e.co318)return renderEnemyBefore318(e,w,h,vp);};
const effectsBefore318=renderBlastEffects;
renderBlastEffects=vp=>{
 effectsBefore318(vp);
 if(activeLevel!==10||!f9.co)return;
 const b=f9.co,e=b.e,body=body318(),dead=b.mode==='dead';
 const size=body.scale,fall=dead?Math.min(1,b.age/1.35):0;
 const lift=lift318(b);
 const h=size*(1-.79*fall);
 renderBill(e.x,h*.5+lift,e.z,size*1.6*(1+.14*fall),h,portrait318(b),vp,b.hurt?[1.7,.62,.56,1]:C9.white,.91);
 for(const m of b.marks){
  const bright=b.mode==='strike',col=bright?[1,.43,.05,1]:[.93+.07*Math.sin(f9.clock*12),.047,.038,1];
  const bar=(x,y,z,w,h,d,c=col)=>renderObj({x,y,z,sx:w,sy:h,sz:d,t:art9().plain,tint:c,em:1},vp);
  if(m.r){
   for(let i=0;i<32;i++){
    const a=i*TAU312/32;
    renderObj({x:m.x+m.r*Math.cos(a),z:m.z+m.r*Math.sin(a),y:.14,sx:.16,sy:bright?.65:.08,sz:m.r*.20,t:art9().plain,tint:col,rot:-a,em:1},vp);
   }
   bar(m.x,.14,m.z,m.r*1.23,.08,.18);bar(m.x,.14,m.z,.18,.08,m.r*1.23);
  }else if(b.pattern==='sweep'){
   for(const t of [-1,1])bar(115,.32,player.z+(18*t-player.z)*Math.max(0,b.time/1.48),41,.13,.2,C9.gold);
   if(bright)bar(115,.33,0,41,.18,36);
  }else{
   bar(m.x,.062,m.z,m.w,.023,m.d,bright?col:[.63,.022,.013,1]);
   const thin=m.w<m.d;
   for(const s of [-1,1])bar(m.x+(thin?s*m.w*.5:0),.115,m.z+(thin?0:s*m.d*.5),thin?.09:m.w,bright?.55:.09,thin?m.d:.09,col);
  }
 }
};


// Draw once per key pose. The CO always faces Brock, including during her dives.
// The hands, eyes, braid, medals and beret share a silhouette through all three phases.
function portrait318(b){
 const phase=b.phase,demon=phase>=2,final=phase===3,dead=b.mode==='dead';
 const attack=b.mode==='warn'?Math.min(3,1+Math.floor(b.age*2)):b.mode==='strike'?4:0;
 const frame=Math.floor(f9.clock*5)%6,cache=portrait318.cache??=new Map();
 const key=[phase,dead,attack,frame].join(',');
 if(cache.has(key))return cache.get(key);
 const cv=document.createElement('canvas');cv.width=384;cv.height=240;
 const q=cv.getContext('2d'),dark='#170e1c',gold='#d99739',light='#ffe289',ruby='#9b1725',bone='#eed0a2';
 const fire='#ff6f22',skin=demon?'#b9342d':'#da9168',shade=demon?'#591523':'#824042',suit=final?'#53131d':'#283831',hi=final?'#a72d26':'#55624d';
 const pulse=Math.sin(frame*TAU312/6);
 q.translate(192,0);q.scale(1.2,1.2);q.lineJoin='round';q.lineCap='round';
 function poly(c,pts,w=1.25,stroke=dark){
  q.beginPath();for(let j=0;j<pts.length;j+=2)q.lineTo(pts[j],pts[j+1]);q.closePath();
  q.fillStyle=c;q.fill();if(w){q.strokeStyle=stroke;q.lineWidth=w;q.stroke();}
 }
 function line(c,w,...p){q.beginPath();for(let j=0;j<p.length;j+=2)q.lineTo(p[j],p[j+1]);q.strokeStyle=c;q.lineWidth=w;q.stroke();}
 function box(c,x,y,w,h){q.fillStyle=c;q.fillRect(x,y,w,h);}
 function oval(c,x,y,a,d){q.fillStyle=c;q.beginPath();q.ellipse(x,y,a,d,0,0,TAU312);q.fill();}
 function both(fn){for(const side of [-1,1]){q.save();q.scale(side,1);fn(side);q.restore();}}
 function horn(x,y,k){
  q.save();q.translate(x,y);q.scale(k,k);
  poly('#57242a',[-7,4,4,-9,13,-21,15,-39,20,-27,20,-12,16,-3,6,9,-3,12],2);
  poly('#c56533',[1,0,14,-15,15,-31,17,-20,16,-11,8,0],0);
  for(let i=0;i<4;i++)line('#311526',1,5+i*3,-5-i*4,15+i,-1-i*4);
  line(light,1,15,-37,14,-23,10,-16);q.restore();
 }
 oval('#160914',0,196,42,3);
 if(!demon){
  poly('#432027',[-37,172,-41,55,-34,31,0,22,34,31,41,55,37,172],2.7);
  both(()=>{line(gold,2,36,156,38,52,32,33,0,25);for(let j=0;j<6;j++)oval(gold,34,49+14*j,1,1);});
 }
 if(demon)both(()=>{
  q.save();q.translate(21,83);q.rotate(.045*pulse-.025*attack);q.scale(final?1:.83,final?1:.89);
  const ends=[[44,61],[64,41],[93,34],[107,10],[130,5]];
  let a=[0,15];
  for(const [i,p]of ends.entries()){
   const x=p[0],y=p[1];
   poly(i%2?'#5f1021':'#851422',[0,2,37,-41,78,-54,111,-35,x,y,(x+a[0])/2,(y+a[1])/2-16,...a],1.3);
   a=p;
  }
  for(const [x,y] of ends){
   line(dark,5,66,-48,x-12,y-31,x,y);
   line('#cb7746',1.6,66,-48,x-12,y-31,x,y);
   line(fire,.9,x-9,y-28,x,y);
  }
  line(dark,9,1,13,29,-26,64,-52,96,-61,126,-48);
  line('#af6843',5,1,13,29,-26,64,-52,96,-61,126,-48);
  line(bone,1.7,27,-29,64,-54,96,-63,125,-49);
  poly(bone,[58,-46,69,-72,71,-53,80,-49],1);
  q.restore();
 });
 both(()=>{
  poly(dark,[2,120,25,118,31,149,24,181,32,187,31,196,7,196,8,181,5,156]);
  poly(suit,[3,123,27,124,26,150,8,156,7,145]);
  line(hi,2,20,123,25,143,10,150);
  poly('#312832',[9,155,28,150,25,161,21,179,10,184]);
  line(gold,2,9,155,28,151);line('#966854',1,23,159,20,174);
  poly('#36232b',[10,183,22,180,31,189,30,192,9,192]);
  line('#ba957f',1,14,186,23,185,28,188);
 });
 q.translate(0,dead?2:pulse*1.2);
 // Ceremonial dress tunic, peaked lapels and double rows of gilt buttons.
 poly(suit,[-30,72,-13,66,0,69,13,66,30,72,24,106,29,130,8,135,0,130,-8,135,-29,130,-24,106],2.2);
 poly(bone,[-13,65,13,65,0,100],1);
 poly(dark,[-4,70,0,67,4,70,2,75,4,98,-4,98,-2,75],0);
 both(()=>{
  poly(hi,[11,65,24,70,16,78,21,80,0,103,12,75],1);
  line(gold,.95,16,79,20,81,2,101);
  poly(hi,[12,113,23,113,25,124,13,124]);
  for(const y of [100,106,118,126])oval(gold,6,y,1.42,1.28);
  if(final){line(fire,1.2,26,124,20,119,20,109,13,103,15,99);horn(23,79,.58);}
 });
 box(dark,-25,107,50,6);box(gold,-6,106,12,8);box(dark,-4,108,8,4);
 for(let j=0;j<5;j++){
  const x=9+j*3.25;
  box(['#a52221','#fdbd48','#3462af','#b54131','#e9d4be'][j],x,87,3,5);
  oval(gold,x+1,94,1.68,2.06);oval(light,x+.5,93.6,.69,1);
 }
 box(dark,-24,89,12,4);box(gold,-23,90,10,1);
 for(let j=0;j<3;j++)line(j===1?light:gold,1.2,-27,76,-27,93+j*2,-22,97+j*2,-16,97+j*2,-12,94+j*2);
 function arm(s,y,a,item){
  q.save();q.translate(25,y);q.rotate(a);
  poly(suit,[0,1,13,1,27,19,46,14,49,25,24,33,16,32,2,16],2.2);
  poly(hi,[4,2,11,5,21,23,40,17,40,20,19,28],0);
  for(let j=0;j<3;j++)line(gold,1.15,35+j*3,17-j,39+j*3,28-j);
  q.translate(48,19);
  if(item==='sword'){
   line(dark,5,0,8,0,-15);
   poly(fire,[-6,-11,-4,-41,0,-65,5,-36,4,-11],1.6);
   poly(light,[-3,-11,0,-54,2,-11],0);
   line(gold,4,-11,-11,10,-11);
  }else if(item==='stamp'){
   box('#48262b',-3,-8,6,19);oval(ruby,0,-9,7,4);
   box(dark,-12,6,24,8);box('#ff4830',-12,13,24,2);
  }else if(item==='coffee'){
   q.rotate(-a);box(bone,1,-12,12,14);oval('#352322',7,-12,6,1.4);
   box(ruby,4,-8,5,6);line(bone,1.2,12,-10,16,-10,16,-4,12,-4);
   line('#e4c2a6',.85,6,-16,9+pulse,-20,7,-24);
  }else if(item==='chain'){
   for(let i=0;i<9;i++){oval(gold,0,5+i*5,3,4.6);oval(dark,0,5+i*5,1.55,3);}
  }else if(item==='file'){
   poly('#a35327',[-6,-13,11,-13,11,12,-6,12]);box(bone,-4,-11,13,21);box(inkCSS,0,-13,6,3);
   for(let i=0;i<4;i++)box('#653228',-2,-6+4*i,9,1);
  }else{
   oval(bone,4,-5,10,10);box(bone,-1,0,10,9);
   for(const x of [0,8])oval(dark,x,-4,3.1,3.5);
   box(dark,3,0,2,3);
  }
  oval(dark,0,0,7,7);oval(skin,0,0,6,5.5);
  for(let j=0;j<3;j++)line(shade,1,-4+j*3,0,-3+j*3,4);
  q.restore();
 }
 const inkCSS='#26212b',raise=attack===4?.32:-.13*attack;
 both(s=>{
  if(final){arm(s,79,-1.04+.09*pulse,s>0?'coffee':'chain');arm(s,103,.47+.04*pulse,s>0?'file':'skull');}
  arm(s,demon?85:74,(demon?-.36:.45)+raise,s>0?'stamp':demon?'sword':'coffee');
  poly(gold,[13,70,31,67,39,72,33,77,15,74]);line(light,1.4,16,70,30,68,37,71);
  for(let i=0;i<6;i++)line(gold,1.6,26+i*2,74,26+i*2,78+2*(i%2));
 });
 // Hair swept back behind the beret, illuminated eyes and a pronounced scowl.
 q.save();q.translate(0,demon?0:1);q.scale(final?1.12:1,1);
 both(s=>{
  poly('#281520',[7,36,18,37,23,52,22,65,26,69,9,66]);
  line('#875238',1.3,17,43,20,54,18,64);
  if(demon)horn(12,42,.86);
  if(final)horn(3,33,.63);
 });
 poly(shade,[-16,40,-10,31,10,32,16,41,13,58,6,67,-6,67,-13,58],1.75);
 poly(skin,[-13,44,-8,35,11,39,12,53,5,64,-3,65,-11,56],0);
 both(()=>{
  poly(shade,[1,46,14,41,11,51,3,54],0);
  line(dark,2,2,48,12,44,15,45);
  line(demon?light:'#fcdfa7',1.85,3,49,10,47);
  if(!demon)oval(dark,6,48.5,.9,1.23);
  if(demon)line(fire,.9,10,49,7,52,13,54);
 });
 line(shade,1.3,0,49,-2,54,1,55);
 poly(dark,[-8,59,-3,57,4,57,8,59,3,attack?64:61,-4,attack?64:61],.6);
 if(demon)for(let j=-2;j<=2;j++)poly(bone,[j*2.1-1,58,j*2.1+1,58,j*2.1,60+(Math.abs(j)===2?2:0)],0);
 else line('#811621',1.4,-6,59,0,58,6,59);
 poly('#871322',[-16,43,-23,40,-18,32,-5,27,13,29,17,35,14,40,1,39],1.8);
 poly('#e43635',[-21,38,-14,31,-1,28,12,30,-3,32],0);
 line(dark,2,-16,43,-2,39,14,39);
 poly(gold,[5,30,11,30,12,35,8,38,4,35],.7);box(light,7,31,2,5);
 q.restore();
 const t=tex(cv);cache.set(key,t);return t;
}
