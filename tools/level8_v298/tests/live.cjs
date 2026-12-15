const fs=require('fs'),http=require('http'),assert=require('assert/strict'),{chromium}=require('playwright');
const path=require('path'),repo=path.resolve(__dirname,'../../..'),root=process.env.MP_SHOOT_TEST_OUTPUT||path.join(require('os').tmpdir(),'mp-shoot-v298-tests'),file=path.join(repo,'MP_SHOOT_V14_6B_298_CEREMONIAL_INFERNO.html');fs.mkdirSync(root,{recursive:true});let source=fs.readFileSync(file,'utf8'),i=source.lastIndexOf('})();');source=source.slice(0,i)+'window.__test={run:s=>eval(s)};'+source.slice(i);const server=http.createServer((q,r)=>{r.setHeader('Content-Type','text/html');r.end(source)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];page.on('pageerror',e=>{errors.push(e.message);console.log('PAGEERROR',e.message)});await page.addInitScript(()=>requestAnimationFrame=()=>1);await page.goto('http://127.0.0.1:'+server.address().port);const run=s=>page.evaluate(s=>__test.run(s),s);await page.waitForFunction(()=>__test.run('crawler226.ready&&polopsWO246.ready'),{},{timeout:60000});await page.click('#missionSelectBtn');await page.click('#previewF8_294');
 const step=t=>run(`for(let i=0;i<${Math.ceil(t/.025)};i++)update(.025)`),clear=()=>run('for(const e of enemies)e.alive=false;enemyProjectiles.length=0');
 const reset=async()=>{await run('startLevel8(null,true)');await step(2.5);await clear()};
 const use=async(id)=>{assert(await run(`(()=>{const p=f6.controls[${JSON.stringify(id)}];Object.assign(player,{x:p.x,z:p.z,y:1.62});return nearUseInteractable()===p})()`),'actual E target '+id);await run('interact()');};
 const walk=async(x,z,gx,gz)=>{const v=await run(`(()=>{Object.assign(player,{x:${x},z:${z},y:1.62,pitch:0});const path=findNavPath(${x},${z},${gx},${gz});if(!path.length)return {error:'no path'};let error=null;keys.KeyW=true;for(const p of path){let n=0;while(Math.hypot(p[0]-player.x,p[1]-player.z)>.16&&n++<150){player.yaw=Math.atan2(p[0]-player.x,player.z-p[1]);update(.015);if(missionDone){error='failed '+f8.phase;break;}}if(n>=150)error='stuck';if(error)break;}keys.KeyW=false;return {error,x:player.x,z:player.z,phase:f8.phase,remaining:f8.remaining};})()`);assert.equal(v.error,null,JSON.stringify({x,z,gx,gz,...v}));return v;};



 await step(2.5);await page.waitForFunction(()=>__test.run('chiefSheet296.ready'),{},{timeout:60000});
 await run(fs.readFileSync(path.join(__dirname,'driver.js'),'utf8'));
 const go=async(x,z,t=25,bossOnly=false)=>{const r=await run(`testGo298(${x},${z},${t},true,${bossOnly})`);console.log('LIVE',JSON.stringify(r));assert(r.hp>0&&!await run('missionDone'),JSON.stringify(r));assert(Math.hypot(x-r.x,z-r.z)<1.1||bossOnly,JSON.stringify(r));return r;};

 await run(`uiDifficulty=${JSON.stringify(process.env.MP_SHOOT_DIFFICULTY||'standard')};uiEnemyDamage=uiDifficulty==='hard'?1.35:uiDifficulty==='recruit'?.75:1;startLevel8(null,false)`);await step(2.5);
 const xy=async(x,z,t=90)=>{const p=await run(`[X297(${x}),Z297(${z})]`);return go(...p,t);};
 const nativeUse=async(id)=>{assert(await run(`nearUseInteractable()===f6.controls[${JSON.stringify(id)}]`),'native E '+id);await run('interact()');};
 for(const p of [[-85,0],[-64,0],[-14,-9],[-64,-26],[-61,-44],[-49,-54],[-22,-54],[8,-70]])await xy(...p);await nativeUse('warrant297');
 for(const p of [[29,-56],[33,-48],[33,-31],[0,-31],[-33,-31],[-33,-12],[-14,-9],[0,30],[0,46],[-34,47],[-34,64],[-55,64],[-58,73],[-34,64],[-34,80],[-24,89],[10,87]])await xy(...p);await nativeUse('pressure297');await step(1.7);
 for(const p of [[40,89],[40,66],[52,62],[52,31],[40,10],[66,0],[60,-27],[84,-25],[84,-40],[60,-39],[42,-39],[48,-61],[42,-39],[66,0]])await xy(...p);
 console.log('PASS live exploration of both wings, gallery circuit, thermal loop and command before containment',await run('({hp,armor,kills,visited:f8.macro297.visited.length,flags:f8.macro297,phase:f8.phase,ammo:smgAmmo+smgReserve})'));assert.equal(await run('f8.phase'),'explore');
 for(const [x,z,t]of [[104,0,25],[114,0,15],[129.5,0,13],[148,10,20],[148,25,15],[148,33,12],[130,33,20],[110,33,15],[96,33,15]])await go(x,z,t);
 assert(await run('f8.phase==="relay"'));await go(91,38,8);await go(100,38,8);await go(96,40.8,7);await step(1.2);await go(96,53,15);await go(117,60,18);await go(135,60,15);assert(await run('f8.breached'));await go(146,64,10);await go(154,64,8);await go(146,61,8);await go(150,64,8);await go(164,60,12);await go(178,60,10);assert(await run('f8.sgt?.alive'));
 const points=[[183,56],[199,68],[183,68],[199,56],[192,53],[192,47],[191,63]];for(let i=0;i<55&&!await run('f8.bossDead');i++){await go(...points[i%points.length],3.2,true);}
 assert(await run('f8.bossDead&&!bossShield'));console.log('PASS normal-health full live route, six shutters and actual C8 boss victory',await run('({hp,armor,kills,reserves:f8.sgt.sgt.reserves,ammo:smgAmmo+smgReserve,phase:f8.phase})'));
 await go(224.8,59.8,20);assert(await run('nearUseInteractable()===f6.controls.exit'));await run('interact()');await step(3.5);assert(await run('missionDone&&campaign.levels.floor8.completed'));console.log('PASS actual service-lift completion and campaign save');assert.equal(await run('gl.getError()'),0);assert.deepEqual(errors,[]);
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
