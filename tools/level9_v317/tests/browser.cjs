const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../../..'),out=process.env.OUT||path.join(root,'docs/level9-v317');
fs.mkdirSync(out,{recursive:true});
const file=path.join(root,'MP_SHOOT_V14_6B_317_PROOF_OF_LIFE.html');
let html=fs.readFileSync(file,'utf8');
const i=html.lastIndexOf('})();');html=html.slice(0,i)+'window.__test=s=>eval(s);'+html.slice(i);
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1280,height:620}}),errors=[];
 page.on('pageerror',e=>{console.error(e);errors.push(e.message)});await page.addInitScript(()=>requestAnimationFrame=()=>1);
 await page.route('**/*',r=>r.request().url()==='https://hq.mp-shoot.test/'?r.fulfill({contentType:'text/html',body:html}):r.abort());
 const run=s=>page.evaluate(s=>__test(s),s),step=s=>run('for(let i=0;i<'+Math.ceil(s/.02)+';i++)update(.02)');
 const until=fn=>page.waitForFunction(fn,undefined,{polling:50,timeout:30000});
 const reload=async()=>{await page.reload({timeout:90000});await until(()=>window.__test&&mpsAlpha308.ready)};
 const shot=async name=>{if(process.env.NO_SHOTS)return;await run('if(uiGameStarted){render();gl.finish()}');await page.screenshot({path:path.join(out,name+'.png')})};
 const pose=async(x,z,yaw=Math.PI/2,pitch=0)=>{await run('Object.assign(player,{x:'+x+',z:'+z+',y:height9('+x+','+z+')+1.62,yaw:'+yaw+',pitch:'+pitch+'});update(.02);drawMap();updatePresentationHud()')};
 const snapshot=()=>run("localStorage.getItem(CAMPAIGN_SAVE_KEY)");
 const audit=()=>run('({level:activeLevel,paused:uiPaused,locked:!!document.pointerLockElement,rooms:plan311.cells.length,links:plan311.links.length,objects:objects.length,batches:mechanicalRenderBatches.length,nav:f9?.route?.reach.size,pos:[player.x,player.z,player.y],gl:gl.getError()})');
 const clickFloor=async n=>{await page.click('#missionSelectBtn');await page.click('[data-alpha-floor="'+n+'"]');await step(3)};
 try{
  await page.goto('https://hq.mp-shoot.test/',{timeout:120000});await until(()=>window.__test&&mpsAlpha308.ready);
  if(process.env.EARLIER){
   for(let n=1;n<=8;n++){
    if(n!==1)await reload();
    await clickFloor(n);await run('render();gl.finish()');
    const level=await run('activeLevel');console.log('practice',n,level);
    assert.equal(level,n);assert.equal(await run('gl.getError()'),0);
   }
   assert.deepEqual(errors,[]);return;
  }
  if(!process.env.CAMPAIGN){
  await page.click('#missionSelectBtn');await shot('menu');
  await page.click('[data-alpha-floor="9"]');
  await step(.28);
  assert.ok(await run("f9.arrival>0&&player.y>11&&player.y<13.62&&player.pitch< -1"));
  if(process.env.DROP)await shot('descent');
  await step(.52);
  assert.ok(await run("player.y>5&&player.y<7&&player.pitch> -1&&player.pitch<0"));
  if(process.env.DROP)await shot('falling');
  await step(.3);
  assert.ok(await run("!f9.arrival&&Math.abs(player.y-1.62)<.001&&Math.abs(player.pitch)<.001"));
  await shot('start');console.log(await audit());
  assert.ok((await audit()).locked);
  assert.equal(await run('route9().path.at(-1)?.[0]'),-20);
  if(process.env.EDGES){
   await run("activeEffects.redBeret=3600");
   // Exercise the actual input and update pipeline on both sides of each
   // suspension span. Independent probes reset before landing.
   const population=await run(`['gorge','west','narrows'].map(id=>
    objects.filter(o=>o.inferno312===id&&o.petitions313).reduce((sum,o)=>sum+o.petitions313.length,0))`);
   console.log('hands by region',population);assert.ok(population.every(n=>n>=40));
   await pose(19,20,Math.PI);
   const animated=await run(`(()=>{
    const hands=objects.find(o=>o.petitions313);
    render();
    const first=hands.frame313.slice();
    for(let i=0;i<21;i++)update(.02);
    render();gl.finish();
    return [hands.petitions313.length,hands.frame313.some((x,i)=>Math.abs(x-first[i])>.02),gl.getError()];
   })()`);
   assert.deepEqual(animated,[73,true,0]);
   console.log('animated hands',animated);
   const tests=await run(`(()=>{
    const cases=[];
    for(const r of plan311.cells)if(r.span){
     const {L,W,h,point}=r.span;
     for(const side of [-1,1])for(const u of [.22,.5,.77]){
      const [x,,z]=point(L*u,0,(W/2-.44)*side);
      cases.push([x,z,h?(side>0?Math.PI:0):side*Math.PI/2]);
     }
    }
    for(const d of [-1,1]){
     for(const x of [-95,-85,-79,-61,-57])cases.push([x,edge314(x,d)-.33*d,d>0?Math.PI:0]);
     for(const x of [114,124,136])cases.push([x,-5+1.68*d,d>0?Math.PI:0]);
    }
    cases.push([-14,7.5,Math.PI],[168,-30.5,0],[168,20.5,Math.PI],[214,5.5,Math.PI]);
    for(const [x,z,yaw]of cases){
     Object.assign(player,{x,z,y:height9(x,z)+1.62,yaw,pitch:0});
     f9.fall=null;f9.drop=0;
     keys.KeyW=true;
     for(let i=0;i<20&&!f9.fall;i++)update(.02);
     if(!f9.fall)throw Error('Blocked edge '+[x,z,yaw]);
     for(let i=0;i<12;i++)update(.02);
     if(player.y>=f9.fall.y-.5)throw Error('Fall failed '+[x,z]);
    }
    f9.fall=null;
    Object.assign(player,{x:168,z:-23.45,y:8.62,yaw:Math.PI,pitch:0});
    keys.KeyW=true;
    for(let i=0;i<56;i++)update(.02);
    keys.KeyW=false;
    if(f9.fall||Math.abs(player.y-4.62)>.02)throw Error('Balcony step down '+[player.z,player.y]);
    return cases.length;
   })()`);
   console.log(tests,'falls and balcony landing passed');
   await pose(-4,2.2,Math.PI);
   await run('keys.KeyW=true');await step(1.1);await shot('fall');
   await step(1);await shot('lava');
   assert.equal(await run("missionDone&&hp===0&&failureScreen.querySelector('h2').textContent==='LAVA CONTACT'"),true);
   assert.deepEqual(errors,[]);return;
  }
  if(process.env.VIEWS){
   const views=[
    ['reception',-47,5.3,1.58,-.06],['appeal',-18,20.6,2.65,-.04],['counter',-16.45,22.25,2.96,.085],
    ['burn',-34,28,-1.57,-.02],['causeway',4,.5,1.07,-.05],['hq',49,3,1.52,-.025],
    ['risk',57,-36.8,-.69,.01],['radio',86,-67,1.57,.07],['transmit',91.8,-67,1.57,.09],
    ['map',52,-21,1.57,0],['registry',77,53,Math.PI,.15],['square',153,-5,1.57,.07],['guard',165,-6,1.7,.012],
    ['muster',176,-5,1.57,.19],['battery',168,-22,0,.52],['desk',38,1,1.57,.09],
    ['balcony',168,-27,3.03,-.31],['summon',166,-5,1.57,-.18]];
   for(const [name,...p] of views){
    if(!process.env.VIEWS.split(',').includes(name))continue;
    await run("hp=100;armor=50;f9.seen.add('lobby').add('view')");
    if(p[0]>42)await run("f9.seen.add('hub')");
    if(p[0]>42||name==='counter')await run("f9.duty.appeal=true;refreshSigns317()");
    if(name==='registry'||p[0]>140)await run("f9.announced=true;f9.duty.signal=true;refreshSigns317()");
    if(p[0]>140)await run('unlock9()');
    await run("f9.seen.add(room9("+p[0]+","+p[1]+").id)");
    await pose(...p);await step(.32);
    if(name==='summon'){await run('for(const e of guards317())killEnemyFromWorldDamage(e,999)');await step(1.2);}
    if(name==='map')await page.keyboard.press('m');
    await shot(name);console.log(name);
    if(name==='map')await page.keyboard.press('m');
    if(name==='summon'){
     // Chase a warning circle. The detail must signal a new safe spot.
     const side=await run('f9.duty.side');
     await pose(168+12*side,-5);await step(2.3);
     assert.equal(await run("f9.duty.stage==='call'&&f9.duty.side"),-side);
     await step(1.3);
     assert.ok(await run("guards317().length===3&&guards317().every(e=>distance317(e)>18)"));
    }
    assert.equal(await run('gl.getError()'),0);
   }
   assert.deepEqual(errors,[]);return;
  }
  // Walk with the normal movement code, including collision at every step.
  // Keep the actor alive while testing every route in a single run. Combat
  // without immunity, hitscan, ammo and enemy damage are tested in play.cjs.
  await run("activeEffects.redBeret=3600");
  const walk=(...points)=>run(`(()=>{
   keys.KeyW=keys.ShiftLeft=true;
   let count=0;
   try{
    for(const [x,z] of ${JSON.stringify(points)}){
     let i=0;
     while(Math.hypot(x-player.x,z-player.z)>.13){
      if(i++>530||f9.fall||missionDone||uiPaused)throw Error(JSON.stringify({target:[x,z],here:[player.x,player.y,player.z],id:f9.last,paused:uiPaused,fall:f9.fall,done:missionDone}));
      player.yaw=Math.atan2(x-player.x,player.z-z);update(.02);count++;
     }
    }
   }finally{keys.KeyW=keys.ShiftLeft=false}
   return count
  })()`);
  const checkPassages=()=>run(`plan311.links.filter(l=>[-.55,0,.55].some(d=>routeBlocked316(l.x+(l.vertical?d:0),l.z+(l.vertical?0:d),.33))).map(l=>l.a+'-'+l.b)`);
  const original=await snapshot();
  const gateCount=await run(`(()=>{
   if(f9.gates.some(g=>g.amount||!blocked(g.x,g.z,.28)))throw Error('Gate started unsealed');
   if(!blocked(97.5,-4)||blocked(99.4,-4))throw Error('Throne clearance');
   for(const g of f9.gates){
    if(g.muster)continue;
    const {x,z,v,y,h,body}=g;
    for(const side of [-1,1]){
     player.x=x+(v?side*2:0);player.z=z+(v?0:side*2);player.y=y+1.62;
     for(let i=0;i<8;i++)gates316(.02);
     if(!blocked(x,z,.33)||body.sy>=h)throw Error('Early gate collision '+x+','+z);
     for(let i=0;i<60;i++)gates316(.02);
     if(blocked(x,z,.33)||!body.open9||!g.leaf.fpInvisiblePortal)throw Error('Gate blocked '+x+','+z);
     player.x=x;player.z=z;
     for(let i=0;i<165;i++)gates316(.02);
     if(g.amount!==1)throw Error('Crushing gate');
     player.x=-94;player.z=0;player.y=1.62;
     for(let i=0;i<160;i++)gates316(.02);
     if(!blocked(x,z,.33)||g.amount!==0)throw Error('Gate failed to close');
    }
   }
   return f9.gates.filter(g=>!g.muster).length;
  })()`);
  assert.equal(gateCount,17);
  assert.equal(await run('plan311.cells.filter(r=>r.span).length'),10);
  console.log(gateCount,'doors opened from both sides, held and resealed');
  assert.deepEqual(await checkPassages(),[]);
  await walk([-65,0],[-49,0],[-48,-6],[-44,-6],[-44,-10],[-44,-6],[-48,-6],[-48,0],[-48,6],[-37,6],[-37,7],[-28,7],[-28,-1],[-20,-1],[-11,0],[-5,0]);
  console.log('bridge',await audit());
  assert.ok(await run('route9().path.length>1'));
  const retryGear=await run('[f9.checkpoint.kit.health,f9.checkpoint.kit.armour,f9.checkpoint.kit.ammo.smg,f9.checkpoint.kit.ammo.smgReserve]');
  await run('player.yaw=0;keys.KeyW=true');await step(3);
  assert.equal(await run('!!f9.fall&&missionDone'),true);
  await page.click('#failureRestartBtn',{timeout:45000});await step(.8);
  assert.equal(await run('f9.last'), 'view');
  assert.deepEqual(await run('[hp,armor,smgAmmo,smgReserve]'),retryGear);
  assert.equal(await run('!f9.fall&&!f9.order&&!blocked(102,-5)&&Math.hypot(player.x+20,player.z+1)<.2'),true);
  console.log('gallery checkpoint, gear and pending order restored');
  await walk([-18,0],[-18,22],[-16,23]);
  assert.match(await run('prompt9()'),/APPEAL/);
  await page.keyboard.press('e');
  assert.ok(await run("f9.duty.appeal&&!f9.duty.signal&&route9().path.length>10"));
  await walk([-18,23],[-18,28],[-34,28],[-38,28],[-18,28],[-18,22],[-1,22],[-1,20],[9,20],[9,0],[-18,0]);
  console.log('south loop',await audit());
  await walk([-11,0],[9,0],[9,20],[-1,20],[9,20],[37,20],[37,0],[44,0],[37,0],[10,0],[44,0]);
  console.log('causeway',await audit());
  await page.keyboard.press('m');assert.equal(await run('f9.map&&!planPanel9.hidden'),true);await shot('map-walk');
  await page.keyboard.press('m');
  await walk([50,0],[50,-13],[53,-13],[53,-19],[59,-19],[59,-32],[56,-32],[56,-40],[60,-40],[60,-67],[84,-67],[94,-67]);
  assert.match(await run('prompt9()'),/TRANSMIT/);
  await page.keyboard.press('e');
  assert.ok(await run("clearance317()&&!f9.duty.burn&&route9().path.length>10"));
  await walk([84,-67],[84,-31]);
  console.log('north loop',await audit());
  await walk([69,-31],[56,-31],[69,-31],[69,-21],[59,-20],[69,-20],[69,-31],[84,-31],[79.5,-31],[79.5,-20],[69,-20],[81,-20],[84,-20],[84,-11],[99,-11],[99,-5],[101,-5]);
  assert.equal(await run("blocked(102,-5)"),false);
  await walk([104,-5]);
  const cp=await run('f9.checkpoint.x');
  await run("player.yaw=Math.PI/2;keys.KeyW=keys.ShiftLeft=true");await step(25);
  await run("keys.KeyW=keys.ShiftLeft=false");
  const laps=await run("({x:player.x,z:player.z,m:f9.hall.walked,phase:f9.hall.phase,noticed:f9.hall.noticed,cp:f9.checkpoint.x,route:route9().path.length})");
  console.log('impossible distance',laps);
  assert.ok(laps.x===105.25&&laps.m>80&&laps.noticed&&laps.route>0);
  assert.equal(laps.cp,cp);
  assert.ok(Math.abs(laps.m%5-laps.phase)<.000001);
  assert.ok(await run("route9().path.every(([x])=>x<=106)&&!routeFloor313(110,-5)&&!prompt9().startsWith('E ')"));
  await page.keyboard.press('e');assert.equal(await run("f9.order"),false);
  await page.keyboard.press('m');assert.ok(await run('f9.map'));
  await step(.5);await page.keyboard.press('m');
  assert.equal(await run("f9.seen.has('corridor')||f9.order"),false);
  await step(1);assert.equal(await run('f9.hall.phase'),laps.phase);
  await shot('loop');
  await run("player.yaw=-Math.PI/2");await shot('return-view');
  const stepsOut=await walk([101,-5]);
  assert.ok(stepsOut<65);
  assert.equal(await run('f9.last'),'exec');
  console.log('exit at 1m beyond entrance in',stepsOut*.02,'seconds');
  // Face the entrance and back into the repeating hall along a side wall.
  await walk([101,-4],[104,-4]);
  await run('player.yaw=-Math.PI/2;keys.KeyS=true');await step(4);await run('keys.KeyS=false');
  assert.ok(await run('player.x===105.25&&Math.abs(player.z+4)<.18&&!f9.order'));
  await walk([100,-4]);
  await walk([99,-5],[99,-11],[81,-11],[81,-5],[66,-5],[51,-5],[50,0],[50,13],[48,13],[48,21],[58,21]);
  await run("player.yaw=2.27;player.pitch=.24");await shot('stacks');
  console.log('archive',await audit());
  await walk([58,29],[77,29],[96,29],[77,29],[77,37],[73,37],[73,46],[73,37],[81,37],[81,46],[81,37],[77,37],[77,56.5]);
  console.log('registry',await audit(),await run('hintEl.textContent'));
  assert.match(await run('hintEl.textContent'),/COLLECT POSTING/);
  await page.keyboard.press('e');await step(.2);
  assert.equal(await run('f9.order&&routeFloor313(110,-5)&&route9().path.at(-1)[0]===154'),true);
  assert.deepEqual(await checkPassages(),[]);
  console.log('after order',await audit());
  await run("hp=0;missionDone=true;showFailure()");
  await page.click('#failureRestartBtn');await step(.3);
  assert.equal(await run("f9.order&&f9.last==='index'&&!blocked(102,-5)"),true);
  await walk([59,56],[59,21],[95,21],[95,56],[80,56],[95,56],[95,21],[88,21],[88,2],[99,2],[99,-5]);
  await run('player.yaw=Math.PI/2');await shot('unlock');
  await walk([106,-5]);
  assert.ok(await run("f9.order&&f9.checkpoint.x===107&&f9.hall.phase===0"));
  await walk([138,-5],[153,-5],[153,-27],[184,-27],[184,17],[153,17],[153,-5],[183,-5]);
  assert.ok(await run("f9.duty.stage==='first'&&blocked(186,-5)&&guards317().length===5"));
  const dismiss=async()=>run("for(const e of guards317())killEnemyFromWorldDamage(e,999)");
  await dismiss();await step(.24);
  assert.equal(await run('f9.duty.stage'),'call');
  assert.ok(await run("f9.marks317.every((o,i)=>!o.fpInvisiblePortal&&o.x===reserveSites317(f9.duty.side)[i][1])"));
  await step(3.25);
  assert.ok(await run("f9.marks317.every(o=>o.fpInvisiblePortal)"));
  assert.ok(await run("f9.duty.stage==='second'&&guards317().length===3&&guards317().every(e=>distance317(e)>8&&!blocked(e.x,e.z,.33))&&blocked(186,-5)"));
  console.log('first detail, incoming warning and three reserves passed');
  await dismiss();await step(1.5);
  assert.ok(await run("f9.duty.stage==='clear'&&!blocked(186,-5)&&route9().path.at(-1)[0]===213"));
  await walk([188,-5],[212,-5]);
  await run('player.yaw=Math.PI/2');await shot('arrive');
  assert.match(await run('hintEl.textContent'),/THRESHOLD/);
  console.log('threshold',await audit());
  assert.deepEqual(await run('plan311.cells.filter(r=>!f9.seen.has(r.id)).map(r=>r.id)'),[]);
  await page.keyboard.press('e');assert.equal(await run('missionDone'),true);await shot('debrief');
  assert.equal(await snapshot(),original);
  await page.click('#again9');await step(1);
  assert.equal(await run('f9.last'), 'transfer');
  console.log('practice, route and replay passed');
  if(process.env.ROUTE_ONLY)return;
  }
  // CAMPAIGN
  await run("campaign=emptyCampaign();campaign.resumeFloor=8;campaign.levels.floor7={completed:true,ndi20Ids:[],exitLoadout:alphaLoadout308(8)};alphaPractice308=false;writeCampaign()");
  await reload();
  await page.click('#continueBtn191');await step(2.8);
  assert.equal(await run('activeLevel'),8);
  // Supply the post-boss state. Exercise the actual descent, debrief and resume.
  await run("f8.bossDead=true;f8.phase='victory';f8.breached=true;f8.reassignment305={released:true,open:1};f8.transfer305.victorySeen=true;Object.assign(player,{x:223,z:60,y:1.62});hp=73;armor=29;smgAmmo=7;smgReserve=54;f8TransferBegin305()");
  await step(4.8);
  assert.equal(await run('f8.transfer305.arrived&&missionDone'),true);
  await shot('f8finish');
  const saved=await snapshot(),ending=JSON.parse(saved);
  console.log('F8 completed',ending.resumeFloor,ending.levels.floor8?.completed);
  assert.equal(ending.levels.floor8.completed,true);
  const gear=()=>run('[activeLevel,hp,armor,smgAmmo,smgReserve]');
  await page.click('#chute9');await step(1);
  console.log('from chute',await gear());assert.ok((await audit()).locked);
  assert.deepEqual(await gear(),[9,73,29,7,54]);assert.equal(await snapshot(),saved);
  await shot('f9start');
  await reload();
  console.log('resume',await page.locator('#continueBtn191').textContent());
  await page.click('#continueBtn191');await step(1);
  assert.deepEqual(await gear(),[9,73,29,7,54]);assert.equal(await snapshot(),saved);
  await reload();
  await page.click('#missionSelectBtn');await page.check('#alphaFloorWeapons310');
  await page.click('[data-alpha-floor="9"]');await step(1);
  assert.ok((await audit()).locked);assert.equal(await run('ownedWeapons.size'),9);assert.equal(await snapshot(),saved);
  console.log('campaign inventory, save isolation and all weapons passed');
  assert.deepEqual(errors,[]);
 } finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
