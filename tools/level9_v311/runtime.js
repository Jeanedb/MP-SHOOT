// Keep the alpha's save format. In this build a completed Floor 8 can
// continue into the walkthrough. Stage 1 never records a Floor 9 victory.
const beforeGround9=groundHeight,beforeRoom9=fp115Room,beforeWalk9=navWalkable,beforeNear9=nearbyCollision,beforeRay9=rayBox;
groundHeight=(x,z)=>activeLevel===9||building9?height9(x,z):beforeGround9(x,z);
fp115Room=(x,z)=>{
 if(activeLevel!==9)return beforeRoom9(x,z);
 const r=room9(x,z);return r?[r.name,r.x,r.z,r.X,r.Z,r.zone,r.name]:null;
};
navWalkable=(x,z,...args)=>activeLevel===9&&!room9(x,z)?false:beforeWalk9(x,z,...args);
nearbyCollision=(x,z,r=.3)=>{
 const a=beforeNear9(x,z,r);
 return activeLevel===9?a.filter(o=>!o.floor9&&!o.open9&&(o.guard9||bodyOverlap279(o,x,z))):a;
};
rayBox=(ox,oy,oz,dx,dy,dz,o)=>{
 if(activeLevel===9){
  if(o.open9)return null;
  if(o.floor9)return f8FoundationRay304(ox,oy,oz,dx,dy,dz,{...o,foundation304:o.floor9});
 }
 return beforeRay9(ox,oy,oz,dx,dy,dz,o);
};
const beforeStep9=playerStep277;
playerStep277=(ax,az,x,z)=>{
 if(activeLevel!==9)return beforeStep9(ax,az,x,z);
 if(room9(x,z))return terrainStepOK(ax,az,x,z);
 return x>-7&&x< -3&&z< -4&&az>=-4;
};
const beforeFog9=updateFog;
updateFog=()=>{if(activeLevel!==9)return beforeFog9();};
function light9(){
 const N=256,bounds=[-66,-65,300,140],px=new Uint8Array(N*N*4);
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const x=bounds[0]+(i+.5)*bounds[2]/N,z=bounds[1]+(j+.5)*bounds[3]/N,r=room9(x,z);
  let rgb=!r||r.zone==='air'?[.88,.56,.45]:r.zone==='vault'?[.55,.51,.41]:r.zone==='end'?[.71,.48,.72]:[.54,.62,.66];
  if(r?.zone==='exec')rgb=[.75,.61,.47];
  for(const [a,b,d,R,G,B] of f9.pools){
   const s=1-((x-a)**2+(z-b)**2)/(d*d);
   if(s>0){rgb[0]+=s*s*R;rgb[1]+=s*s*G;rgb[2]+=s*s*B;}
  }
  const k=(j*N+i)*4;px.set([...rgb.map(q=>Math.min(255,q*255)),255],k);
 }
 if(fp115LightTexture)gl.deleteTexture(fp115LightTexture);
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,px);
 for(const [k,v]of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 fp115LightTexture=t;fp115Stats={floor:9,bounds,fixtures:f9.pools.length};f6.lightTextures257=[t];
}
const beforePrep9=fp115Prepare;
fp115Prepare=()=>{
 if(activeLevel!==9)return beforePrep9();
 if(f6.prepared)return;f6.prepared=true;light9();
 // Keep the archive interior in a separate set of batches so the distant
 // exterior reads as the little annex. Both entrances are conventional.
 const all=objects.slice();
 try{
  for(const group of ['landscape','building','vault']){
   objects.splice(0,objects.length,...all.filter(o=>o.group9===group));
   const first=mechanicalRenderBatches.length;
   f8Batch297(52);
   for(const o of mechanicalRenderBatches.slice(first))o.group9=group;
  }
 }finally{objects.splice(0,objects.length,...all);}
};
const beforeDraw9=renderObj;
renderObj=(o,vp)=>{
 if(activeLevel===9){
  if(o.group9==='vault'&&!f9.seeVault)return;
  if(o.group9==='landscape'&&f9.enclosed)return;
 }
 return beforeDraw9(o,vp);
};
const beforeRender9=render;
render=()=>{
 if(activeLevel===9){
  const r=room9(player.x,player.z);
  f9.enclosed=r?.id==='transfer'||r?.id==='guard';
  f9.seeVault=r?.zone==='vault'||['annex','hub','cross','exec','liaison','brief','entry'].includes(r?.id);
 }
 return beforeRender9();
};
function build9(){
 f6.lift={mode:'idle',parts:[],doors:[]};
 f9.outsideBuild=true;landscape9();f9.outsideBuild=false;
 structure9();landmarks9();
}
function startLevel9(entry=null,developer=true){
 const kit=cleanExitLoadout(entry)||alphaLoadout308(9);
 if(f9?.sky)gl.deleteTexture(f9.sky.t);
 sgtDisposeFx300();f8=null;f7=null;
 f9={developer,entry:kit,order:false,clock:0,map:false,arrival:.63,fall:null,checkpoint:null,pools:[],seen:new Set(),vaultBuild:false};
 const prior=f6Build256,record=recordEntry191;
 building9=true;
 try{
  f6Build256=build9;recordEntry191=()=>{};
  startBefore7276(kit,developer);
 }finally{f6Build256=prior;recordEntry191=record;building9=false;}
 activeLevel=9;v14TestState.phase='floor9';navigationBounds={minX:-65,minZ:-49,maxX:221,maxZ:62};
 Object.assign(player,{x:-60,z:0,y:5.12,yaw:Math.PI/2,pitch:0});
 for(const id of ['f8Status294','f8Map294','f7PA276','f7Map276','f7Encounter289','bossHud'])document.getElementById(id)?.style.setProperty('display','none');
 currentObjective=()=> '09  //  '+objective9();
 updateMissionFlow=()=>{};maybeBoss=()=>{};
 failureRestartBtnEl.textContent='RETRY CHECKPOINT';
 document.getElementById('objectiveStrip').classList.add('floor9');
 f9.last='transfer';f9.seen.add('transfer');checkpoint9(-60,0,Math.PI/2);
 updatePresentationHud();drawMap();alphaRefresh308();
}
function objective9(){
 if(f9.order)return player.x<102?'EXECUTIVE ACCESS  /  FOLLOW THE CORRIDOR':'CROSS LAST PARADE  /  REACH THE THRESHOLD';
 if(!f9.seen.has('view'))return 'RECEPTION  /  REACH THE OBSERVATION GALLERY';
 if(!f9.seen.has('hub'))return 'CROSS THE CAUSEWAY  /  STRATEGIC COMMAND';
 if(!f9.announced)return 'FIND RECORDS RETENTION  /  ANNEX A7';
 return 'ARCHIVES A7  /  COLLECT YOUR POSTING ORDER';
}
function checkpoint9(x,z,yaw){
 f9.checkpoint={x,z,yaw,kit:b1Inventory(),order:f9.order,visited:[...f9.seen]};
}
function onArrival9(r){
 if(!r||r.id===f9.last)return;
 f9.last=r.id;
 if(f9.seen.has(r.id))return;
 f9.seen.add(r.id);
 if(r.id==='view')checkpoint9(-20,-1,Math.PI/2);
 if(r.id==='hub')checkpoint9(44,0,Math.PI/2);
 if(r.id==='entry')checkpoint9(107,-5,Math.PI/2);
 if(r.id==='exit')checkpoint9(145,-5,Math.PI/2);
 if(r.id==='annex'||r.id==='exec'||r.id==='hub'||r.id==='court'||r.id==='intel'||r.id==='gate')
  hudToast(r.name.toUpperCase(),r.id==='hub'?'Records Retention A7 is through the south door.':'','standard',2.7);
 if(r.zone==='vault'&&!f9.announced){f9.announced=true;hudToast('THE ETERNAL ARCHIVES','Central Registry is on the south gallery.','standard',3.3);}
}
function unlock9(){
 f9.order=true;f9.barrier.open9=true;f9.barrier.solid=false;f9.barrier.fpInvisiblePortal=f9.seal.fpInvisiblePortal=true;
 buildFurnishedCollisionIndex();
}
function prompt9(){
 if(f9.fall||f9.arrival>0)return '';
 if(Math.hypot(player.x-77,player.z-58)<2.6)return f9.order?'POSTING ORDER ISSUED':'E  /  COLLECT POSTING ORDER';
 if(Math.hypot(player.x-214,player.z+5)<2.8&&f9.order)return 'E  /  ENTER THE THRESHOLD';
 if(!f9.order&&Math.hypot(player.x-102,player.z+5)<3)return 'LOCKED  /  VISIT CENTRAL REGISTRY';
 return '';
}
const beforeInteract9=interact;
interact=()=>{
 if(activeLevel!==9)return beforeInteract9();
 if(uiPaused||f9.map||missionDone||f9.fall)return;
 if(!prompt9().startsWith('E '))return;
 if(!f9.order){
  unlock9();sTerminalAccess();checkpoint9(79,56,Math.PI/2);
  hudToast('REASSIGNMENT APPROVED','Executive Access is open. Use the north gallery return.','standard',4);
 }else finish9();
};
function finish9(){
 missionDone=uiPaused=true;cancelC8Burst();document.exitPointerLock?.();
 const el=document.getElementById('complete');
 el.querySelector('.debriefKicker').textContent='09 / BEYOND JURISDICTION';
 el.querySelector('h1').textContent='THE THRESHOLD';
 el.querySelector('.debriefMission').textContent='END OF ARCHITECTURE PREVIEW';
 document.getElementById('summary').innerHTML='<div class="debriefStatus"><b>VOLUNTARY TRANSFER RECORDED</b><p>Command has received your posting order. Physical reality beyond this point is pending approval.</p></div><div class="debriefQuip">Stage 1 ends here. Campaign progress is unchanged.</div>';
 for(const b of el.querySelectorAll('.completeActions button'))b.style.display='none';
 action9('again9','EXPLORE AGAIN',()=>startLevel9(f9.entry,f9.developer));
 action9('ops9','MAIN MENU',()=>location.reload());
 el.style.display='flex';
}
function action9(id,label,fn){
 const panel=document.querySelector('#complete .completeActions');
 let b=document.getElementById(id);
 if(!b){b=document.createElement('button');b.id=id;b.className='retroButton';panel.prepend(b);}
 b.textContent=label;b.onclick=fn;b.style.display='';return b;
}
const finishBefore9=f8Finish294;
f8Finish294=()=>{
 const done=missionDone;finishBefore9();
 if(!done&&missionDone){
  const kit=b1Inventory(),dev=f8.developer;
  action9('chute9','CONTINUE TO FLOOR 9  ·  PREVIEW',()=>startLevel9(kit,dev)).classList.add('primary');
 }
};
const beforeRefresh9=alphaRefresh308;
alphaRefresh308=()=>{
 beforeRefresh9();
 if(!alphaPractice308&&campaign.levels.floor8?.completed&&campaign.resumeFloor===8){
  const btn=document.getElementById('continueBtn191');
  btn.textContent='CONTINUE  ·  09 PREVIEW';btn.onclick=()=>startLevel9(campaignEntryLoadout(9),false);
  document.getElementById('continueHint191').textContent='Beyond Jurisdiction · from the transfer chute';
 }
 if(uiGameStarted&&activeLevel===9)document.getElementById('alphaMode308').textContent='V311   /   09 ARCHITECTURE PREVIEW   ·   NO SAVE';
};
const restartBefore9=restartCurrentMission,retryBefore9=failureRestartBtnEl.onclick;
restartCurrentMission=()=>activeLevel===9?startLevel9(f9.entry,f9.developer):restartBefore9();
restartBtnEl.onclick=restartCurrentMission;
failureRestartBtnEl.onclick=()=>{
 if(activeLevel!==9)return retryBefore9();
 const cp=f9.checkpoint;
 startLevel9(f9.entry,f9.developer);
 f9.arrival=0;f9.seen=new Set(cp.visited);f9.checkpoint=cp;
 f9.announced=[...f9.seen].some(id=>plan311.index[id].zone==='vault');
 if(cp.order)unlock9();
 applyB1Inventory(cp.kit,true);Object.assign(player,{x:cp.x,z:cp.z,yaw:cp.yaw,pitch:0,y:height9(cp.x,cp.z)+1.62});
 f9.last=room9(cp.x,cp.z).id;updatePresentationHud();drawMap();
};
const updateBefore9=update;
update=dt=>{
 if(activeLevel!==9)return updateBefore9(dt);
 if(uiPaused||missionDone||f9.map)return;
 dt=Math.min(.05,dt);f9.clock+=dt;
 if(f9.arrival>0){
  f9.arrival=Math.max(0,f9.arrival-dt);player.y=1.62+3.5*(1-(1-f9.arrival/.63)**2);
  if(!f9.arrival&&uiVolume>0)noiseBurst(.14,.02,120);
  return;
 }
 if(f9.fall){
  f9.fall.time+=dt;player.y=f9.fall.y-19*f9.fall.time**2;
  if(f9.fall.time>1.16){
   hp=armor=0;missionDone=true;showFailure();
   failureScreen.querySelector('h2').textContent='LAVA CONTACT';
   failureScreen.querySelector('p').textContent='Use the marked crossing or take the service walk.';
  }
  return;
 }
 const y=player.y;updateBefore9(dt);
 const r=room9(player.x,player.z);
 if(!r){f9.fall={y,time:0};player.y=y;cancelC8Burst();for(const k in keys)keys[k]=false;return;}
 onArrival9(r);
 hintEl.textContent=prompt9()||'SHIFT SPRINT   ·   E USE   ·   M MAP';
};
const hudBefore9=updatePresentationHud;
updatePresentationHud=()=>{
 if(building9)return;
 hudBefore9();if(activeLevel!==9)return;
 objEl.textContent=currentObjective();keysEl.textContent=f9.order?'ORDER ISSUED':'ORDER PENDING';
 hintEl.textContent=prompt9()||'SHIFT SPRINT   ·   E USE   ·   M MAP';
 document.querySelector('#mapWrap .legend').textContent='GOLD ROUTE   ·   M FLOOR PLAN';
};
refreshMenu191();

// Draw the actual walkable cells, door spans and a route around the desks,
// ramps and railings. Build each reverse path tree once per objective.
function route9(){
 const goal=f9.order?[214,-5]:!f9.seen.has('view')?[-20,-1]:!f9.seen.has('hub')?[44,0]:!f9.announced?[53,21]:[77,58];
 const [gx,gz]=goal,ox=gx===77?76:gx===214?213:gx,token=ox;
 const key=(x,z)=>(x+68)*150+z+70;
 if(f9.route?.token!==token){
  const reach=new Map(),line=[[ox,gz]],closed=new Set();
  reach.set(key(ox,gz),null);
  for(let i=0;i<line.length;i++){
   const a=line[i],[x,z]=a;
   for(const [X,Z]of [[x+1,z],[x-1,z],[x,z+1],[x,z-1]]){
    const k=key(X,Z);if(reach.has(k)||closed.has(k))continue;
    if(!room9(X,Z)||blocked(X,Z,.33)){closed.add(k);continue;}
    if(Math.abs(height9(x,z)-height9(X,Z))>.51||blocked((x+X)/2,(z+Z)/2,.34))continue;
    reach.set(k,a);line.push([X,Z]);
   }
  }
  f9.route={reach,token};
 }
 const {reach}=f9.route,path=[];let best=Infinity,a;
 const x=Math.round(player.x),z=Math.round(player.z);
 for(let i=x-1;i<=x+1;i++)for(let j=z-1;j<=z+1;j++){
  const d=Math.hypot(player.x-i,player.z-j);
  if(d<best&&reach.has(key(i,j))){best=d;a=[i,j];}
 }
 while(a){path.push(a);a=reach.get(key(...a));}
 return {goal,path};
}
const planPanel9=document.createElement('canvas');
planPanel9.id='plan9';planPanel9.hidden=true;planPanel9.width=1400;planPanel9.height=740;
document.body.append(planPanel9);
function draw9(ctx,w,h,full){
 const s=full?4.56:5.25,X=x=>w/2+s*(x-(full?78:player.x)),Z=z=>h/2+s*(z-(full?4:player.z));
 ctx.save();ctx.fillStyle='#0a141c';ctx.fillRect(0,0,w,h);
 ctx.lineWidth=full?1.4:1;
 for(const r of plan311.cells){
  if(r.zone==='vault'&&!f9.announced)continue;
  ctx.fillStyle=r.rise?'#897342':({air:'#486c73',command:'#8b5f3d',intel:'#32595b',vault:'#524759',end:'#573546',exec:'#785445'}[r.zone]||'#3f5159');
  const b=[X(r.x),Z(r.z),s*(r.X-r.x),s*(r.Z-r.z)];ctx.fillRect(...b);
  ctx.strokeStyle='#9faba9';ctx.strokeRect(...b);
 }
 for(const a of plan311.links){
  if(!f9.announced&&[a.a,a.b].some(id=>plan311.index[id].zone==='vault'))continue;
  ctx.strokeStyle=a.lock&&!f9.order?'#ff734d':'#88ded1';ctx.lineWidth=2.8;
  ctx.beginPath();ctx.moveTo(X(a.vertical?a.p:a.lo),Z(a.vertical?a.lo:a.p));ctx.lineTo(X(a.vertical?a.p:a.hi),Z(a.vertical?a.hi:a.p));ctx.stroke();
 }
 const {goal,path}=route9();
 ctx.strokeStyle='#ffd377';ctx.lineWidth=full?3:2;ctx.beginPath();
 for(const [x,z]of path)ctx.lineTo(X(x),Z(z));ctx.stroke();
 ctx.fillStyle='#ffcf57';ctx.fillRect(X(goal[0])-5,Z(goal[1])-5,10,10);
 ctx.save();ctx.translate(X(player.x),Z(player.z));ctx.rotate(player.yaw);ctx.beginPath();
 ctx.moveTo(0,-10);ctx.lineTo(7,7);ctx.lineTo(0,4);ctx.lineTo(-7,7);ctx.closePath();ctx.fillStyle='#dcfffb';ctx.strokeStyle='#163339';ctx.stroke();ctx.fill();ctx.restore();
 ctx.fillStyle='#f6dda6';ctx.font=full?'bold 23px monospace':'bold 10px monospace';
 if(full){
  ctx.fillText('09   /   BEYOND JURISDICTION',36,44);ctx.font='bold 15px monospace';
  ctx.fillStyle='#ebd296';ctx.fillText(objective9(),36,75);
  ctx.textAlign='right';ctx.fillText('NORTH ↑     M / ESC   CLOSE',1360,44);
  ctx.textAlign='center';
  for(const [x,z,name]of [[-47,-21,'RECEPTION'],[-14,-16,'OBSERVATION'],[10,-13,'CAUSEWAY'],[55,-53,'INTELLIGENCE'],[57,0,'COMMAND'],[74,66,'ETERNAL ARCHIVES'],[100,-21,'CONFERENCE'],[126,-14,'CORRIDOR'],[168,-36,'LAST PARADE'],[207,12,'THRESHOLD'],[9,31,'SERVICE WALK'],[45,33,'A7']]){
   if(!f9.announced&&name==='ETERNAL ARCHIVES')continue;
   ctx.strokeStyle='#0a141c';ctx.lineWidth=5;ctx.strokeText(name,X(x),Z(z));ctx.fillText(name,X(x),Z(z));
  }
  ctx.textAlign='left';ctx.fillText('GOLD  /  CURRENT ROUTE      TEAL  /  PASSAGE      RED  /  RESTRICTED',36,708);
 }else{
  ctx.fillStyle='#0a141ce6';ctx.fillRect(0,0,w,21);ctx.fillStyle='#fff4d5';ctx.fillText('09   /   '+(room9(player.x,player.z)?.name||'ABYSS').toUpperCase(),9,14);
 }
 ctx.restore();
}
const beforeMap9=drawMap;
drawMap=()=>{
 if(building9)return;
 if(activeLevel!==9)return beforeMap9();
 draw9(mapCtx,300,190,false);
 if(f9.map)draw9(planPanel9.getContext('2d'),1400,740,true);
};
window.addEventListener('keydown',e=>{
 if(activeLevel!==9||uiPaused||missionDone)return;
 if(e.code==='KeyM'||(f9.map&&e.code==='Escape')){
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
  f9.map=!f9.map;planPanel9.hidden=!f9.map;for(const k in keys)keys[k]=false;
  cancelC8Burst();adsHeld=c6Held=lidarHeld=chainsawHeld=false;drawMap();
 }else if(f9.map){e.preventDefault();e.stopImmediatePropagation();}
},true);
window.addEventListener('mousedown',e=>{
 if(activeLevel===9&&!uiPaused&&(f9.map||f9.fall||f9.arrival>0)){e.preventDefault();e.stopImmediatePropagation();}
},true);
document.addEventListener('pointerlockchange',()=>{
 if(activeLevel===9&&f9.map&&document.pointerLockElement!==canvas){f9.map=false;planPanel9.hidden=true;}
});
