const fs=require('fs'),http=require('http'),assert=require('assert/strict'),{chromium}=require('playwright');
const path=require('path'),repo=path.resolve(__dirname,'../../..'),root=process.env.MP_SHOOT_TEST_OUTPUT||path.join(require('os').tmpdir(),'mp-shoot-v299-tests'),file=path.join(repo,'MP_SHOOT_V14_6B_299_RELAY_BULKHEAD.html');fs.mkdirSync(root,{recursive:true});let source=fs.readFileSync(file,'utf8'),i=source.lastIndexOf('})();');source=source.slice(0,i)+'window.__test={run:s=>eval(s)};'+source.slice(i);const server=http.createServer((q,r)=>{r.setHeader('Content-Type','text/html');r.end(source)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];page.on('pageerror',e=>{errors.push(e.message);console.log('PAGEERROR',e.message)});await page.addInitScript(()=>requestAnimationFrame=()=>1);await page.goto('http://127.0.0.1:'+server.address().port);const run=s=>page.evaluate(s=>__test.run(s),s);await page.waitForFunction(()=>__test.run('crawler226.ready&&polopsWO246.ready'),{},{timeout:60000});await page.click('#missionSelectBtn');await page.click('#previewF8_294');
 const step=t=>run(`for(let i=0;i<${Math.ceil(t/.025)};i++)update(.025)`),clear=()=>run('for(const e of enemies)e.alive=false;enemyProjectiles.length=0');
 const reset=async()=>{await run('startLevel8(null,true)');await step(2.5);await clear()};
 const use=async(id)=>{assert(await run(`(()=>{const p=f6.controls[${JSON.stringify(id)}];Object.assign(player,{x:p.x,z:p.z,y:1.62});return nearUseInteractable()===p})()`),'actual E target '+id);await run('interact()');};
 const walk=async(x,z,gx,gz)=>{const v=await run(`(()=>{Object.assign(player,{x:${x},z:${z},y:1.62,pitch:0});const path=findNavPath(${x},${z},${gx},${gz});if(!path.length)return {error:'no path'};let error=null;keys.KeyW=true;for(const p of path){let n=0;while(Math.hypot(p[0]-player.x,p[1]-player.z)>.16&&n++<150){player.yaw=Math.atan2(p[0]-player.x,player.z-p[1]);update(.015);if(missionDone){error='failed '+f8.phase;break;}}if(n>=150)error='stuck';if(error)break;}keys.KeyW=false;return {error,x:player.x,z:player.z,phase:f8.phase,remaining:f8.remaining};})()`);assert.equal(v.error,null,JSON.stringify({x,z,gx,gz,...v}));return v;};



 await step(2.5);await clear();
 await run(fs.readFileSync(path.join(repo,'tools/level8_v298/tests/driver.js'),'utf8'));
 console.log('GATE',await run('({x:f6.gates.S3.x,z:f6.gates.S3.z,base:f6.gates.S3.y-f6.gates.S3.sy/2,h:f6.gates.S3.sy,w:f6.gates.S3.openingWidth})'));
 assert(await run('f6.gates.S3.x===104&&f6.gates.S3.y-f6.gates.S3.sy/2===0&&groundHeight(104,33)===0&&groundHeight(120,33)===4'));
 assert(await run('!Object.values(f6.gates).some(d=>d.x===116&&d.z===33)'));
 await run('f6.gates.S3.open=f6.gates.S3.target=0;Object.assign(player,{x:127.8,z:32.7,y:5.62})');
 assert(await run('findNavPath(player.x,player.z,108,33).length>0&&!findNavPath(player.x,player.z,96,33).length'));
 assert(await run('!lineClear3D(102,1.62,33,106,2.12,33)'));
 const ramp=await run('testGo298(108,33,10)');assert(ramp.hp>0&&Math.hypot(ramp.x-108,ramp.z-33)<.8);console.log('PASS old catwalk crossing clear; continuous ramp; closed relay bulkhead blocks nav and shared shot/LOS rays');
 await run('f6.gates.S3.open=f6.gates.S3.target=1');assert(await run('lineClear3D(102,1.62,33,106,2.12,33)'));const room=await run('testGo298(96,33,8)');assert(room.hp>0&&Math.hypot(room.x-96,room.z-33)<.8);console.log('PASS open lower threshold enters relay on foot');
 for(const difficulty of ['standard','hard']){
 await run(`uiDifficulty=${JSON.stringify(difficulty)};uiEnemyDamage=uiDifficulty==='hard'?1.35:1;delete campaignLevel().checkpoint297;startLevel8(null,false)`);await step(2.5);
 await run('for(const e of enemies)if(!["lockA","lockB"].includes(e.f8Role296))e.alive=false;Object.assign(f8.macro297,{warrant:true,pressure:true,command:true});Object.assign(player,{x:108.3,z:0,y:1.62});f8StartLock296("A")');
 const go=async(x,z,t=15)=>{const r=await run(`testGo298(${x},${z},${t},true)`);console.log('RACE',difficulty,JSON.stringify(r));assert(r.hp>0&&!await run('missionDone'));assert(Math.hypot(x-r.x,z-r.z)<1);return r;};
 for(const [x,z]of [[114,0],[129.5,0],[148,10],[148,25],[148,33],[130,33],[110,33]])await go(x,z);
 assert.equal(await run('f8.phase'),'lockA');await go(96,33);assert.equal(await run('f8.phase'),'relay');assert(await run('f8.plans.every(p=>p.passed)&&f8.lockClock<(uiDifficulty==="hard"?37.8:42)'));
 for(const [x,z]of [[91,38],[100,38],[96,40.8],[96,53],[117,60],[135,60],[146,64]])await go(x,z);
 assert(await run('f8.breached&&f8.phase==="recovery"'));console.log('PASS actual Standard/Hard late route: six barriers, new relay threshold, supplies and second containment half',difficulty);
 }
 // Deadline checks isolate S3 after S1/S2 have been legitimately crossed in the live routes above.
 const setup=async(x)=>{await reset();await run(`Object.assign(f8.macro297,{warrant:true,pressure:true,command:true});Object.assign(player,{x:${x},z:33,y:groundHeight(${x},33)+1.62});f8StartLock296("A");f8.plans[0].passed=f8.plans[1].passed=true;f8.plans[2].began=0;f8.lockClock=f8.plans[2].deadline-.01`);};
 await setup(105.5);await step(.7);assert(await run('missionDone&&f8.failKind==="contained"&&f6.gates.S3.open===0'));console.log('PASS missed new threshold deadline seals physical leaf before failure');
 await run('f8Retry294()');assert(await run('!missionDone&&f8.phase==="explore"&&player.x===108.3&&player.z===0&&f8.macro297.warrant&&f8.macro297.pressure'));console.log('PASS S3 failure preserves safe pre-containment retry and both objectives');
 await setup(103.4);assert(await run('!f8Passed296("S3")'));await setup(103.1);await step(.025);assert(await run('!missionDone&&f8.plans[2].passed'));console.log('PASS full-body crossing wins on deadline frame at the actual new door plane');
 await reset();const tease=await run('gameplayPickups.find(p=>p.tag==="F8_SECRET_CELL")');assert(tease&&tease.x===150&&tease.z===49);await run('Object.assign(player,{x:146.5,z:34.4,y:5.62})');assert(await run('!findNavPath(player.x,player.z,150,49).length'));console.log('PASS visible-before-reachable LIDAR cell retained at original position; no direct walkable shortcut');
 await run('render();drawWeapon();gl.finish()');assert.equal(await run('gl.getError()'),0);assert.deepEqual(errors,[]);
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
