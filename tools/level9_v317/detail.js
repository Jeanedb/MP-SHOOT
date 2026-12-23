// Fixed positions are present from the beginning, including the two balconies.
// Each detail has a beat. Soldiers can pursue within it, never across the abyss.
const details317={
 reception:[['charger',-37,6],['shooter',-35,-2],['flanker',-47,-10]],
 queue:[['charger',-20,29],['shooter',-26,31],['flanker',-35,25]],
 causeway:[['shooter',12,-3.6],['charger',10,4],['shield',37,1]],
 service:[['shooter',8,20],['flanker',33,21]],
 command:[['tank',64,4.5],['shooter',62,-7],['flanker',51,11],['commander',67,-4]],
 intelligence:[['charger',58,-27],['shooter',51,-42],['flanker',69,-29],['shield',83,-31]],
 signals:[['shooter',49,-69],['charger',62,-70],['shooter',92,-70],['flanker',86,-65]],
 chair:[['charger',97,2],['shooter',93,-11]],
 stacks:[['shooter',58,40],['charger',84,21],['flanker',73,48],['shooter',84,55],['shield',91,57]],
 parade:[['shooter',168,-27],['shooter',168,17],['tank',174,-5],['charger',161,-10],['grenadier',178,5]]
};
const beats317={
 reception:'lobby guard turn',queue:'appeals disposal',causeway:'post landing',service:'elbow lookout elbow2',
 command:'hub liaison',intelligence:'intel risk comms support brief',signals:'omens radio',
 chair:'exec cross',stacks:'west east north index pit down up aisle left right rise',parade:'court dpN dpS'
};
const supplies317={
 weapon_c8:[[-62,0]],weapon_shotgun:[[-45,-10]],
 health_small:[[-69,0],[-49,6],[-25,27],[-1,23],[39,6],[50,-29],[82,-71],[80,1],[58,50],[75,36.5],[93,18],[143,-7],[155,8],[181,-18]],
 b1_armour:[[-55,0],[-37,30],[64,10],[63,-63],[96,53],[146,-2]],
 ammo_smg:[[-58,0],[-39,8],[-15,27],[5,19],[40,-4],[54,-19],[81,-21],[87,-69],[59,24],[82,57],[99,1],[144,-4],[162,6],[179,-9]],
 ammo_9mm:[[-46,5],[-21,31],[48,6],[89,-18],[94,31],[147,-6]],
 b1_shells:[[-46,-15],[-31,30],[7,-4],[61,-39],[85,-63],[72.5,42],[145,-7.4],[156,-12]],
 ammo_762:[[51,5],[93,54],[144,-2]],ammo_rocket:[[53,-40],[142,-3]],
 ammo_lidar:[[-32,26],[86,18]],nda:[[50,-64]],double_double:[[-36,23.5]],red_beret:[[168,-29]]
};
function soldier317(group,kind,x,z,reserve=false){
 const e=spawn(kind,x,z);
 // The stock furniture fallback assumes horizontal floors. These coordinates
 // have already been checked against the active deck at this elevation.
 const cell=room9(x,z).id;
 const territory=['post','landing','omens','radio','dpN','dpS','court'].includes(cell)?[cell]:beats317[group].split(' ');
 Object.assign(e,{x,z,y:height9(x,z)+1.08,home:{x,z},facing:Math.atan2(player.x-x,z-player.z),
  encounterTag:'floor9_'+group,post317:{group,territory,reserve},ready317:reserve?.92:.4});
 return e;
}
function deploy317(){
 f9.duty={appeal:false,signal:false,burn:false,stage:'standby',timer:0};
 for(const [group,list] of Object.entries(details317))for(const spec of list)soldier317(group,...spec);
 for(const [type,list] of Object.entries(supplies317)){
  if(['ammo_762','ammo_lidar','ammo_rocket'].includes(type)&&
    !ownedWeapons.has(({ammo_762:'lmg',ammo_lidar:'lidar',ammo_rocket:'launcher'})[type]))continue;
  if(type==='weapon_shotgun'&&ownedWeapons.has('shotgun'))continue;
  for(const [x,z] of list)addGameplayPickup(type,x,z,{authored:true,tag:'HQ09_'+x+'_'+z});
 }
 refreshSigns317();
}
function stand317(e,x,z){
 const r=room9(x,z);
 if(!r||!e.post317.territory.includes(r.id))return false;
 // Leave a margin at the exposed ends of bridges and the parapets.
 if(!r.roof&&(x<r.x+.42||x>r.X-.42||z<r.z+.42||z>r.Z-.42))return false;
 return Math.abs(r.height(x,z)-height9(e.x,e.z))<.28;
}
const blockBefore317=enemyBlocked;
enemyBlocked=(x,z,r=.38,self=null)=>{
 if(activeLevel===9&&self?.post317&&!stand317(self,x,z))return true;
 return blockBefore317(x,z,r,self);
};
// Avoid a whole-level path search for each moving shooter target. Use the
// normal movement and sliding code on clear paths, and local detours in cover.
function lane317(e,x,z,X,Z){
 const n=Math.max(1,Math.ceil(Math.hypot(X-x,Z-z)/.46));
 for(let i=1;i<=n;i++){
  const a=x+(X-x)*i/n,b=z+(Z-z)*i/n;
  if(!stand317(e,a,b)||blocked(a,b,.34))return false;
 }
 return true;
}
function steer317(e,x,z){
 const d=Math.hypot(x-e.x,z-e.z),l=Math.min(1,3.5/(d||1));
 const a=e.x+(x-e.x)*l,b=e.z+(z-e.z)*l;
 if(lane317(e,e.x,e.z,a,b))return [a,b];
 // Probe both sides of desks and pillars. Retain the turn direction until
 // the line clears so that an attacker does not oscillate in a doorway.
 const theta=Math.atan2(z-e.z,x-e.x),side=e.turn317||1;
 for(const dist of [2.1,.84,.32])for(const t of [.44,.87,1.26,1.57,2.03])for(const dir of [side,-side]){
  const u=e.x+Math.cos(theta+t*dir)*dist,v=e.z+Math.sin(theta+t*dir)*dist;
  if(lane317(e,e.x,e.z,u,v)){e.turn317=dir;return [u,v];}
 }
 return null;
}
const navigateBefore317=enemyNavigate;
enemyNavigate=(e,x,z,dt)=>{
 if(activeLevel!==9||!e.post317)return navigateBefore317(e,x,z,dt);
 if(Math.hypot(x-e.x,z-e.z)<.16)return;
 if(!e.aim317||f9.clock>e.aim317.until||Math.hypot(e.aim317.x-x,e.aim317.z-z)>1.75){
  e.aim317={x,z,until:f9.clock+.27,target:steer317(e,x,z)};
 }
 const t=e.aim317.target;
 if(t&&Math.hypot(t[0]-e.x,t[1]-e.z)>.09)enemyDirectMove(e,...t,dt);
};
const tickBefore317=updateEnemy;
updateEnemy=(e,dt)=>{
 if(activeLevel!==9||!e.post317)return tickBefore317(e,dt);
 if(!e.alive)return;
 const {group}=e.post317,d=Math.hypot(e.x-player.x,e.z-player.z);
 const local=group==='parade'?player.x>=140&&f9.order:
  player.x<108&&d<(e.kind==='shooter'?26:21);
 // No shooting through the folded corridor or across distant outposts.
 if(!local){
  if(e.aware){resetEnemyAttackState(e);e.aware=false;e.combatState='idle';e.last=null;}
  e.state='idle';e.fire=0;e.anim+=dt;e.pain=Math.max(0,e.pain-dt);return;
 }
 if(e.ready317>0){
  e.ready317=Math.max(0,e.ready317-dt);
  e.anim+=dt;return;
 }
 const x=e.x,z=e.z;
 tickBefore317(e,dt);
 // Some attack states and separation pushes bypass enemyDirectMove.
 if(!stand317(e,e.x,e.z)||blocked(e.x,e.z,.28)){e.x=x;e.z=z;}
 e.y=height9(e.x,e.z)+1.08;
};
function guards317(){
 return enemies.filter(e=>e.alive&&e.post317?.group==='parade');
}
function reserveSites317(side){
 return [['shield',168+12*side,-5],['flanker',168+9*side,-14],['shooter',168+12*side,2]];
}
function prepareMarks317(){
 // Three animated warning circles share a single floor mesh.
 const vertices=[],point=(r,a)=>[r*Math.sin(a),0,r*Math.cos(a)];
 for(let i=0;i<40;i++){
  const a=i*Math.PI/20,b=a+.15;
  for(const [l,h] of [[1.09,1.18],[.82,.85],...(i%4===0?[[.55,1.38]]:[])])
   f5Quad207(vertices,point(l,a),point(h,a),point(h,b),point(l,b),[0,1,0]);
 }
 const ring=mesh9(vertices);
 f9.marks317=Array.from({length:3},()=>{
  const o=box9(168,3.04,-5,1,1,1,[1,.32,.025,1],false,1);
  o.mesh=ring;o.f5Moving=true;o.fpInvisiblePortal=true;
  return o;
 });
}
function signal317(s){
 reserveSites317(s.side).forEach(([,x,z],i)=>{
  const o=f9.marks317[i];
  o.fpInvisiblePortal=false;o.x=x;o.z=z;o.rot=f9.clock*1.7;
  o.sx=o.sz=1+.075*Math.sin(8*f9.clock);
 });
}
function parade317(){
 const s=f9.duty;
 if(!f9.order||s.stage==='clear')return;
 if(s.stage==='standby'){
  if(player.x<150&&guards317().length===details317.parade.length)return;
  s.stage='first';
  hudToast('LAST PARADE','Clear the square. Check both firing balconies.','standard',4);
 }
 if(s.stage==='call'){
  // A sprint across the square can overtake the warning. Relocate once
  // and show the new marks before the squad arrives.
  const sites=reserveSites317(s.side);
  if(f9.clock>=s.timer&&!s.shifted&&sites.some(([,x,z])=>Math.hypot(x-player.x,z-player.z)<5)){
   s.side=-s.side;s.shifted=true;s.timer=f9.clock+1.25;
  }
  if(f9.clock<s.timer){signal317(s);return;}
  for(const o of f9.marks317)o.fpInvisiblePortal=true;
  for(const spec of sites)soldier317('parade',...spec,true);
  s.stage='second';f9.route=null;
  hudToast('RELIEF DETAIL','Three more names on the roll.','standard',2.8);
  return;
 }
 if(guards317().length)return;
 if(s.stage==='first'&&!s.burn){
  s.stage='call';s.timer=f9.clock+3.25;s.side=player.x<168?1:-1;signal317(s);
  tone(220,.65,'sawtooth',.04,230);
  hudToast('RESERVES INBOUND','Reinforcements on the parade square. Take cover.','standard',3);
  return;
 }
 s.stage='clear';f9.route=null;
 sTerminalAccess();
 hudToast('PARADE DISMISSED',s.burn?'No reserves. Somebody lost the paperwork.':'The Threshold is open.','standard',4);
 checkpoint9(183,-5,Math.PI/2);
}
