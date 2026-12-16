const{harness}=require('./harness.cjs');
harness(async({page,run,step,assert,fs,path,output})=>{
 await run('for(const e of enemies)e.alive=false;enemyProjectiles.length=0');
 assert(await run('f8.pa301.length===55&&f8.cells301.length===3&&f8.pa301.every(p=>[p.x,p.y,p.z,p.rot,p.scale].every(Number.isFinite))'));
 console.log('PASS 55 finite mounted PA anchors and three dressed cells');
 await run('Object.assign(player,{x:12,z:1.6,y:1.62,yaw:Math.PI/2,pitch:Math.atan2(6-1.62,21.6-12)})');assert(await run('shootRay()?.obj?.statueSolid301&&impactMaterial154(shootRay().obj)==="metal"'));assert(await run('objects.filter(o=>o.statueSolid301).every(o=>o.x-o.sx/2>=17.2&&o.x+o.sx/2<=26&&o.z-o.sz/2>=-1.6&&o.z+o.sz/2<=4.8)'));console.log('PASS sculpted statue intercepts native shots as metal cover inside the previous podium footprint');await run('Object.assign(player,{x:-48,z:0,y:1.62})');
 await run('Object.assign(f6.gates.courtWest,{open:0,target:1})');await step(1);
 assert(Math.abs(await run('f6.gates.courtWest.open*(f6.gates.courtWest.sy+.35)')-2.8)<.01);
 assert(await run('f8.doorHardware.filter(q=>q.d===f6.gates.courtWest).every(q=>Math.abs(q.o.y-q.y-2.8)<.01)'));
 await step(3);assert.equal(await run('f6.gates.courtWest.open'),1);
 await run('f6.gates.courtWest.target=0');await step(1);assert(Math.abs(await run('(1-f6.gates.courtWest.open)*(f6.gates.courtWest.sy+.35)')-2.5)<.01);
 const paused=await run('f6.gates.courtWest.open');await run('uiPaused=true');await step(1);assert.equal(await run('f6.gates.courtWest.open'),paused);await run('uiPaused=false');await step(4);assert.equal(await run('f6.gates.courtWest.open'),0);
 console.log('PASS actual native blast-door opening 2.8 units/s, closing 2.5 units/s, hardware alignment, full stops and pause');
 await run('Object.assign(player,{x:f6.gates.courtWest.x-1.2,z:f6.gates.courtWest.z,y:1.62});interact()');assert.equal(await run('f6.gates.courtWest.target'),1);
 await step(4);assert.equal(await run('f6.gates.courtWest.open'),1);console.log('PASS ordinary blast door still responds to native interaction');
 assert(await run('["S1","S2","S3","S4","S5","S6","rear296"].every(id=>!f6.gates[id].f8Heavy301)'));
 const seal=await run('(()=>{const d=f6.gates.arenaEntry,phase=f8.phase;f8.phase="boss";d.target=0;const n=f8HeavyStep301(d,1,.02);f8.phase=phase;return n;})()');assert(Math.abs(seal-.88)<1e-8);
 await run('Object.assign(player,{x:114,z:0,y:1.62});f8StartLock296("A")');await step(1);
 assert(await run('f8.plans.map(p=>p.deadline).join(",")==="12,24,42"&&Math.abs(f8.lockClock-1)<.001'));
 const d=await run('({u:f6.gates.S1.open,t:f6.gates.S1.sy+.35})');const threshold=1.85/d.t;assert(Math.abs(d.u-(threshold+(1-threshold)*11/12))<.001);
 console.log('PASS six containment shutters/rear seal excluded; scripted deadlines and boss seal closure retained');
 await run('startLevel8(null,true)');await step(2.5);await run('for(const e of enemies)e.alive=false;enemyProjectiles.length=0');
 for(let i=0;i<3;i++){
  const result=await run(`(()=>{const c=F8_CELLS301[${i}],d=f6.gates[c.id],o=doorBox(d),x=d.x+d.cellBars301[0].x,gap=x+.12,z=d.z+c.sign*1.0;return {post:!!rayBox(x,1.2,z,0,0,-c.sign,o),gap:!!rayBox(gap,1.2,z,0,0,-c.sign,o),body:blocked(d.x,d.z,.3),see:lineClear3D(gap,1.2,z,gap,1.2,d.z-c.sign)};})()`);
  assert.deepEqual(result,{post:true,gap:false,body:true,see:true});
  await run(`(()=>{const c=F8_CELLS301[${i}],d=f6.gates[c.id];Object.assign(player,{x:d.x,z:d.z+c.sign*1.1,y:1.62});if(nearDoor()!==d)throw Error('Cell E target');interact();})()`);await step(1.5);
  const moved=await run(`(()=>{const c=F8_CELLS301[${i}],d=f6.gates[c.id],goal=d.z-c.sign*1.40;player.yaw=c.sign>0?0:Math.PI;keys.KeyW=true;for(let n=0;n<80&&Math.abs(player.z-goal)>.16;n++)update(.02);keys.KeyW=false;return {z:player.z,goal,open:d.open};})()`);assert(Math.abs(moved.z-moved.goal)<.25,JSON.stringify(moved));
  console.log('PASS cell '+(i+1)+' closed body blocking, visible/shootable gaps, physical bars, native E and actual walking entrance');
 }
 await run('Object.assign(f6.gates.courtWest,{open:.46,target:1});Object.assign(player,{x:10,z:0,y:1.62});f8Checkpoint296("Door restore",10,0)');const old=await run('checkpoint8294.gates.courtWest.open');await run('f8Retry294()');assert.equal(await run('f6.gates.courtWest.open'),old);assert(await run('f6.gates.courtWest.f8Heavy301&&f6.gates["cell-58_-30.5"].cell301&&f8.pa301.length===55'));console.log('PASS compatible checkpoint restores door pose and rebuilds cell meshes, speaker anchors and finishes');
 await run('Object.assign(player,{x:8,z:1.6,y:1.62,yaw:Math.PI/2,pitch:.3});render();gl.finish()');const perf=await run('({sourceObjects:objects.length,meshes:f6.meshes.length,batches:mechanicalRenderBatches.length,content:f8.contentStats301,vertices:f6.meshes.reduce((s,m)=>s+m.count,0)})');fs.writeFileSync(path.join(output,'geometry.json'),JSON.stringify(perf,null,2));assert(await run('f6.meshes.every(m=>m.data.every(Number.isFinite))'));console.log('PASS finite native meshes / batching',JSON.stringify(perf));
 for(const floor of [1,7]){await run(`startCampaignFloor191(${floor});update(.02);render();gl.finish()`);assert.equal(await run('activeLevel'),floor);console.log('PASS earlier Floor '+floor+' startup/update/render');}
}).catch(e=>{console.error(e);process.exitCode=1});
