const{harness}=require('./harness.cjs');
if(process.argv[2]==='--workbench')require('./runner.cjs');
else harness(async({page,run,step,spawn,assert,fs,path,output})=>{
 const capture=async(name,x,z,y,tx,tz,ty)=>{await run(`Object.assign(player,{x:${x},z:${z},y:${y},yaw:Math.atan2(${tx}-(${x}),${z}-(${tz})),pitch:Math.atan2(${ty}-(${y}),Math.hypot(${tx}-(${x}),${tz}-(${z})))});render();gl.finish()`);await page.screenshot({path:path.join(output,name+'.png')});};
 await run('for(const e of enemies)e.alive=false;enemyProjectiles.length=0;Object.assign(player,{x:219.2,z:58.1,y:1.62});');
 assert(await run('nearUseInteractable()===f6.controls.exit'));await run('interact()');assert(await run('!f8.reassignment305.released&&!missionDone&&f6.gates.arenaExit.scriptLocked'));await run('f8Finish294()');assert(!await run('missionDone'));console.log('PASS release and completion unavailable before victory');
 await spawn();await run('detachmentDeveloperLoadout=false;f8.developer=false;recordEntry191();impact({enemy:boss,x:boss.x,y:2,z:boss.z,t:2},200,"sidearm")');await step(1.0);assert(await run('f8.bossDead&&f6.gates.arenaExit.target===1'));await run('f8Finish294()');assert(!await run('missionDone'));
 assert(await run('f6.gates.rear296.open===0&&f6.gates.rear296.target===0&&f6.gates.rear296.scriptLocked&&["S1","S2","S3"].every(id=>f6.gates[id].target===0)'));
 console.log('PASS actual boss death releases station, preserves rear/elevator lockout and cannot prematurely complete');
 await step(4.8);await capture('station-sealed',214,60,1.62,225,60,3.8);
 const before=await run(`(()=>{Object.assign(player,{x:224,z:60,y:1.62,yaw:0,pitch:-Math.PI/2});const h=shootRay();return{y:h?.y,lid:!!h?.obj?.transferLid305,cut:f8.transferCuts305};})()`);assert(before.lid&&Math.abs(before.y-.105)<.025,JSON.stringify(before));
 // Use native E from a clear stance, then inspect before crossing the lip.
 await run('Object.assign(player,{x:219.2,z:58.1,y:1.62});');assert(await run('nearUseInteractable()===f6.controls.exit'));await run('interact()');assert(await run('f8.reassignment305.released&&!f8.departing'));await step(.6);
 const pose=await run('f8.reassignment305.open');await run('uiPaused=true');await step(1);assert.equal(await run('f8.reassignment305.open'),pose);await run('uiPaused=false');await step(1.5);
 assert.equal(await run('f8.reassignment305.open'),1);assert(!await run('f8.departing||missionDone'));
 const after=await run(`(()=>{Object.assign(player,{x:224,z:60,y:1.62,yaw:0,pitch:-Math.PI/2});const h=shootRay();return{y:h?.y,lid:!!h?.obj?.transferLid305};})()`);assert(!after.lid&&Math.abs(after.y+34)<.05,JSON.stringify(after));
 console.log('PASS actual E retracts bolts/lever/lids, pause freezes motion, native shot sees covered floor then the deep shaft bed');
 await capture('shaft-open',220.7,60,1.62,225,60,-7);
 await run('Object.assign(player,{x:219,z:60,y:1.62});');await step(4);assert(!await run('f8.departing||missionDone'));console.log('PASS open hatch waits indefinitely for deliberate entry');
 // Save a safe open-hatch stance, retry it, then test actual native walking.
 await run('f8Checkpoint296("Chute open",219,60)');const stored=await run('JSON.stringify(f8.reassignment305)');await run('f8Retry294()');assert.equal(await run('JSON.stringify(f8.reassignment305)'),stored);
 assert(await run('f8.transfer305.lids.filter(p=>p.o.transferLid305).every(p=>Math.abs(p.o.z-(p.z+p.side*2.05))<1e-6)'));console.log('PASS Retry reconstructs release state and moving hardware pose');
 const moved=await run(`(()=>{Object.assign(player,{x:219,z:60,y:1.62,yaw:Math.PI/2,pitch:0});keys.KeyW=true;let n=0;while(!f8.departing&&n++<150)update(.02);keys.KeyW=false;return{n,departing:f8.departing,x:player.x,y:player.y};})()`);assert(moved.departing,JSON.stringify(moved));
 const hpBefore=await run('hp');await step(1.6);await run('render();gl.finish()');await page.screenshot({path:path.join(output,'shaft-descent.png')});const time=await run('f8.exitTime');await run('uiPaused=true');await step(.7);assert.equal(await run('f8.exitTime'),time);await run('uiPaused=false');await step(3);
 assert(await run('missionDone&&campaign.levels.floor8.completed&&f8.transfer305.arrived&&!f8.fall296'));assert.equal(await run('hp'),hpBefore);await page.screenshot({path:path.join(output,'chute-complete.png')});console.log('PASS actual W enters chute; controlled descent pauses, preserves health and completes native campaign exactly once');
 // A valid serialized victory snapshot must survive the real campaign reader.
 await spawn();await run('f8.developer=false;campaign.levels.floor8.completed=false;campaign.resumeFloor=8;impact({enemy:boss,x:boss.x,y:2,z:boss.z,t:2},200,"sidearm")');await step(1);
 await run('Object.assign(player,{x:219.2,z:58.1,y:1.62});interact()');const save=await run('JSON.stringify(campaign)');
 const valid=await run('f8ValidCheckpoint297(campaign.levels.floor8.checkpoint297)');assert(valid,'serialized victory snapshot rejected');
 const bad=await run(`(()=>{const q=JSON.parse(${JSON.stringify(save)}).levels.floor8.checkpoint297;const a=JSON.parse(JSON.stringify(q));a.state.flags.reassignment305.open=99;const b=JSON.parse(JSON.stringify(q));b.state.actors.find(e=>e.sgtMajor296).alive=true;return[f8ValidCheckpoint297(a),f8ValidCheckpoint297(b)];})()`);assert.deepEqual(bad,[false,false]);
 await run(`campaign=readCampaign(${JSON.stringify(save)});startCampaignFloor191(8)`);await step(.2);assert(await run('f8.bossDead&&f8.reassignment305.released&&!f8.departing&&f8.sgt===null&&f6.gates.rear296.target===0'));assert(await run('f8.reassignment305.open>0&&f8.reassignment305.open<1'));
 await run('writeCampaign()');await page.reload({timeout:120000});await page.waitForFunction(()=>__test.run('crawler226.ready&&polopsWO246.ready&&sgtAtlas300.ready'),{},{timeout:120000});await page.click('#continueBtn191');await step(.2);
 assert(await run('activeLevel===8&&f8.bossDead&&f8.reassignment305.released&&!f8.departing&&f6.gates.rear296.target===0'));
 console.log('PASS native campaign reader and real page reload/Continue restore defeated boss/release; malformed release and live-boss victory snapshots rejected');
 // Entry pose and duration agree at the native fixed-step limits.
 const timings=[];for(const dt of [1/60,.05]){
  await run('f8Retry294();f8.reassignment305.released=true;f8.reassignment305.open=1;f8TransferPose305();Object.assign(player,{x:222.1,z:60,y:1.62,yaw:Math.PI/2,pitch:0});f8TransferBegin305()');
  await run(`for(let i=0;i<${Math.ceil(2/dt)};i++)update(${dt})`);timings.push(await run('({x:player.x,y:player.y,z:player.z,t:f8.exitTime,done:missionDone})'));
 }assert(Math.abs(timings[0].y-timings[1].y)<.5&&!timings.some(p=>p.done),JSON.stringify(timings));console.log('PASS descent camera agrees at 60fps/20fps and does not finish early');
 await run('restartCurrentMission()');await step(2.5);assert(await run('!f8.bossDead&&!f8.reassignment305.released&&!f8.departing'));for(const floor of [1,7]){await run(`startCampaignFloor191(${floor});update(.02);render();gl.finish()`);assert.equal(await run('activeLevel'),floor);}console.log('PASS restart resets the ending and earlier floors remain isolated');
 fs.writeFileSync(path.join(output,'ending-audit.json'),JSON.stringify({before,after,moved,timings},null,2));
}).catch(e=>{console.error(e);process.exitCode=1});
