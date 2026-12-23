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
 const shot=async name=>{if(process.env.NO_SHOTS)return;await run('if(uiGameStarted){render();gl.finish()}');await page.screenshot({path:path.join(out,name+'.png')})};
 const pose=async(x,z,yaw=Math.PI/2,pitch=0)=>{await run('Object.assign(player,{x:'+x+',z:'+z+',y:height9('+x+','+z+')+1.62,yaw:'+yaw+',pitch:'+pitch+'});update(.02);drawMap();updatePresentationHud()')};
 const audit=()=>run('({level:activeLevel,paused:uiPaused,locked:!!document.pointerLockElement,rooms:plan311.cells.length,links:plan311.links.length,objects:objects.length,batches:mechanicalRenderBatches.length,nav:f9?.route?.reach.size,pos:[player.x,player.z,player.y],gl:gl.getError()})');
 try{
  await page.goto('https://hq.mp-shoot.test/',{timeout:120000});await until(()=>window.__test&&mpsAlpha308.ready);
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
  const validate=()=>run(`(()=>{
   const invalid=enemies.filter(e=>e.alive&&(!stand317(e,e.x,e.z)||blocked(e.x,e.z,.28)));
   const bad=gameplayPickups.filter(p=>p.authored&&(!room9(p.x,p.z)||blocked(p.x,p.z,.33)));
   return [...invalid,...bad].map(e=>[e.kind||e.type,e.x,e.z]);
  })()`);
  assert.deepEqual(await validate(),[]);
  console.log('defenders, supplies',await run('[enemies.length,gameplayPickups.length]'));
  // Look down a real firing lane and fire live C8 rounds through the engine.
  await pose(-42,6,1.57);
  const first=await run(`(()=>{
   const e=enemies[0];
   for(let i=0;i<15&&e.alive;i++){
    player.pitch=Math.atan2(e.y-player.y,distance317(e));
    player.yaw=Math.atan2(e.x-player.x,player.z-e.z);
    if(shootRay()?.enemy!==e)return [false,e.kind,shootRay()?.t];
    fireSMG();
    for(let j=0;j<5;j++)update(.02);
   }
   return [!e.alive,kills,smgAmmo,score];
  })()`);
  console.log('C8',first);assert.ok(first[0]&&first[1]===1);
  await step(7);console.log('under fire',await run('[hp,armor,missionDone]'));
  assert.ok(await run('hp+armor<150'));
  // Check both wings and optional support, including denied interactions.
  const use=async(x,z)=>{await pose(x,z);const a=await run('prompt9()');await page.keyboard.press('e');await step(.04);return a};
  console.log(await use(76,57));assert.equal(await run('f9.order'),false);
  assert.match(await use(94,-67),/TRANSMIT/);
  assert.match(await use(94,-67),/VERIFIED/);
  assert.match(await use(76,57),/GRIEVANCES/);
  assert.match(await use(-38,28),/BURN/);
  assert.match(await use(-16,23),/APPEAL/);
  assert.equal(await run('clearance317()&&f9.duty.burn'),true);
  const cp=await run('JSON.stringify(f9.checkpoint)');
  await run('armor=0;hp=0');await step(.08);
  assert.ok(await run('missionDone&&uiPaused'));
  await page.click('#failureRestartBtn',{timeout:60000});await step(.1);
  assert.equal(await run('JSON.stringify(f9.checkpoint)'),cp);
  assert.ok(await run('kills===1&&!enemies[0].alive&&f9.duty.burn&&clearance317()&&gameplayPickups.length===f9.checkpoint.supplies.length'));
  console.log('reverse order, burn and retry passed');
  assert.match(await use(76,57),/COLLECT/);
  await pose(183.7,-5);await step(1.2);
  assert.ok(await run('blocked(186,-5)&&guards317().length===5'));
  // Direct shots from a clear angle on the correct deck. Use the same impact /
  // kill route as gameplay. The end trigger must stay locked until clear.
  const kill=()=>run(`(()=>{
   const results=[];
   for(const e of guards317()){
    const y=height9(e.x,e.z);
    let found=false;
    for(let k=0;k<20&&!found;k++){
     const a=e.facing+k*.31,x=e.x-Math.sin(a)*2.48,z=e.z+Math.cos(a)*2.48;
     if(height9(x,z)!==y||blocked(x,z,.32))continue;
     Object.assign(player,{x,z,y:y+1.62,yaw:Math.atan2(e.x-x,z-e.z),pitch:Math.atan2(e.y-y-1.62,2.48)});
     if(shootRay()?.enemy===e)found=true;
    }
    if(!found)throw Error('No shot at '+[e.kind,e.x,e.z]);
    for(let i=0;i<30&&e.alive;i++)impact(shootRay(),1,'smg');
    results.push([e.kind,e.alive,e.x,e.z]);
   }
   return results;
  })()`);
  console.log('parade',await kill());await step(1.4);
  assert.ok(await run("!blocked(186,-5)&&f9.duty.stage==='clear'&&!guards317().length&&enemies.length===35"));
  assert.match(await use(213,-5),/THRESHOLD/);assert.equal(await run('missionDone'),true);
  console.log('roster bypass and victory passed');
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
