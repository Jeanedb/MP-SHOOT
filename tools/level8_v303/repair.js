// Normalize new room metadata before the existing startLevel8 copy for shared AI/lightmaps.
for(const r of F8_ROOMS294){
 if(r[0]==='Transfer vestibule')r[5]=24;
 if(r[0]==='North reinforcement')r[7]='reinforcementDeck303';
}
F8_BLAST298.add('intake');
function f8CellBacking303(){
 // An adjacent room is not exterior shell: every fitted cell needs its own back.
 for(const c of F8_CELLS301){
  const first=objects.length;
  f8Wall294('h',Z297(c.back),X297(c.lo),X297(c.hi),0,3.8);
  for(const o of objects.slice(first)){o.t=f8Art301().brass;o.tint=F8_FINISH301.brass;o.fp112Material=0;o.cellBacking303=c.id;o.impactMaterial154='metal';}
  // Retain the panelled exterior. Seams now have continuous metal behind them.
  const a=f8Art301(),x0=X297(c.lo),x1=X297(c.hi),z=Z297(c.back)-c.sign*.17;
  for(let x=x0+.17;x<x1-.17;x+=1.18){
   const end=Math.min(x1-.17,x+1.14);
   f8Box301((x+end)/2,1.9,z,end-x,3.8,.045,a.brass,F8_FINISH301.brass,false,.30,'cell-exterior303');
  }
  for(const y of [.16,3.76])f8Box301((x0+x1)/2,y,z,x1-x0,.065,.065,a.plain,F8_FINISH301.gold,false,.22,'cell-exterior-trim303');
 }
}
function f8StaticBlocked303(x,z,r=.32){
 const g=f8Floor295(x,z);
 return objects.some(o=>o.solid&&o.y-o.sy/2<g+1.85&&o.y+o.sy/2>g+.12&&colliderContains(o,x,z,r));
}
function f8DoorReserve303(x,z,r=.3){
 return Object.values(f6.gates).some(d=>{const v=!!d.rot,w=d.openingWidth/2+.35;return Math.abs(x-d.x)<(v?.9:w)+r&&Math.abs(z-d.z)<(v?w:.9)+r;});
}
function f8Paper303(){
 if(f8Paper303.cache)return f8Paper303.cache;
 const c=document.createElement('canvas');c.width=256;c.height=256;
 const q=c.getContext('2d');q.fillStyle='#d4ceb3';q.fillRect(0,0,256,256);
 q.strokeStyle='#797e65';q.lineWidth=2;q.strokeRect(12,12,232,232);
 q.fillStyle='#253c35';q.font='bold 15px monospace';q.fillText('MOVEMENT REQUEST',23,38);
 q.font='11px monospace';q.fillText('FORM 08-B / COPY 4 OF 9',23,58);
 q.strokeStyle='#5d6d5d';q.lineWidth=1;for(let y=81;y<202;y+=19){q.beginPath();q.moveTo(23,y);q.lineTo(y%3?221:180,y);q.stroke();}
 q.strokeStyle='#914239';q.lineWidth=3;q.strokeRect(128,203,99,27);q.fillStyle='#914239';q.font='bold 14px monospace';q.fillText('RETURNED',135,222);
 return f8Paper303.cache=f6Readable257(c);
}
function f8ReorientStatus303(){
 const p=f6.controls.status,screen=p.screen,ox=screen.x,oz=screen.z,nx=-48.8,nz=-8.72;
 for(const o of objects.filter(o=>o.terminalOwner303==='status')){
  o.x=nx-(o.x-ox);o.z=nz-(o.z-oz);o.rot=(o.rot||0)+Math.PI;
  if(o.solid)o.collisionRot=o.rot;
 }
 p.x=nx;p.z=nz+.95;p.label='FACILITY DIRECTORY / ENTRY CONDITIONS';
 p.reception303=true;
}
const useBefore303=f8Use294;
f8Use294=p=>{
 if(p.id==='f8_status'){
  f8Line296('RECEPTION / MOVEMENT CONTROL','North Personnel holds the movement warrant. Thermal Works controls command pressure. Both are required for Inner Command. Your attendance is compulsory; your welcome is not.',9);
  sEnvSwitch();return;
 }
 return useBefore303(p);
};
function f8PickupClear303(p,x,z){
 const r=f8Room294(x,z),g=f8Floor295(x,z);
 return r&&!f8HoleKind298(r[7])&&Math.abs(g-f8Floor295(p.x,p.z))<.08&&!f8StaticBlocked303(x,z,.40)&&!f8DoorReserve303(x,z,.25);
}
function f8Finish303(){
 const paper=f6Assets256().paper;
 f8.paperCount303=0;
 for(const o of objects){
  if(o.t!==paper)continue;
  o.t=f8Paper303();o.fp112Material=0;o.tint=[.96,.94,.83,1];f8.paperCount303++;
  if(o.sy<=.3&&!o.solid){
   o.sx=Math.min(o.sx,.65);o.sz=Math.min(o.sz,.85);o.sy=Math.min(o.sy,.045);
   const supports=objects.filter(b=>b!==o&&b.solid&&b.sy<2&&Math.abs(o.x-b.x)<b.sx/2&&Math.abs(o.z-b.z)<b.sz/2&&b.y+b.sy/2<=o.y+.12&&b.y+b.sy/2>o.y-.5);
   if(supports.length)o.y=Math.max(...supports.map(b=>b.y+b.sy/2))+o.sy/2+.006;
  }
 }
 f8ReconcileSupplies303();
 f8.cleanup303={legacyFurniture:f8.legacyPlaced303.length,papers:f8.paperCount303,relocatedSupplies:f8.pickupMoves303.length};
}

function f8ReconcileSupplies303(){
 // Move only obstructed authored supplies/IDs, preserving their room and safe elevation.
 f8.pickupMoves303=[];
 for(const p of [...gameplayPickups,...ndi20s]){
  if(!f8StaticBlocked303(p.x,p.z,.30))continue;
  const room=f8Room294(p.x,p.z),origin={x:p.x,z:p.z};let goal=null;
  for(let radius=.8;radius<=4.8&&!goal;radius+=.4)for(let i=0;i<16;i++){
   const a=i*Math.PI/8,x=origin.x+Math.cos(a)*radius,z=origin.z+Math.sin(a)*radius;
   if(f8Room294(x,z)!==room||!f8PickupClear303(p,x,z))continue;
   if([...gameplayPickups,...ndi20s].some(q=>q!==p&&Math.hypot(q.x-x,q.z-z)<.55))continue;
   goal={x,z};break;
  }
  if(goal){p.x=goal.x;p.z=goal.z;if(p.type)delete p.y;else p.y=f8Floor295(p.x,p.z)+.12;f8.pickupMoves303.push({id:p.tag||p.id,from:origin,to:goal});}
 }
}
const retryBefore303=f8Retry294;
f8Retry294=()=>{retryBefore303();if(activeLevel===8&&f8)f8ReconcileSupplies303();};
