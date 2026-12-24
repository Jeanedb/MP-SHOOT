// Only the numeric leave state is saved. The three cages and signs belong
// to this build of the room and are recreated on every checkpoint retry.
const leaveDetail319=[['charger',51,-47],['shooter',69,-54],['flanker',68,-43]];
function directions319(x,y,z,v,width,height,enter,exit){
 // On the west arm, players approach from -X. On the south arm it's +Z.
 const dx=v?.066:0,dz=v?0:-.066;
 box9(x,y,z,v?.074:width,height,v?width:.074,ink318);
 sign9(x-dx,y,z-dz,width,height,enter,v,'#8fe7ff','#18161e');
 sign9(x+dx,y,z+dz,width,height,exit,v);
}
function leaveRoom319(){
 const g=f9.rock;
 const room=f9.bureau={cages:[],opened:null,board:null,stamp:null,shown:-1};
 const blue='#8fe7ff',dark='#18161e';
 // Put a destination sign at each end of the loop.
 for(const [x,z,v]of [[25,-47,true],[70,-16,false]]){
  directions319(x,4.1,z,v,7.32,1.4,'COMPASSIONATE LEAVE|OPTIONAL   /   PERSONNEL',v?'ADMINISTRATION':'OPERATIONS');
  for(const s of [-1,1]){
   const X=x+(v?0:s*3.7),Z=z+(v?s*3.7:0);
   box9(X,2.5,Z,.23,5,.23,C9.brass,true);
   box9(X,4.83,Z,.34,.39,.34,C9.cyan,false,1);
  }
 }
 // A clerk's desk underneath three hanging applicants.
 desk9(60,-51,0,6.4,-1);
 cooler9(55.64,0,-51.4,1);
 coffee314(64.5,0,-51,1);
 room.stamp=sign9(60,.59,-50.29,4.48,.59,'E   /   AUTHORIZE LEAVE',false,blue,dark);
 room.stamp.f5Moving=true;
 for(const x of [54,66]){
  box9(x,5.26,-54,.34,10.52,.34,ink318,true);
  box9(x,9.77,-54,.62,.21,.62,gold318);
 }
 box9(60,9.7,-54,12.7,.21,.19,gold318);
 room.board=sign9(60,8.52,-54,11.68,2.25,'COMPASSIONATE LEAVE|03 PENDING   /   SINCE 1916',false,blue,dark);
 room.board.f5Moving=true;
 for(let i=0;i<3;i++){
  const x=56+4*i,z=-55.44,b=forge312('stone',1916+i);
  box9(x,.36,z,2.78,.72,2.78,ink318,true);
  box9(x,.76,z,2.88,.12,2.88,gold318);
  sign9(x,.41,z+1.42,2.31,.46,'FILE   /   '+(664+i),false);
  cage312(b,x,1.22,z,1.63,[x,24,z],0);
  const o=box9(0,0,0,1,1,1,C9.white,false,1,atlas312().paint);
  o.mesh=mesh9(b.faces);o.f5Moving=true;
  const body=box9(x,3.12,z,2.2,4.5,2.2,ink318,true);
  body.fpInvisiblePortal=body.f5Moving=true;
  room.cages.push({o,body});
  f9.pools.push([x,z,6,.53,.23,.076]);
 }
 f9.pools.push([60,-49,7,.08,.52,.62]);
 medallion318(60,.048,-48.52,1.48,C9.cyan,2);
 for(const x of [50,69]){
  desk9(x,-58.7,0,4.4,1);cabinet314(x,0,-61,1,4);
  remains312(g,x+1.54,1,-58.7,1.09,.38);
  sign9(x,2.61,-60.8,4.28,.7,x===50?'NEXT OF KIN':'PREVIOUS OF KIN',false);
 }
 for(const x of [50,55,60]){
  box9(x,.59,-40.41,3.5,.19,1.06,wood314,true);
  box9(x,1.13,-39.96,3.5,1.21,.13,wood314,true);
  for(const s of [-1,1])box9(x+s*1.31,.29,-40.41,.15,.58,.83,C9.metal);
  // Small heaps of bone where the queue used to be.
  skull312(g,x-.57,.985,-40.53,.28,Math.PI,-.14,.14);
  g.sweep([[x+.18,.74,-40.67,.088],[x+.35,.74,-40.62,.054],[x+1.17,.74,-40.26,.08]],2,5);
 }
 for(const [x,z,v,where]of [[47,-47,true,'ADMINISTRATION'],[70,-37,false,'OPERATIONS']]){
  directions319(x,4.45,z,v,6.53,1.12,'LEAVE OFFICE',where);
  for(const s of [-1,1]){
   const X=x+(v?0:s*2.52),Z=z+(v?s*2.52:0);
   g.sweep([[X,4.98,Z,.045],[X,15,Z,.045]],3,4);
  }
 }
}
function counter319(){
 return f9.duty.stage==='ready'&&Math.hypot(player.x-60,player.z+51)<3.25;
}
function detail319(){return enemies.filter(e=>e.alive&&e.post317?.group==='leave');}
function hint319(){
 return ['E   /   APPROVE ALL THREE LEAVE REQUESTS','CLEAR PERSONNEL   /   '+detail319().length+' REMAIN','LEAVE APPROVED   /   NO RETURN DATE'][f9.duty.leave];
}
function approve319(){
 if(f9.duty.leave)return;
 f9.duty.leave=1;
 for(const spec of leaveDetail319)soldier317('leave',...spec,true);
 sTerminalAccess();
 hudToast('PERSONNEL OBJECTS','CO   /   Corporal, the deceased have already had sufficient time off.','standard',4.25);
 animate319();
}
function animate319(){
 const room=f9.bureau,n=f9.duty.leave;
 if(room.shown!==n){
  room.shown=n;
  const fg=['#8fe7ff','#ff8563','#91ffb3'][n];
  room.board.t=label9(['COMPASSIONATE LEAVE|03 PENDING   /   SINCE 1916','APPEAL IN PROGRESS|PERSONNEL OBJECTS','LEAVE APPROVED|RETURN DATE   /   NEVER'][n],11.68,2.25,fg,'#18161e');
  room.stamp.t=label9(['E   /   AUTHORIZE LEAVE','UNDER REVIEW','SIGNED   /   B. MAGNUM'][n],4.48,.59,fg,'#18161e');
 }
 if(n!==2)return;
 const t=room.opened===null?5:f9.clock-room.opened;
 for(const [i,{o,body}]of room.cages.entries()){
  const dt=Math.max(0,t-i*.24);
  o.y=Math.min(17,dt*dt*2.2);
  body.open9=o.y>1.66;
  o.fpInvisiblePortal=o.y>=14;
 }
}
function tick319(){
 const s=f9.duty;
 if(s.leave===0)return;
 if(s.leave===1&&!detail319().length){
  s.leave=2;score+=500;
  f9.bureau.opened=f9.clock;f9.route=null;
  addGameplayPickup('health_large',58,-48,{authored:true,tag:'LEAVE_MED'});
  addGameplayPickup('b1_armour',62,-48,{authored:true,tag:'LEAVE_ARMOUR'});
  addGameplayPickup('ammo_smg',60,-48,{authored:true,tag:'LEAVE_AMMO'});
  hudToast('LEAVE APPROVED   /   +500','Three souls released. The Commander’s backup is on leave.','standard',5);
  if(f9.last==='leave')checkpoint9(60,-47,0);
 }
 if(s.leave===2&&f9.bureau.opened!==null&&f9.clock-f9.bureau.opened<4)animate319();
}
