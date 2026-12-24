const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../../..'),out=process.env.OUT||'/tmp/v318';
fs.mkdirSync(out,{recursive:true});
let html=fs.readFileSync(path.join(root,'MP_SHOOT_V14_6B_318_THE_CHAIN_OF_COMMAND.html'),'utf8');
let i=html.lastIndexOf('})();');html=html.slice(0,i)+'window.__test=s=>eval(s);'+html.slice(i);
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1180,height:620}}),errors=[];
 page.on('pageerror',e=>{console.error(e);errors.push(e.message)});
 await page.addInitScript(()=>requestAnimationFrame=()=>1);
 await page.route('**/*',r=>r.request().url()==='https://hq.mp-shoot.test/'?r.fulfill({contentType:'text/html',body:html}):r.abort());
 const run=s=>page.evaluate(s=>__test(s),s),step=s=>run('for(let n=0;n<'+Math.ceil(s/.02)+';n++)update(.02)');
 const pose=async(x,z,yaw=Math.PI/2,pitch=0)=>{await run('Object.assign(player,{x:'+x+',z:'+z+',y:1.62,yaw:'+yaw+',pitch:'+pitch+'});update(.02);drawMap();updatePresentationHud()')};
 const shot=async name=>{
  if(!(process.env.VIEWS||'').split(',').includes(name))return;
  await run('if(uiGameStarted){render();gl.finish()}');await page.screenshot({path:out+'/'+name+'.png'});
  assert.equal(await run('gl.getError()'),0);console.log(name);
 };
 const click=selector=>page.click(selector,{timeout:90000});
 const check=async s=>assert.ok(await run(s),s);
 const ready=()=>page.waitForFunction(()=>window.__test&&mpsAlpha308.ready,undefined,{polling:100,timeout:90000});
 try{
  await page.goto('https://hq.mp-shoot.test/',{timeout:100000});await ready();
  if(process.env.SAVES){
   await run("campaign=emptyCampaign();campaign.resumeFloor=8;campaign.levels.floor8={ndi20Ids:[],completed:true,exitLoadout:alphaLoadout308(9)};writeCampaign()");
   await page.reload();await ready();await click('#continueBtn191');await step(1.1);
   await check('activeLevel===9&&campaign.resumeFloor===9&&enemies.length===35');
   await run("Object.assign(f9.duty,{appeal:true,signal:true,stage:'clear'});unlock9();hp=74;armor=21;smgReserve=55");
   await pose(212.6,-5);await page.keyboard.press('e');await step(.1);
   await check("missionDone&&campaign.levels.floor9.completed&&campaign.resumeFloor===10");
   await click('#to10');await step(.12);
   await check("activeLevel===10&&hp===74&&armor===21&&smgReserve===55");
   await page.reload();await ready();await click('#continueBtn191');await step(.1);
   await check('activeLevel===10&&hp===74&&armor===21&&smgReserve===55');
   console.log('PASS campaign 8/9/10, inventory, reload');
  }else{
   await click('#missionSelectBtn');await shot('menu');
   assert.equal(await page.locator('[data-alpha-floor]').count(),10);
   console.log('menu overflow',await page.locator('#missionSelectScreen .alphaPanel308').evaluate(el=>el.scrollHeight-el.clientHeight));
   if(process.env.ALL)await page.check('#alphaFloorWeapons310');
   await click('[data-alpha-floor="10"]');await step(.1);
   await check('activeLevel===10&&alphaPractice308&&document.pointerLockElement===canvas');
   if(process.env.ALL)await check('ownedWeapons.size===9');
  }
  console.log('loaded',await run('[activeLevel,objects.length,gameplayPickups.length,enemies.length,player.x,f9.gates.length]'));
  const problems=await run("enemies.concat(gameplayPickups).filter(e=>blocked(e.x,e.z,.32)||!room9(e.x,e.z)).map(e=>[e.kind||e.type,e.x,e.z])");
  console.log('placement',problems);
  if(process.env.LIVE){
   // Start in the office with the standard practice kit. No damage protection,
   // forced hits, cooldown changes, extra supplies or changes to the CO.
   await run('f9.duty.mask=7;updateLinks318()');await pose(104,0);
   const fight=await run(`(()=>{
    let shots=0,frames=0;
    const b=f9.co,e=b.e,orders=[];
    while(e.alive&&hp>0&&frames++<2600){
     const warn=b.mode==='warn',p=b.pattern;
     if(warn&&orders.at(-1)!==p)orders.push(p);
     const range=distance317(e);
     player.yaw=Math.atan2(e.x-player.x,player.z-e.z);
     player.pitch=Math.atan2(lift318(b)+body318().h*.65-player.y,range);
     adsHeld=true;
     keys.Space=warn&&p==='sweep'&&b.time<.4;
     const dodge=warn&&p!=='sweep'&&p!=='summon'&&inside318(b);
     keys.KeyD=dodge&&p!=='split'&&b.marks[0].z<0;
     keys.KeyA=dodge&&p!=='split'&&!keys.KeyD;
     keys.KeyS=dodge&&p==='split'&&player.x>100;
     keys.KeyW=dodge&&p==='split'&&!keys.KeyS;
     if(b.mode!=='change'&&fireCooldown<=0&&fireSMG())shots++;
     update(.02);
    }
    for(const k in keys)keys[k]=false;
    return {shots,hp,armor,remaining:e.hp,phase:b.phase,elapsed:frames*.02,orders,smgAmmo,smgReserve};
   })()`);
   console.log('C8 duel',fight);
   assert.equal(fight.remaining,0);assert.ok(fight.hp>0);
   await step(4);await check('missionDone&&uiPaused');
   assert.deepEqual(errors,[]);return;
  }
  if(process.env.VIEWS){
   await run('hp=armor=100;hudToast=()=>{}');
   await shot('entry');
   await run("f9.seen.add('rotunda')");
   for(const [name,...args] of [['central',-13,0,1.57,.26],['rotunda',2,0,.37,.13],['ash',10,13,Math.PI,-.14],['admin',10,-42,0,.19],['seal',10,-51,0,.08],['prison',10,39,Math.PI,.09],['ops',50,0,1.57,.19]]){
    if(!process.env.VIEWS.split(',').includes(name))continue;
    await run("f9.seen.add(room9("+args[0]+","+args[1]+").id)");await pose(...args);await shot(name);
   }
   if(process.env.VIEWS.includes('map')){await page.keyboard.press('m');await shot('map');await page.keyboard.press('m');}
   if(process.env.WORLD)return;
   await run('for(const e of enemies)if(e.alive)killEnemyFromWorldDamage(e,999);f9.duty.mask=7;updateLinks318()');await pose(96,0);await pose(110,0,1.57,.08);
   await step(.3);await shot('office');await pose(115,0,1.57,.01);await shot('co1');
   for(const phase of [2,3]){
    await run('hit318(1000)');await step(1.9);await pose(102,0,1.57,.17);
    await shot('co'+phase);
   }
   assert.deepEqual(errors,[]);return;
  }
  assert.deepEqual(problems,[]);
  await check('enemies.length===16');
  await run('activeEffects.redBeret=3600');
  const walk=(...points)=>run(`(()=>{
   keys.KeyW=keys.ShiftLeft=true;
   try{
    for(const [x,z] of ${JSON.stringify(points)}){
     let i=0;
     while(Math.hypot(x-player.x,z-player.z)>.15){
      if(i++>530||f9.fall||missionDone||uiPaused)throw Error(JSON.stringify({target:[x,z],here:[player.x,player.y,player.z],id:f9.last,paused:uiPaused,fall:f9.fall,done:missionDone}));
      player.yaw=Math.atan2(x-player.x,player.z-z);update(.02);
     }
    }
   }finally{keys.KeyW=keys.ShiftLeft=false}
  })()`);
  const clear=async group=>run("for(const e of enemies)if(e.alive&&e.post317.group==='"+group+"')killEnemyFromWorldDamage(e,999)");
  const use=async()=>{await page.keyboard.press('e');await step(.2)};
  await walk([-23,0],[-10,0],[10,0]);await clear('rotunda');
  await check("blocked(76,0,.25)&&route9().path.length>30");
  if(process.env.EDGES){
   await walk([10,26]);
   await run('player.yaw=Math.PI/2;keys.KeyW=true');await step(3);
   await check("missionDone&&f9.fall&&failureScreen.querySelector('h2').textContent==='LAVA CONTACT'");
   await click('#failureRestartBtn');await step(.2);
   await check("f9.last==='rotunda'&&!f9.duty.mask&&!f9.fall");
   await walk([10,0]);await clear('rotunda');
   console.log('PASS ash fall and retry');
  }
  await walk([10,-40],[10,-53.7]);await use();await check('!f9.duty.mask');
  await clear('admin');await use();await check('f9.duty.mask===1');
  await walk([10,-48],[-3,-48]);await use();await check('player.z===48');
  await walk([10,48],[10,53.6]);await clear('discipline');await use();await check('f9.duty.mask===3');
  console.log('PASS two chains, transfer');
  await walk([10,26],[10,0],[50,0],[50,-7],[67.6,-8]);
  await clear('strategy');await use();await step(1.5);
  await check('!blocked(76,0,.25)&&f9.duty.mask===7&&route9().path.length>15');
  await walk([68,0],[78,0],[91,0]);
  await check('f9.checkpoint.x===89.5');
  await walk([101,0]);await step(2);
  await check("f9.duty.stage==='fight'&&blocked(94,0,.2)");
  console.log('PASS ash walk, operations, office, lock');
  await run('hp=armor=0');await step(.12);await click('#failureRestartBtn');await step(1.4);
  await check('f9.duty.mask===7&&player.x===89.5&&!f9.co');
  await walk([104,0]);await step(.5);
  await run('activeEffects.redBeret=0;hp=armor=100');
  await step(4);console.log('incoming',await run('[hp,armor,f9.co.pattern]'));
  await check('hp+armor<200');
  await run('activeEffects.redBeret=1000');
  for(const phase of [1,2,3]){
   if(phase===2){
    await check("f9.co.e.x<118&&!blocked(f9.co.e.x,f9.co.e.z,.75)");
    await run('activeEffects.redBeret=0;armor=100');
    await step(1.98);
    await check("f9.co.mode==='warn'&&f9.co.pattern==='sweep'&&meter318.textContent.includes('JUMP NOW')");
    await page.keyboard.down('Space');await step(.46);await page.keyboard.up('Space');
    await check("f9.co.mode==='strike'&&armor===100&&player.y>2");
    await step(.6);await run('f9.co.turn=0;order318(f9.co)');await step(1.56);
    await check("armor<100&&player.y===1.62");
    await run('activeEffects.redBeret=1000');
    console.log('PASS jump dodged sweep, standing took damage');
   }
   const result=await run(`(()=>{
    let shots=0;
    const e=f9.co.e;
    while(e.alive&&f9.co.phase===${phase}&&shots<250){
     player.yaw=Math.atan2(e.x-player.x,player.z-e.z);
     player.pitch=Math.atan2(body318().h*.65-player.y,distance317(e));
     let hit=shootRay();
     if(hit?.enemy!==e)return ['miss',hit?.obj?.x,hit?.enemy?.kind,e.x,e.z,player.x,player.z];
     if(shots===0)fireSMG();else impact(hit,1,'smg');
     update(.02);shots++;
    }
    return [shots,e.hp,f9.co.phase];
   })()`);
   console.log('phase',phase,result);assert.ok(result[0]>0&&result[0]<250);
   await step(2);
  }
  await step(3);await check('missionDone&&uiPaused');
  if(process.env.SAVES)await check('readCampaign().levels.floor10.completed');
  else await check("localStorage.getItem(CAMPAIGN_SAVE_KEY)===null");
  if(process.env.EDGES){
   await click('#again10');await step(.2);
   await check("!missionDone&&!f9.co&&f9.duty.mask===0&&player.x===-46&&meter318.hidden");
   console.log('PASS replay reset');
  }
  assert.deepEqual(errors,[]);console.log('PASS retry, combat, death and save policy');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
