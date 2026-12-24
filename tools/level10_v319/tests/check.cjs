const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../../..'),out=process.env.OUT||'/tmp/v319';
fs.mkdirSync(out,{recursive:true});
let html=fs.readFileSync(path.join(root,'MP_SHOOT_V14_6B_319_COMPASSIONATE_LEAVE.html'),'utf8');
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
  await click('#missionSelectBtn');await click('[data-alpha-floor="10"]');await step(.1);
  await check('activeLevel===10&&plan311.cells.length===14&&f9.bureau.cages.length===3');
  console.log('Loaded',await run('[objects.length,plan311.links.length,enemies.length]'));
  if(process.env.VIEWS){
   await run("hudToast=()=>{};f9.seen=new Set(plan311.cells.map(c=>c.id));hp=armor=100");
   for(const [name,...args] of [
    ['gate',-20.4,0,1.57,.18],['ribs',-16,0,1.57,.25],['march',28,0,1.57,.06],
    ['ash',10,13,Math.PI,.04],['discipline',16,40,Math.PI+.12,.27],['petition',27.8,-47,1.57,.09],
    ['hands',35,-46.6,1.57,.15],['court',49,-47,1.14,.19],['desk',60,-41,0,.25]]){
    if(process.env.VIEWS.split(',').includes(name)){await pose(...args);await shot(name);}
   }
   await pose(60,-45,0,.35);await page.keyboard.press('m');await shot('map');await page.keyboard.press('m');
   await pose(60,-48.6,0,.35);await use();await clear('leave');await step(1.46);await pose(60,-41,0,.23);await shot('freed');
   await run("f9.duty.mask=7;updateLinks318()");await pose(111,0);
   await run("hit318(500)");await step(2);await pose(117,7,Math.PI+.38,.24);await shot('balcony');
   assert.deepEqual(errors,[]);return;
  }
  await run('activeEffects.redBeret=3600');
  await check("enemies.concat(gameplayPickups).every(e=>!blocked(e.x,e.z,.32)&&room9(e.x,e.z))");
  const retry=async()=>{await run('hp=armor=0');await step(.14);await click('#failureRestartBtn');await step(.35)};
  const verify=async n=>{
   await run('f9.co.turn=3;order318(f9.co)');
   await check(n?"f9.co.pattern==='summon'":"f9.co.pattern==='absent'");
   await step(2.1);await check("enemies.filter(e=>e.post317?.group==='office'&&!e.co318).length==="+n);
  };
  await walk([-23,0],[10,0]);await clear('rotunda');
  await walk([10,-47]);await clear('admin');
  await walk([25,-47],[42,-47],[60,-47]);
  await check("f9.last==='leave'&&route9().path.length>=2&&f9.duty.leave===0");
  await walk([60,-48.7]);await use();await use();
  await check("detail319().length===3&&f9.duty.leave===1&&detail319().every(e=>!blocked(e.x,e.z,.33)&&stand317(e,e.x,e.z))");
  console.log('PASS two bridges, desk, roster, no duplicate reinforcements');
  await clear('leave');await step(.18);
  const pts=await run('score');
  await check("f9.duty.leave===2&&f9.duty.mask===0&&blocked(76,0,.35)&&f9.checkpoint.x===60&&gameplayPickups.filter(p=>p.tag.startsWith('LEAVE_')).length===3");
  await use();await step(4);
  await check('f9.bureau.cages.every(c=>c.o.fpInvisiblePortal&&c.body.open9)&&score==='+pts);
  await retry();
  await check("f9.duty.leave===2&&detail319().length===0&&player.x===60&&f9.bureau.cages.every(c=>c.o.fpInvisiblePortal)");
  await walk([70,-47],[70,-25],[70,-12.5],[68,-12]);await clear('strategy');
  await walk([68,-8]);await use();await check('f9.duty.mask===4');
  console.log('PASS liberation, reward, checkpoint, Operations return');
  await walk([68,-12],[70,-13],[70,-27],[70,-47],[52,-47],[29,-47],[10,-47],[10,-53.7]);
  await use();await check('f9.duty.mask===5');
  await walk([10,-47],[10,0],[10,40]);await clear('discipline');await walk([10,53.6]);await use();await step(1.5);
  await check("f9.duty.mask===7&&!blocked(76,0,.25)");
  await walk([10,26],[10,0],[50,0],[50,-7],[68,-7],[68,0],[91,0],[104,0]);await verify(0);
  await check('f9.duty.leave===2&&f9.duty.stage==="fight"');
  console.log('PASS reverse loop, all chains, CO detail absent');
  for(let i=1;i<=3;i++){await run('hit318(1000)');await step(2);}
  await step(2);
  await check("missionDone&&uiPaused&&document.querySelector('#summary').textContent.includes('leave granted')");
  await click('#again10');await step(.2);await check('f9.duty.leave===0&&f9.duty.mask===0');
  await run('f9.duty.mask=7;updateLinks318()');await pose(101,0);await verify(2);
  await check("localStorage.getItem(CAMPAIGN_SAVE_KEY)===null");
  assert.deepEqual(errors,[]);console.log('PASS debrief, replay, ordinary CO detail, practice save policy');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
