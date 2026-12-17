const{harness}=require('./harness.cjs');
harness(async({run,assert,fs,path,output})=>{
 // Isolate structure from shutter schedules; the separate live suite exercises
 // those schedules with normal AI and supplies.
 await run('for(const e of enemies)e.alive=false;enemyProjectiles.length=0;for(const d of [...doors,...secretDoors]){d.open=d.target=1;d.revealed=true;}Object.assign(f8,{phase:"inspect304",part:null,bossDead:true,breached:true});Object.assign(f8.macro297,{warrant:true,pressure:true,command:true});');
 const data=await run(`(()=>{
  const stats=f8.structureStats304,arches=f8.arches304,boundaries=f8.boundaries304,foundations=f8.foundations304;
  const errors=[],portalSamples=[];
  for(const p of arches)for(const q of [p.lo+.7,p.mid,p.hi-.7])for(const n of [-1.15,-.55,0,.55,1.15]){
   const [x,z]=f8BoundaryPoint304(p,q,n);portalSamples.push([x,z]);if(blocked(x,z,.28))errors.push({type:'arch blocked',rooms:p.rooms,x,z});
  }
  // Native visibility checks across the lower gaps and upper fascia from the screenshots.
  const seals=[];
  for(const [x,z,axis]of [[5.9,-35.2,'h'],[-8.8,-36,'v'],[52,-33,'v']])for(const y of [1.2,5,13,25]){
   const dx=axis==='v'?1:0,dz=axis==='h'?1:0;
   const clear=lineClear3D(x-dx,y,z-dz,x+dx,y,z+dz);seals.push({x,z,y,clear});if(clear)errors.push({type:'wall sightline leak',x,z,y});
  }
  const roofs=objects.filter(o=>o.roof302).map(o=>o.roof302);
  for(const x of [-19,-14,-10])for(const z of [-34,-32,-29]){
   const r=roofs.find(r=>x>r.x0&&x<r.x1&&z>r.z0&&z<r.z1);if(!r||r.ceiling!==26)errors.push({type:'corridor roof intrusion',x,z,ceiling:r?.ceiling});
  }
  const meshErrors=[];
  for(const o of objects.filter(o=>o.foundationMesh304)){
   const d=o.mesh.data,edges=new Map(),p=o.foundationMesh304;let volume=0;
   const key=v=>v.map(n=>n.toFixed(5)).join(',');
   for(let i=0;i<d.length;i+=24){const a=[d[i],d[i+1],d[i+2]],b=[d[i+8],d[i+9],d[i+10]],c=[d[i+16],d[i+17],d[i+18]];
    volume+=(a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]))/6;
    for(const [v,w]of [[a,b],[b,c],[c,a]]){const k=[key(v),key(w)].sort().join('|');edges.set(k,(edges.get(k)||0)+1);}
   }
   if([...edges.values()].some(n=>n!==2)||volume<=0||!d.every(Number.isFinite))meshErrors.push({name:p.name,volume,edges:[...edges.values()]});
  }
  return{stats,boundaries,arches,foundations,portalSamples:portalSamples.length,seals,errors,meshErrors};
 })()`);
 fs.writeFileSync(path.join(output,'structural-audit.json'),JSON.stringify(data,null,2));
 assert.equal(data.stats.wallOverlaps,0);assert.equal(data.foundations.length,12);assert.deepEqual(data.errors,[]);assert.deepEqual(data.meshErrors,[]);
 console.log('PASS full-height screenshot partitions block native rays; corridor roof continuous; '+data.portalSamples+' clear arch approach samples; 12 watertight outward-facing foundation meshes');
 const archWalks=[];
 for(const p of data.arches)for(const q of [Math.ceil((p.lo+.30001)/.8)*.8,p.mid,Math.floor((p.hi-.30001)/.8)*.8]){
  const r=await run(`(()=>{const p=${JSON.stringify(p)},q=${q},[x,z]=f8BoundaryPoint304(p,q,-.85),[gx,gz]=f8BoundaryPoint304(p,q,.85);Object.assign(player,{x,z,y:groundHeight(x,z)+1.62,yaw:p.axis==='v'?Math.PI/2:Math.PI,pitch:0});hp=100;keys.KeyW=true;let steps=0;while(Math.hypot(player.x-gx,player.z-gz)>.15&&steps++<100)update(.02);keys.KeyW=false;return {rooms:p.rooms,q,steps,distance:Math.hypot(player.x-gx,player.z-gz)};})()`);
  archWalks.push(r);assert(r.distance<.2,JSON.stringify(r));
 }
 console.log('PASS '+archWalks.length+' actual arch crossings including navigation lanes closest to both jambs');
 const rays=await run(`(()=>{
  const results=[];
  for(const p of f8.foundations304){
   const o=authoredFurnitureColliders.find(o=>o.foundation304?.name===p.name);
   // Platforms contain existing furniture; choose a real unobstructed floor patch.
   let x=(p.x0+p.x1)/2,z=(p.z0+p.z1)/2;
   if(!p.a&&!p.b){let found=false;for(const u of [.125,.25,.5,.75,.875]){for(const v of [.125,.25,.5,.75,.875]){const xx=p.x0+(p.x1-p.x0)*u,zz=p.z0+(p.z1-p.z0)*v;if(!blocked(xx,zz,.28)){x=xx;z=zz;found=true;break;}}if(found)break;}}
   const g=groundHeight(x,z);
   Object.assign(player,{x,z,y:g+1.62,pitch:-Math.PI/2,yaw:0});const shot=shootRay();
   const local=rayBox(x,g+1.62,z,0,-1,0,o),exit=rayBox(x,(p.base+g)/2,z,0,1,0,o);
   const lowZ=p.b<0?p.z1-.5:p.z0+.5,lowX=p.a>0?p.x0+.5:x,lowY=groundHeight(lowX,lowZ)+1.2;
   const air=p.a>0?rayBox(lowX,lowY,p.z0+.5,0,0,1,o):rayBox(p.x0+.5,lowY,lowZ,1,0,0,o);
   const line=p.a>0?lineClear3D(lowX,lowY,p.z0+.5,lowX,lowY,p.z1-.5):lineClear3D(p.x0+.5,lowY,lowZ,p.x1-.5,lowY,lowZ);
   results.push({name:p.name,walkBlocked:blocked(x,z,.28),shotY:shot?.y,g,localT:local?.t,exitNormal:exit?.ny,airHit:!!air,airLine:line});
  }return results;
 })()`);
 for(const r of rays){assert(!r.walkBlocked,JSON.stringify(r));assert(Math.abs(r.shotY-r.g)<.03,JSON.stringify(r));assert(Math.abs(r.localT-1.62)<1e-5,JSON.stringify(r));assert(r.exitNormal>0&&!r.airHit&&r.airLine,JSON.stringify(r));}
 console.log('PASS native downward shots hit ramp/platform floor; bodies on top clear; low-end air sightlines clear; exact slope and outward exit normals');
 const sideStep=await run(`(()=>{const p=f8.foundations304.find(p=>p.kind==='commandRamp297'),z=p.z1+.18/p.b,x=p.x0-.8,gx=p.x0+.8;Object.assign(player,{x,z,y:1.62,yaw:Math.PI/2,pitch:0});keys.KeyW=true;let steps=0;while(player.x<gx-.15&&steps++<100)update(.02);keys.KeyW=false;const entered=player.x>p.x0+.5;Object.assign(player,{x,z:-24,y:1.62,yaw:Math.PI/2,pitch:0});keys.KeyW=true;for(let i=0;i<60;i++)update(.02);keys.KeyW=false;return{entered,highSideX:player.x,edge:p.x0};})()`);
 assert(sideStep.entered&&sideStep.highSideX<sideStep.edge,JSON.stringify(sideStep));console.log('PASS low ramp side admits the native .24 step allowance; higher undercroft side blocks actual walking');
 const traversals=[];
 for(const p of data.foundations.filter(p=>!['commandDeck297','bossDeck'].includes(p.kind)))for(const reverse of [false,true]){
  const result=await run(`(()=>{const p=${JSON.stringify(p)},x=(p.x0+p.x1)/2,z=(p.z0+p.z1)/2;let a,b;
   if(p.a){a=[p.x0-.65,z];b=[p.x1+.65,z];}else if(p.b>0){a=[x,p.z0-.65];b=[x,p.z1+.65];}else{a=[x,p.z1+.65];b=[x,p.z0-.65];}
   if(${reverse})[a,b]=[b,a];Object.assign(player,{x:a[0],z:a[1],y:groundHeight(...a)+1.62,pitch:0,yaw:Math.atan2(b[0]-a[0],a[1]-b[1])});hp=100;keys.KeyW=true;let steps=0;
   while(Math.hypot(player.x-b[0],player.z-b[1])>.16&&steps++<500)update(.02);keys.KeyW=false;
   return{name:p.name,reverse:${reverse},steps,distance:Math.hypot(player.x-b[0],player.z-b[1]),y:player.y,expected:groundHeight(player.x,player.z)+1.62};})()`);
  traversals.push(result);assert(result.distance<.2&&Math.abs(result.y-result.expected)<.02,JSON.stringify(result));
 }
 console.log('PASS actual W walking up and down all 10 ramps including toe/landing crossings (20 traversals)');
 const before=await run('JSON.stringify({b:f8.boundaries304,a:f8.arches304,f:f8.foundations304})');await run('Object.assign(player,{x:10,z:0,y:1.62});f8Checkpoint296("Structural rebuild",10,0);f8Retry294()');assert.equal(await run('JSON.stringify({b:f8.boundaries304,a:f8.arches304,f:f8.foundations304})'),before);
 console.log('PASS checkpoint reconstructs identical partitions, apertures and foundations');
 fs.writeFileSync(path.join(output,'ramp-traversal.json'),JSON.stringify({archWalks,rays,traversals},null,2));
}).catch(e=>{console.error(e);process.exitCode=1});
