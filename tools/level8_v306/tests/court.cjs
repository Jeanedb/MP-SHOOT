const{harness}=require('./harness.cjs');
const views=[['01-north-ramp',-14.2,-32.5,1.62,1.56,0],['02-west-service',-17.3,12.2,1.62,-1.21,.65],['03-cell-back',2.7,-27.2,4.62,-5.93,-.15],['04-reading',47.4,-51.1,1.62,1.62,.35],['05-west-court',3.6,-9.9,1.62,5.03,.05],['06-east-court',40,-11.4,1.62,7.31,.05],['07-rear-plinth',22.4,9.4,1.62,.07,-.12],['08-statue-gallery',17.5,1.2,1.62,.49,.43]];
harness(async({page,run,step,assert,fs,path,output})=>{
 await run('for(const e of enemies)e.alive=false;enemyProjectiles.length=0;f8.phase="inspect306";for(const d of [...doors,...secretDoors]){d.open=d.target=1;d.revealed=true;}');
 const capture=async(name,x,z,y,yaw,pitch)=>{await run(`Object.assign(player,{x:${x},z:${z},y:${y},yaw:${yaw},pitch:${pitch}});updatePresentationHud();render();gl.finish()`);await page.screenshot({path:path.join(output,name+'.png')});};
 for(const [name,...v]of views)await capture(name+'-after',...v);
 await capture('court-from-rostrum',23.2,-20.2,4.62,Math.PI,0);
 await capture('rostrum-and-north-statue',27.7,-8.8,1.62,-.27,.35);
 const data=await run(`(()=>{
  const failures=[],walls=f8.courtWalls306;let wallSamples=0;
  for(const w of walls)for(let q=w.lo+.4;q<w.hi;q+=.8)for(const y of [.8,1.62,5.5,11.5,19,25.8]){
   if(q>w.hole.lo&&q<w.hole.hi&&y<w.hole.top)continue;
   const x=w.axis==='v'?w.p:q,z=w.axis==='h'?w.p:q,dx=w.axis==='v'?.8:0,dz=w.axis==='h'?.8:0;wallSamples++;
   if(lineClear3D(x-dx,y,z-dz,x+dx,y,z+dz))failures.push({type:'court wall leak',x,y,z});
  }
  const sealed=[[-8.8,-32.5,'v'],[-.8,-32.5,'v'],[44,-32.5,'v'],[-20,10.4,'v'],[52,-50.4,'v']];
  for(const[x,z,axis]of sealed)for(const y of [1.2,6,10.5])if(lineClear3D(x-.7,y,z,x+.7,y,z))failures.push({type:'reported gap',x,y,z});
  const cellExterior=objects.filter(o=>['cell-exterior303','cell-exterior-trim303'].includes(o.content301)).length;
  if(cellExterior)failures.push({type:'exposed cell skins',cellExterior});
  const quote=f8LabelTex301(['THE SERGEANT MAJOR','PERFECTION IS NO EXCUSE','FOR A LACK OF IMPROVEMENT.']);
  const plaques=objects.filter(o=>o.t===quote&&Math.abs(o.y-.83)<.01).map(o=>({x:o.x,z:o.z}));
  if(plaques.length!==1||plaques[0].z>=0)failures.push({type:'rear/side plaque retained',plaques});
  const badge=objects.find(o=>o.content301==='statue-cap-badge'),normal=[badge.mesh.data[5],badge.mesh.data[6],badge.mesh.data[7]];
  if(Math.abs(normal[0])>.01||normal[2]>-.99)failures.push({type:'statue does not face north',normal});
  if(f6.gates.courtWest.z!==0||f6.gates.dispatch.z!==0)failures.push({type:'doors not opposed'});
  const floor=f8Floor295(23.2,-20.2),clear=!blocked(23.2,-22.4,.3);if(floor!==3||!clear)failures.push({type:'rostrum entry blocked',floor,clear});
  return{wallSamples,failures,walls,cellExterior,plaques,normal,rostrum:f8.rostrum306,arches:f8.arches304,wallAudit:f8.structureStats304};
 })()`);
 fs.writeFileSync(path.join(output,'court-audit.json'),JSON.stringify(data,null,2));assert.deepEqual(data.failures,[]);assert.equal(data.wallAudit.wallOverlaps,0);
 console.log('PASS '+data.wallSamples+' native court-wall ray samples; reported joins sealed; no overlapping core walls; opposed z0 doors');
 console.log('PASS cell backs concealed, one north plaque, actual badge normals face the gallery');
 const walk=async(x,z,gx,gz)=>run(`(()=>{Object.assign(player,{x:${x},z:${z},y:groundHeight(${x},${z})+1.62,yaw:Math.atan2(${gx}-(${x}),${z}-(${gz})),pitch:0});keys.KeyW=true;let n=0;while(Math.hypot(player.x-(${gx}),player.z-(${gz}))>.15&&n++<300)update(.02);keys.KeyW=false;return{x:player.x,z:player.z,y:player.y,n,distance:Math.hypot(player.x-(${gx}),player.z-(${gz}))};})()`);
 const stage=await walk(23.2,-24.8,23.2,-20.2);assert(stage.distance<.2&&Math.abs(stage.y-4.62)<.02,JSON.stringify(stage));
 const shot=await run('player.pitch=-Math.PI/2;shootRay()?.y');assert(Math.abs(shot-3)<.02);console.log('PASS actual walking from gallery onto supported rostrum and native floor shot at y3');
 for(const id of ['courtWest','dispatch']){
  await run(`Object.assign(f6.gates.${id},{open:0,target:0});Object.assign(player,{x:f6.gates.${id}.x-1.4,z:0,y:1.62,yaw:Math.PI/2,pitch:0});`);assert(await run(`nearDoor()===f6.gates.${id}`));await run('interact()');await step(4.1);
  assert.equal(await run(`f6.gates.${id}.open`),1);const x=await run(`f6.gates.${id}.x`),r=await walk(x-1.4,0,x+1.4,0);assert(r.distance<.2,JSON.stringify({id,...r}));console.log('PASS native E and actual walking through '+id+' at z0');
 }
 const identity=await run('JSON.stringify({r:f8.rostrum306,w:f8.courtWalls306,a:f8.arches304})');await run('Object.assign(player,{x:23.2,z:-20.2,y:4.62});f8Checkpoint296("Court rostrum",23.2,-20.2);f8Retry294()');assert.equal(await run('JSON.stringify({r:f8.rostrum306,w:f8.courtWalls306,a:f8.arches304})'),identity);assert.equal(await run('groundHeight(player.x,player.z)'),3);
 console.log('PASS checkpoint rebuild preserves court walls, curated connections, rostrum and raised stance');
}).then(()=>harness(async({page,run,path,output})=>{
 await run('for(const e of enemies)e.alive=false;enemyProjectiles.length=0');for(const[name,x,z,y,yaw,pitch]of views){await run(`Object.assign(player,{x:${x},z:${z},y:${y},yaw:${yaw},pitch:${pitch}});updatePresentationHud();render();gl.finish()`);await page.screenshot({path:path.join(output,name+'-before.png')});}
},{sourceTransform:()=>require('fs').readFileSync(require('path').resolve(__dirname,'../../../MP_SHOOT_V14_6B_305_DOWNWARD_REASSIGNMENT.html'),'utf8')})).catch(e=>{console.error(e);process.exitCode=1});
