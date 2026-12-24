// Continue uses the same browser slot and loadout schema as Floors 1–8.
// Keep the entry loadout for replays. Practice never updates that slot.
const inferredBefore318=inferredFloor191;
inferredFloor191=()=>campaign.levels.floor9?.completed?10:campaign.levels.floor8?.completed?9:inferredBefore318();
const startBefore318=startCampaignFloor191;
startCampaignFloor191=n=>{
 if(n!==9&&n!==10)return startBefore318(n);
 if(alphaSavedCampaign308){campaign=alphaSavedCampaign308;alphaSavedCampaign308=null;}
 alphaPractice308=false;alphaSessionStarted308=Date.now();
 document.getElementById('devLoadoutToggle').checked=false;
 startLevel9(campaignEntryLoadout(n),false,n===10);
};
function save318(floor){
 if(alphaPractice308||f9.developer)return;
 const data=campaignLevel('floor'+floor);
 data.completed=true;data.completedAt=Date.now();data.bestScore=Math.max(score,data.bestScore||0);
 data.exitLoadout=cleanExitLoadout(b1Inventory());
 campaign.resumeFloor=10;
 writeCampaign();
}
function startLevel10(kit,dev=true){startLevel9(kit,dev,true);}
const roster318={
 rotunda:[['charger',7,-6],['shooter',17,6],['flanker',12,10]],
 admin:[['shooter',15,-44],['flanker',4,-49],['shield',10,-52],['shooter',15,-50]],
 discipline:[['charger',11,43],['tank',8,52],['flanker',14,51],['grenadier',19,57]],
 strategy:[['shooter',51,-6],['shield',59,6],['flanker',63,-6],['commander',68,6],['shooter',70,-12]]
};
function deploy318(){
 f9.arrival=0;f9.announced=true;f9.duty={stage:'ready',mask:0};f9.boards=[];
 f9.last='reception';f9.seen.add(f9.last);
 Object.assign(player,{x:-46,z:0,y:1.62,yaw:Math.PI/2,pitch:0});
 currentObjective=()=> '10  //  '+objective318();
 for(const [group,list] of Object.entries(roster318))for(const spec of list)soldier317(group,...spec);
 const kit={
  health_large:[[-43,0],[16,-58],[19,40],[69,10],[81,-1],[101,-12],[128,10]],
  health_small:[[-1,-5],[17,8],[6,-44],[6,42],[65,-11],[85,-1],[101,12],[128,-10]],
  b1_armour:[[-39,0],[-3,-38],[12,60],[61,10],[84,1],[131,0]],
  weapon_c8:[[-36,0]],weapon_shotgun:[[-32,1]],
  ammo_smg:[[-34,0],[-1,3],[6,-38],[14,-48],[10,39],[14,53],[51,6],[69,2],[80,0],[85,0],[99,5],[113,-12],[113,12],[130,-6]],
  b1_shells:[[-30,1],[5,3],[3,-46],[20,51],[57,9],[82,0],[101,-5],[123,12]],
  ammo_9mm:[[-30,-1],[22,-1],[6,55],[65,7],[88,-1],[125,-12]],
  ammo_762:[[8,-51],[13,40],[79,1],[87,1],[110,12]],
  ammo_lidar:[[4,10],[78,-1],[130,6]],ammo_rocket:[[50,1],[88,1],[110,-12]]
 };
 for(const [type,sites] of Object.entries(kit)){
  const need=({ammo_762:'lmg',ammo_lidar:'lidar',ammo_rocket:'launcher'})[type];
  if(need&&!ownedWeapons.has(need)||type==='weapon_shotgun'&&ownedWeapons.has('shotgun'))continue;
  for(const [x,z] of sites)addGameplayPickup(type,x,z,{authored:true,tag:'CO_'+x+'_'+z,respawn:type==='ammo_smg'&&x>94?21:0});
 }
 resetBoss318();checkpoint9(-46,0,Math.PI/2);
}
function local318(e,d){
 if(e.post317.group==='office')return f9.duty.stage==='fight';
 if(player.x>76||f9.duty.stage!=='ready')return false;
 const r=room9(player.x,player.z);
 if(!r||r.id==='reception')return false;
 return r.id===e.post317.group||d<19;
}
function count318(){return anchors318.filter(a=>f9.duty.mask&a.bit).length;}
function guards318(a){return enemies.filter(e=>e.alive&&e.post317?.group===a.id);}
function near318(){
 if(missionDone||uiPaused||f9.map||f9.fall)return null;
 if(player.x< -2.1&&player.x> -5&&Math.abs(Math.abs(player.z)-48)<2.5)return 'swap';
 return anchors318.find(a=>Math.hypot(a.x-player.x,a.z-player.z)<3.42);
}
function prompt318(){
 const a=near318();
 if(a==='swap')return 'E  /  TRANSFER TO '+(player.z<0?'DISCIPLINE':'ADMINISTRATION');
 if(a){
  if(a.bit&f9.duty.mask)return 'AUTHORITY REVOKED';
  return guards318(a).length?'CHAIN LOCKED   /   CLEAR THE DETAIL':'E   /   SEVER '+a.name;
 }
 if(player.x>72&&player.x<76&&f9.duty.mask!==7)return 'OFFICE SEALED   /   '+count318()+' OF 3 CHAINS SEVERED';
 if(f9.duty.stage==='fight')return f9.co.phase>1?'SPACE JUMP   ·   SHIFT SPRINT':'WATCH THE FLOOR   ·   SHIFT SPRINT';
 if(f9.last==='ash')return 'STAY BETWEEN THE EMBERS';
 return '';
}
function use318(){
 const a=near318();
 if(a==='swap'){
  Object.assign(player,{x:-1.8,z:-Math.sign(player.z)*48,y:1.62,yaw:Math.PI/2,pitch:0});
  f9.route=null;f9.last=null;sTerminalAccess();return;
 }
 if(!a||f9.duty.mask&a.bit||guards318(a).length)return;
 f9.duty.mask|=a.bit;
 const lock=f9.locks318.find(o=>o.a===a);lock.cut=f9.clock;
 updateLinks318();sTerminalAccess();f9.route=null;
 const all=f9.duty.mask===7;
 hudToast(a.name+'   /   SEVERED',all?'All authority revoked. Proceed east through Operations.':
  ['','CO   /   Who authorized the removal of a load-bearing chain?','CO   /   Corporal, this will be reflected in your appraisal.'][count318()],'standard',4);
 checkpoint9(...(a.bit===1?[10,-53,Math.PI]:a.bit===2?[10,53,0]:[67,-8,Math.PI]));
}
function updateLinks318(){
 for(const o of f9.locks318){
  if(!(f9.duty.mask&o.a.bit))continue;
  const dt=o.cut===undefined?3:f9.clock-o.cut;
  if(!o.changed){
   o.changed=true;o.title.t=label9(o.a.name+'|AUTHORITY REVOKED',3.63,.98,'#94ffcb','#102721');
   o.ring.tint=[.34,.95,.62,1];
  }
  o.link.y=-17*dt*dt;o.link.fpInvisiblePortal=dt>1.83;
 }
}
function restored318(){
 f9.announced=true;updateLinks318();resetBoss318();
}
function objective318(){
 const s=f9.duty;
 if(s.stage==='won')return 'THE CHAIN OF COMMAND IS BROKEN';
 if(s.stage==='fight')return 'DEFEAT THE DETACHMENT COMMANDER';
 if(player.x>76)return 'REPORT TO THE DETACHMENT COMMANDER';
 if(s.mask===7)return 'OFFICE OPEN   /   EAST THROUGH OPERATIONS';
 if(!f9.seen.has('rotunda')&&player.x< -6)return 'REPORT TO CENTRAL COMMAND';
 const a=anchors318.find(q=>q.id===f9.last);
 if(a&&!(s.mask&a.bit)){
  const n=guards318(a).length;
  return a.name+'   /   '+(n?'CLEAR THE DETAIL   '+n:'SEVER THE CHAIN   /   E');
 }
 return 'SEVER THREE CHAINS   /   ANY ORDER   '+count318()+' OF 3';
}
function target318(){
 if(f9.duty.stage==='fight')return [111,0];
 if(f9.duty.mask===7)return [100,0];
 if(!f9.seen.has('rotunda')&&player.x< -6)return [10,0];
 const wing=({registry:'admin',march:'strategy',ash:'discipline'})[f9.last]||f9.last;
 const needed=anchors318.filter(a=>!(f9.duty.mask&a.bit)),a=needed.find(a=>a.id===wing)||needed[0];
 return a.bit===1?[10,-54]:a.bit===2?[10,54]:[68,-8];
}
function marks318(q,X,Z,full){
 const dot=(x,z,c,r)=>{q.beginPath();q.arc(X(x),Z(z),r,0,TAU312);q.fillStyle=c;q.fill();q.strokeStyle='#100f17';q.stroke();};
 for(const a of anchors318)dot(a.x,a.z,f9.duty.mask&a.bit?'#6ef9a8':'#ffcf57',6);
 for(const z of [-48,48])dot(-4,z,'#cc86ff',5);
 for(const e of enemies)if(e.alive&&(e.co318||f9.last===e.post317.group||distance317(e)<19))dot(e.x,e.z,'#ff4f44',e.co318?7:3.6);
}
function tick318(r,dt){
 if(f9.last!==r.id){
  f9.last=r.id;f9.route=null;
  if(!f9.seen.has(r.id)){
   f9.seen.add(r.id);
   if(r.id==='approach')hudToast('THE CHAIN OF COMMAND','Sever three chains. Clear each detail and use E at its seal.','standard',4.7);
   if(r.id==='rotunda'){checkpoint9(-3,0,Math.PI/2);hudToast('CENTRAL COMMAND','North to Administration. South to Discipline. East to Operations.','standard',4);}
   if(r.id==='ash')hudToast('DISCIPLINE','Your footing is a matter of faith. Follow the ash.','standard',3);
   if(r.id==='duty')hudToast('FINAL POSTING','Resupply before your appointment. The office seals behind you.','standard',4);
  }
 }
 updateLinks318();
 if(f9.duty.stage==='ready'&&f9.duty.mask===7){
  if(player.x>89&&player.x<94&&!f9.ready318){
   f9.ready318=true;checkpoint9(89.5,0,Math.PI/2);
   hudToast('CHECKPOINT   /   EXECUTIVE OFFICE','CO   /   You were supposed to go through your chain of command.','standard',3.2);
  }
  if(player.x>=97)startBoss318();
 }
 if(f9.duty.stage==='fight'||f9.duty.stage==='won')bossTick318(dt);
}
function complete318(){
 if(missionDone)return;
 save318(10);missionDone=uiPaused=true;cancelC8Burst();document.exitPointerLock?.();
 meter318.hidden=true;
 const el=document.getElementById('complete');
 el.querySelector('.debriefKicker').textContent='10   /   THE CHAIN OF COMMAND';
 el.querySelector('h1').textContent='COMMAND RELIEVED';
 el.querySelector('.debriefMission').textContent=alphaPractice308||f9.developer?'FLOOR 10   /   PRACTICE COMPLETE':'CAMPAIGN COMPLETE';
 document.getElementById('summary').innerHTML='<div class="debriefStatus"><b>DETACHMENT COMMANDER DEFEATED</b><p>3 chains severed &nbsp; / &nbsp; '+kills+' threats eliminated &nbsp; / &nbsp; '+score+' points</p><p>Ottawa has received your request for recognition.</p></div><div class="debriefQuip">To serve. To protect. To complete the appropriate paperwork.</div>';
 for(const b of el.querySelectorAll('.completeActions button'))b.style.display='none';
 action9('ops9','MAIN MENU',()=>location.reload());
 action9('again10','REPLAY FLOOR 10',()=>startLevel10(f9.entry,f9.developer));
 el.style.display='flex';
}
