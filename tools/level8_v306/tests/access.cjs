const{harness}=require('./harness.cjs');harness(async({run,step,assert,fs,path,output})=>{
 await run('for(const e of enemies)e.alive=false;enemyProjectiles.length=0;for(const d of [...doors,...secretDoors]){d.open=d.target=1;d.revealed=true;}');
 const diagnostic=await run(`(()=>{
  const describe=o=>({x:o.x,y:o.y,z:o.z,sx:o.sx,sy:o.sy,sz:o.sz,tag:o.detail303||o.content301||o.office302||o.wall302?.kind});
  const blockedLanes=[],heightErrors=[];let laneSamples=0;
  for(const [id,d]of Object.entries(f6.gates)){
   const v=!!d.rot,half=d.openingWidth/2-.7,base=d.y-d.sy/2;
   const heights=[-.8,.8].map(n=>f8Floor295(d.x+(v?n:0),d.z+(v?0:n)));
   if(Math.max(...heights)-Math.min(...heights)>.24||heights.some(h=>Math.abs(h-base)>.24))heightErrors.push({id,base,heights});
   for(const u of [-half,0,half])for(const n of [-1.8,-.8,0,.8,1.8]){
    laneSamples++;const x=d.x+(v?n:u),z=d.z+(v?u:n),hits=nearbyCollision(x,z,.28).filter(o=>colliderContains(o,x,z,.28));
    if(hits.length)blockedLanes.push({id,u,n,x,z,hits:hits.map(describe)});
   }
  }
  const blockedItems=[...gameplayPickups,...ndi20s].filter(p=>f8StaticBlocked303(p.x,p.z,.28)).map(p=>p.tag||p.id);
  // Flood the actual native navigation grid with open gates, no actors, and native step limits.
  const prev=f3;let access;
  try{
   f3=f6;const g=f3NavGrid141(),seen=new Uint8Array(g.n),queue=[],idx=(x,z)=>(Math.round(z/NAV_STEP)-g.minJ)*g.w+Math.round(x/NAV_STEP)-g.minI;
   const start=idx(-52,0);queue.push(start);seen[start]=1;
   for(let head=0;head<queue.length;head++){
    const id=queue[head],i=id%g.w,j=Math.floor(id/g.w),x=(i+g.minI)*NAV_STEP,z=(j+g.minJ)*NAV_STEP;
    for(const [di,dj]of [[1,0],[-1,0],[0,1],[0,-1]]){
     const ni=i+di,nj=j+dj,n=nj*g.w+ni;if(ni<0||ni>=g.w||nj<0||nj>=g.h||seen[n]||g.staticMask[n])continue;
     if(!terrainStepOK(x,z,(ni+g.minI)*NAV_STEP,(nj+g.minJ)*NAV_STEP))continue;seen[n]=1;queue.push(n);
    }
   }
   const roomAccess=F8_ROOMS294.filter(r=>!f8HoleKind298(r[7])).map(r=>({name:r[0],walkable:0,connected:0}));
   for(let n=0;n<g.n;n++){if(g.staticMask[n])continue;const x=(n%g.w+g.minI)*NAV_STEP,z=(Math.floor(n/g.w)+g.minJ)*NAV_STEP,r=f8Room294(x,z),v=roomAccess.find(v=>v.name===r?.[0]);if(v){v.walkable++;if(seen[n])v.connected++;}}
   const items=[...gameplayPickups,...ndi20s].map(p=>{
    const def=p.type?PICKUP_DEFS[p.type]:{radius:1,hover:.32},radius=def.radius||1,py=p.y??f8Floor295(p.x,p.z);let approaches=0,approach=null;
    for(let i=Math.ceil((p.x-radius)/NAV_STEP);i<=Math.floor((p.x+radius)/NAV_STEP);i++)for(let j=Math.ceil((p.z-radius)/NAV_STEP);j<=Math.floor((p.z+radius)/NAV_STEP);j++){
     const x=i*NAV_STEP,z=j*NAV_STEP,n=(j-g.minJ)*g.w+i-g.minI;
     if(!seen[n]||Math.hypot(x-p.x,z-p.z)>=radius||Math.abs(f8Floor295(x,z)-py)>1.2)continue;
     if(lineClear3D(x,f8Floor295(x,z)+1.2,z,p.x,py+def.hover,p.z)){approaches++;approach??={x,z};}
    }
    return {id:p.tag||p.id,x:p.x,z:p.z,approaches,approach};
   });access={connectedNodes:queue.length,items,roomAccess,isolatedRooms:roomAccess.filter(r=>r.walkable&&!r.connected),unreachable:items.filter(p=>!p.approaches)};
  }finally{f3=prev;}
  return {gateCount:Object.keys(f6.gates).length,laneSamples,blockedLanes,heightErrors,blockedItems,access};
 })()`);
 fs.writeFileSync(path.join(output,'access-audit.json'),JSON.stringify(diagnostic,null,2));
 console.log('AUDIT',JSON.stringify({gates:diagnostic.gateCount,laneSamples:diagnostic.laneSamples,collectibles:diagnostic.access.items.length,blockedLanes:diagnostic.blockedLanes,heightErrors:diagnostic.heightErrors,blockedItems:diagnostic.blockedItems,connectedNodes:diagnostic.access.connectedNodes,unreachable:diagnostic.access.unreachable}));
 assert.deepEqual(diagnostic.heightErrors,[]);assert.deepEqual(diagnostic.blockedItems,[]);assert.deepEqual(diagnostic.access.unreachable,[]);
 assert.deepEqual(diagnostic.blockedLanes,[]);assert.deepEqual(diagnostic.access.isolatedRooms,[]);
 console.log('PASS all native gate approaches, every effective walkable room connected, every supply/ID has an unobstructed reachable collection position');
 await run('Object.assign(f8,{phase:"victory",bossDead:true,breached:true,preBoss296:true});Object.assign(f8.macro297,{warrant:true,pressure:true,command:true});');
 for(const id of ['barracks','washArchive','northReinforcement']){
  const result=await run(`(()=>{const d=f6.gates[${JSON.stringify(id)}],v=!!d.rot;const sx=d.x+(v?-2.0:0),sz=d.z+(v?0:-2.0),gx=d.x+(v?2.0:0),gz=d.z+(v?0:2.0);Object.assign(player,{x:sx,z:sz,y:groundHeight(sx,sz)+1.62,yaw:v?Math.PI/2:Math.PI,pitch:0});hp=100;keys.KeyW=true;let n=0;while(Math.hypot(player.x-gx,player.z-gz)>.2&&n++<160)update(.02);keys.KeyW=false;return {x:player.x,z:player.z,y:player.y,gx,gz,steps:n};})()`);
  assert(Math.hypot(result.x-result.gx,result.z-result.gz)<.3,JSON.stringify({id,...result}));console.log('PASS actual walking through '+id,JSON.stringify(result));
 }
 await run('startLevel8(null,true)');await step(2.5);await run('for(const e of enemies)e.alive=false;enemyProjectiles.length=0');
 // Closed cell back must block both movement and native rays from North Circulation.
 const wall=await run(`(()=>{Object.assign(player,{x:5.9,z:-33.6,y:1.62,yaw:0,pitch:0});keys.KeyW=true;for(let i=0;i<90;i++)update(.02);keys.KeyW=false;const hit=shootRay();return {x:player.x,z:player.z,hit:!!hit?.obj,material:hit?impactMaterial154(hit.obj):null};})()`);assert(wall.z>-35.1,JSON.stringify(wall));assert(wall.hit);console.log('PASS actual cell-back walking and shot blocking',JSON.stringify(wall));
 await run('const p=f6.controls.status;Object.assign(player,{x:p.x,z:p.z,y:1.62});');assert(await run('nearUseInteractable()===f6.controls.status'));await run('interact()');assert(await run('f8.caption.includes("North Personnel")'));console.log('PASS facing-correct directory responds to actual native E with useful route information');

 await run('for(const d of [...doors,...secretDoors]){d.open=d.target=1;d.revealed=true;}');
 for(const id of [...await run('ndi20s.map(p=>p.id)'),...['F8_297_health_large_-91_7','F8_297_ammo_smg_-67_-8','F8_297_armour_heavy_29_-63']]){
  const pose=diagnostic.access.items.find(q=>q.id===id).approach;
  const collected=await run(`(()=>{const p=[...gameplayPickups,...ndi20s].find(q=>(q.tag||q.id)===${JSON.stringify(id)});p.taken=false;hp=50;armor=0;ownedWeapons.add('smg');smgReserve=0;Object.assign(player,{x:${pose.x},z:${pose.z},y:groundHeight(${pose.x},${pose.z})+1.62});if(blocked(player.x,player.z,.28))throw Error('Collection pose blocked');checkGameplayPickups();checkNDI20s();return p.taken;})()`);
  assert(collected,id);console.log('PASS actual native collection '+id);
 }
 const retry=await run(`(()=>{const p=gameplayPickups.find(p=>p.tag==='F8_297_armour_heavy_29_-63');Object.assign(player,{x:10,z:0,y:1.62});f8Checkpoint296('Repair compatibility',10,0);const saved=checkpoint8294.pickups.find(q=>q.tag===p.tag);saved.x=44.8;saved.z=-50.4;f8Retry294();const restored=gameplayPickups.find(q=>q.tag===p.tag);return{blocked:f8StaticBlocked303(restored.x,restored.z,.28),moved:f8.pickupMoves303.length};})()`);assert(!retry.blocked&&retry.moved>0);console.log('PASS old milestone pickup positions are reconciled after compatible checkpoint restoration');
}).catch(e=>{console.error(e);process.exitCode=1});
