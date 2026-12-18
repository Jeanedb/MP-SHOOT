const {harness}=require('./harness.cjs');
harness(async({page,run,step,assert,fs,path,output})=>{
 const screen=async name=>{
  await run('f8Hud294();updatePresentationHud();render();gl.finish()');
  await page.screenshot({path:path.join(output,name+'.png')});
 };
 const still='for(const e of enemies)e.alive=false;enemyProjectiles.length=0;';
 const place=async(x,z)=>run(`Object.assign(player,{x:${x},z:${z},y:groundHeight(${x},${z})+1.62,yaw:Math.PI/2,pitch:.08})`);
 const interact=async id=>{
  assert(await run(`nearUseInteractable()===f6.controls.${id}`),'E at '+id);
  await run('interact()');
 };
 const walk=async(x,z)=>{
  const p=await run(`testGo298(${x},${z},70)`);
  assert(Math.hypot(p.x-x,p.z-z)<.7&&p.hp>0,JSON.stringify({x,z,p}));
 };
 const route=async points=>{
  for(const [x,z] of points)await walk(...await run(`[X297(${x}),Z297(${z})]`));
 };
 await run(fs.readFileSync(path.join(__dirname,'driver.js'),'utf8'));
 assert.equal(await page.textContent('#previewF8_294'),'FLOOR 8 · DISCIPLINARY COMPLEX');
 await run('startCampaignFloor191(7)');await step(2.5);
 await run('hp=73;armor=27;ammoN=7;sidearmReserve=51;f7Finish276()');
 const before=await run('b1Inventory()');
 assert.match(await page.textContent('#complete .debriefQuip'),/Disciplinary Complex/);
 await page.click('#continueF8_294');
 const after=await run('b1Inventory()');
 console.log('CARRY',JSON.stringify({before,after}));
 assert.deepEqual(after,before);
 console.log('PASS Floor 7 debrief, campaign carry and Floor 8 title');
 await step(2.5);await run(still);
 await route([[-85,0],[-64,0],[-14,-9],[0,30],[0,46],[-34,47],[-34,66],[0,66],[40,66],[40,89],[10,87]]);
 await interact('pressure297');assert.match(await run('f8.caption'),/Recover the warrant/);
 await step(2);
 assert(await run('f8.macro297.pressure&&!f8.macro297.warrant&&f6.gates.commandMain.scriptLocked&&f6.gates.commandNorth.scriptLocked&&!findNavPath(player.x,player.z,100,0).length'));
 console.log('PASS pressure alone leaves command sealed');
 await route([[40,89],[40,66],[52,62],[52,30],[40,10],[-14,-9],[-33,-12],[-33,-31],[-33,-48],[-24,-55],[8,-65]]);
 await interact('warrant297');assert.equal(await run('f8.caption'),'Movement warrant recovered.');
 await step(4.5);
 assert(await run('[f6.gates.commandMain,f6.gates.commandNorth].every(d=>d.open>.99&&!d.scriptLocked)'));
 console.log('PASS reverse order via native movement and interaction, both gates open');
 const saved=await run('({x:player.x,z:player.z,inv:b1Inventory()})');
 await page.reload();await page.waitForFunction(()=>__test.run('crawler226.ready&&polopsWO246.ready'),{},{timeout:60000});
 assert.match(await page.textContent('#continueHint191'),/resume from checkpoint/);
 await page.click('#continueBtn191');
 assert(await run('activeLevel===8&&f8.macro297.pressure&&f8.macro297.warrant'));
 assert.deepEqual(await run('({x:player.x,z:player.z,inv:b1Inventory()})'),saved);
 console.log('PASS reload and Continue restore exact checkpoint position, objectives and inventory');
 await run(fs.readFileSync(path.join(__dirname,'driver.js'),'utf8'));
 await step(2.5);await run(still);
 for(const [id,x,z,gx,gz] of [['f8_stores294',-34.9,-59.2,-40,-59.2],['f8_reserve294',150,53,150,49]]){
  await place(x,z);await run('interact()');assert(await run(`secretById('${id}').found`),id);
  await step(1.5);await walk(gx,gz);
  console.log('PASS secret panel and walk into',id);
 }
 for(const key of ['finalOrders','warrant297']){
  const [x,z]=await run(`[f6.controls.${key}.x,f6.controls.${key}.z]`);
  await place(x,z);await interact(key);
 }
 await place(99,6.05);await interact('containment');assert.match(await run('f8.caption'),/seals this floor/);
 await place(99,0);await step(.1);
 assert.match(await run('f8Objective294()'),/NO RETURN/);assert.deepEqual(await run('f8Target294()'),[108,0]);
 await screen('last-turnback');
 await place(90,0);assert.doesNotMatch(await run('f8Objective294()'),/NO RETURN/);
 await place(111.45,0);await step(.04);assert.equal(await run('f8.phase'),'explore');
 await place(111.6,0);await step(.5);
 const countdown=async n=>{
  const state=await run(`(()=>{f8Hud294();const el=document.getElementById('f8Status294'),p=f8.plans.find(p=>!p.passed);return {text:el.querySelector('b').textContent,value:parseFloat(el.querySelector('i').style.width),goal:100*(p.deadline-f8.lockClock)/(p.deadline-p.began)};})()`);
  assert(state.text.startsWith('SHUTTER 0'+n),state.text);
  assert(Math.abs(state.value-state.goal)<.01,JSON.stringify(state));
 };
 await countdown(1);await screen('shutter');
 for(const [n,x,z] of [[2,129,0],[3,148,15]]){await place(x,z);await step(.5);await countdown(n);}
 await place(96,33);await step(.1);await run("f8StartLock296('B')");await step(.5);
 await countdown(4);
 for(const [n,x,z] of [[5,96,45],[6,105,60]]){await place(x,z);await step(.5);await countdown(n);}
 console.log('PASS both turned consoles, reversible warning, unchanged trigger, all six shutter HUD values');
}).catch(e=>{console.error(e);process.exitCode=1});
