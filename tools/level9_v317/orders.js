// Proof of Life. Each counter works independently. Neither requires a kill quota.
const counters317={
 appeal:{room:'appeals',at:[-15.88,24.79],goal:[-16,23],start:'APPEAL YOUR DEATH',done:'APPEAL ACCEPTED',
  detail:'Your death is suspended pending further review.',cp:[-18,23,Math.PI]},
 signal:{room:'radio',at:[95.65,-67],goal:[94,-67],start:'TRANSMIT PROOF OF LIFE',done:'VOICEPRINT VERIFIED',
  detail:'Breathing confirmed. Your supervisor has been notified.',cp:[93,-67,Math.PI/2]},
 burn:{room:'disposal',at:[-39,28],goal:[-38,28],start:'BURN THE RESERVE ROSTER',done:'ROSTER DESTROYED',
  detail:'Last Parade will have to make do with the day shift.',cp:[-37,28,-Math.PI/2]},
 order:{room:'index',at:[77,58],goal:[76,58],start:'COLLECT POSTING ORDER',done:'POSTING ORDER ISSUED',
  detail:'Distance reinstated. Return through the conference chamber.',cp:[79,56,Math.PI/2]},
 threshold:{room:'gate',at:[214,-5],goal:[213,-5],start:'ENTER THE THRESHOLD'}
};
function desks317(){
 prepareMarks317();
 f9.boards=[];
 function board(id,x,y,z,w,h,vertical,label){
  const screen=sign9(x,y,z,w,h,label,vertical,'#ffce6b','#341913');
  screen.f5Moving=true;
  f9.boards.push({id,screen,pending:screen.t,done:label9('09   /   FILED|'+counters317[id].done,w,h,'#72ffd1','#0b302e')});
 }
 board('appeal',-15.88,4.01,24.73,2.41,.655,false,'GRIEVANCES  /  TAKE A NUMBER|APPEAL YOUR DEATH');
 board('signal',95.53,7.06,-67,2.21,.79,true,'02   /   VOICEPRINT|PROOF OF LIFE');
 for(const z of [27,29])box9(-38.68,3.07,z,.1,.66,.09,C9.brass);
 board('burn',-38.57,3.58,28,2.79,.71,true,'OPTIONAL   /   INCINERATE|LAST PARADE RESERVES');
 f9.vaultBuild=true;
 board('order',76.54,4.45,58,1.39,.87,true,'A7   /   REGISTRY|POSTING ORDER');
 f9.vaultBuild=false;
 sign9(-28.19,4.36,30.87,3.85,1.03,'FINAL DISPOSITION|RESERVE ROSTER   /   DISPOSAL',true);
 sign9(149.26,8.16,-5,6.04,1.18,'LAST PARADE|ABSENCE WILL BE NOTED',true,'#ffc883','#301414');
}
function filed317(id){return id==='order'?f9.order:f9.duty[id];}
function refreshSigns317(){
 for(const b of f9.boards)b.screen.t=filed317(b.id)?b.done:b.pending;
}
function near317(){
 if(f9.fall||f9.arrival>0||uiPaused||missionDone||f9.map)return null;
 const id=room9(player.x,player.z)?.id;
 for(const [key,c] of Object.entries(counters317)){
  if(id===c.room&&Math.hypot(player.x-c.at[0],player.z-c.at[1])<2.67)return key;
 }
 return null;
}
function clearance317(){
 const s=f9.duty;
 return s.appeal&&s.signal;
}
function prompt9(){
 const id=near317();
 if(!id){
  if(!f9.order&&f9.hall.noticed&&f9.last==='entry')return 'TURN BACK   /   M FOR YOUR ROUTE';
  if(f9.order&&f9.duty.stage!=='clear'&&player.x>182)return 'MUSTER LOCK   /   CLEAR LAST PARADE';
  return '';
 }
 const c=counters317[id];
 if(filed317(id))return c.done;
 if(id==='order'&&!clearance317())return 'A7 ON HOLD   /   '+(!f9.duty.appeal?'APPEAL AT GRIEVANCES':'VERIFY AT LISTENING STATION');
 if(id==='threshold'&&f9.duty.stage!=='clear')return 'COMMAND ACCESS LOCKED';
 if(id==='burn'&&f9.duty.stage!=='standby')return 'RESERVES ALREADY CALLED';
 return 'E  /  '+c.start;
}
const beforeInteract9=interact;
interact=()=>{
 if(activeLevel!==9)return beforeInteract9();
 const id=near317();
 if(!id||!prompt9().startsWith('E '))return;
 if(id==='threshold'){finish9();return;}
 if(id==='order')unlock9();else f9.duty[id]=true;
 sTerminalAccess();refreshSigns317();f9.route=null;
 const c=counters317[id];
 checkpoint9(...c.cp);
 hudToast(c.done,clearance317()&&!f9.order&&id!=='burn'?'A7 cleared. Collect your posting order at Central Registry.':c.detail,'standard',4);
};
function objective9(){
 const s=f9.duty;
 if(!s||!f9.seen.has('lobby'))return 'FIND A WAY THROUGH THE CHASM';
 if(!f9.seen.has('view'))return 'RECEPTION  /  REACH THE OBSERVATION GALLERY';
 if(f9.order){
  if(s.stage==='clear')return 'PARADE DISMISSED  /  ENTER THE THRESHOLD';
  if(s.stage==='call')return 'LAST PARADE  /  RESERVES INBOUND FROM THE '+(s.side>0?'EAST':'WEST');
  if(s.stage!=='standby')return 'LAST PARADE  /  '+(s.stage==='first'?'GUARD':'RESERVES')+' REMAINING   '+guards317().length;
  return player.x<102?'EXECUTIVE ACCESS  /  CROSS THE NARROWS':'LAST PARADE  /  CLEAR THE SQUARE';
 }
 if(f9.hall?.noticed&&f9.last==='entry')return 'TURN BACK  /  POSTING ORDER REQUIRED';
 if(!s.appeal&&!s.signal)return 'PROVE YOU ARE ALIVE  /  GRIEVANCES + LISTENING  /  EITHER ORDER';
 if(!s.appeal)return 'GRIEVANCES  /  APPEAL YOUR DEATH AT THE TICKET MACHINE';
 if(!s.signal)return 'LISTENING STATION  /  TRANSMIT PROOF OF LIFE';
 return 'CENTRAL REGISTRY  /  COLLECT YOUR A7 POSTING ORDER';
}
function target317(){
 const s=f9.duty;
 if(!f9.seen.has('view'))return [-20,-1];
 if(f9.order){
  if(s.stage==='clear')return counters317.threshold.goal;
  if(s.stage==='standby')return [154,-5];
  if(s.stage==='call')return [168+12*s.side,-5];
  const e=guards317().sort((a,b)=>distance317(a)-distance317(b))[0];
  if(!e)return [168,-5];
  // Keep the path tree stable while the last guards move. Exact positions
  // are marked separately, including defenders on either firing balcony.
  return e.home.z===-27?[168,-27]:e.home.z===17?[168,17]:[168,-5];
 }
 if(!s.appeal&&(s.signal||player.x<20))return counters317.appeal.goal;
 if(!s.signal)return counters317.signal.goal;
 if(!f9.announced)return [53,21];
 return counters317.order.goal;
}
function distance317(e){return Math.hypot(e.x-player.x,e.z-player.z);}
function markers317(ctx,X,Z,full){
 const s=f9.duty;if(!s)return;
 ctx.save();
 function mark(x,z,color,r){
  ctx.beginPath();ctx.arc(X(x),Z(z),r,0,Math.PI*2);
  ctx.strokeStyle='#101219';ctx.lineWidth=2;ctx.fillStyle=color;ctx.fill();ctx.stroke();
 }
 for(const id of ['appeal','signal','burn']){
  const c=counters317[id];
  if(!filed317(id)&&!f9.order)mark(...c.goal,id==='burn'?'#b792ff':'#ffcf57',full?6:4);
 }
 for(const p of gameplayPickups)if(!p.taken&&p.type==='health_small'&&f9.seen.has(room9(p.x,p.z)?.id)){
  const x=X(p.x),z=Z(p.z);ctx.fillStyle='#60ffb1';ctx.fillRect(x-4,z-1,8,2);ctx.fillRect(x-1,z-4,2,8);
 }
 if(s.stage==='call')for(const [,x,z] of reserveSites317(s.side)){
  mark(x,z,'#ff8c29',full?8:6);mark(x,z,'#341913',full?4:3);
 }
 for(const e of enemies)if(e.alive&&e.post317){
  const guard=e.post317.group==='parade'&&s.stage!=='standby';
  if(guard||e.combatState==='engage'&&distance317(e)<24)mark(e.x,e.z,'#ff5341',guard?5:3.5);
 }
 ctx.restore();
}
function checkpoint9(x,z,yaw){
 if(hp<=0||missionDone||!f9.duty)return;
 const s=f9.duty;
 // Save a plain snapshot, with no live AI, texture or projectile references.
 f9.checkpoint={x,z,yaw,kit:b1Inventory(),order:f9.order,visited:[...f9.seen],clock:f9.clock,
  duty:{...s},score,kills,effects:{...activeEffects},noticed:f9.hall.noticed,
  supplies:gameplayPickups.map(p=>({...p})),
  detail:enemies.map(e=>({kind:e.kind,x:e.x,z:e.z,hp:e.hp,maxHp:e.maxHp,alive:e.alive,
   facing:e.facing,home:{...e.home},group:e.post317.group,reserve:e.post317.reserve}))};
}
function restore317(cp){
 f9.clock=cp.clock;f9.duty={...cp.duty};f9.hall.noticed=cp.noticed;
 score=cp.score;kills=cp.kills;Object.assign(activeEffects,cp.effects);
 gameplayPickups.splice(0,gameplayPickups.length,...cp.supplies.map(p=>({...p})));
 enemies.length=0;
 for(const a of cp.detail){
  const e=soldier317(a.group,a.kind,a.home.x,a.home.z,a.reserve);
  Object.assign(e,{x:a.x,z:a.z,hp:a.hp,maxHp:a.maxHp,alive:a.alive,facing:a.facing,
   y:height9(a.x,a.z)+1.08,ready317:1.1,dropRolled:!a.alive});
 }
 f9.route=null;
 refreshSigns317();
}
function onArrival9(r){
 if(!r||r.id===f9.last)return;
 f9.last=r.id;
 if(r.id==='entry'&&f9.order&&f9.duty.stage==='standby'&&!f9.seen.has('exit'))checkpoint9(107,-5,Math.PI/2);
 if(f9.seen.has(r.id))return;
 f9.seen.add(r.id);
 if(r.id==='lobby')hudToast('PERSONNEL RECORD   /   DECEASED','Report to Grievances and Listening to dispute this finding.','standard',4);
 if(r.id==='view'){
  checkpoint9(-20,-1,Math.PI/2);
  hudToast('PROOF OF LIFE','South to Grievances. North of Command for Listening. Use M for the plan.','standard',4);
 }
 if(r.id==='hub'){
  checkpoint9(44,0,Math.PI/2);
  hudToast('STRATEGIC COMMAND','Listening Station to the north. Central Registry to the south.','standard',3.6);
 }
 if(r.id==='appeals')hudToast('GRIEVANCES','Use the ticket machine. The reserve roster is next door in Final Disposition.','standard',4);
 if(r.id==='radio')hudToast('LISTENING STATION','Transmit your voiceprint at the receiver bank.','standard',3);
 if(r.id==='exit'&&f9.duty.stage==='standby'){
  checkpoint9(145,-5,Math.PI/2);
  hudToast('LAST PARADE   /   CHECKPOINT',f9.duty.burn?'Reserve roster destroyed. Clear the first detail.':'Clear the square and the balconies. Expect reserves.','standard',4);
 }
 if(r.zone==='vault'&&!f9.announced){f9.announced=true;hudToast('THE ETERNAL ARCHIVES','Central Registry is on the south gallery.','standard',3.3);}
}
function unlock9(){
 f9.order=true;f9.hall.phase=0;f9.route=null;
}
