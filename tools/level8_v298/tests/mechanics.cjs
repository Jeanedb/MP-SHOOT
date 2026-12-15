const fs=require('fs'),http=require('http'),assert=require('assert/strict'),{chromium}=require('playwright');
const path=require('path'),repo=path.resolve(__dirname,'../../..'),root=process.env.MP_SHOOT_TEST_OUTPUT||path.join(require('os').tmpdir(),'mp-shoot-v298-tests'),file=path.join(repo,'MP_SHOOT_V14_6B_298_CEREMONIAL_INFERNO.html');fs.mkdirSync(root,{recursive:true});let source=fs.readFileSync(file,'utf8'),i=source.lastIndexOf('})();');source=source.slice(0,i)+'window.__test={run:s=>eval(s)};'+source.slice(i);const server=http.createServer((q,r)=>{r.setHeader('Content-Type','text/html');r.end(source)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];page.on('pageerror',e=>{errors.push(e.message);console.log('PAGEERROR',e.message)});await page.addInitScript(()=>requestAnimationFrame=()=>1);await page.goto('http://127.0.0.1:'+server.address().port);const run=s=>page.evaluate(s=>__test.run(s),s);await page.waitForFunction(()=>__test.run('crawler226.ready&&polopsWO246.ready'),{},{timeout:60000});await page.click('#missionSelectBtn');await page.click('#previewF8_294');
 const step=t=>run(`for(let i=0;i<${Math.ceil(t/.025)};i++)update(.025)`),clear=()=>run('for(const e of enemies)e.alive=false;enemyProjectiles.length=0');
 const reset=async()=>{await run('startLevel8(null,true)');await step(2.5);await clear()};
 const use=async(id)=>{assert(await run(`(()=>{const p=f6.controls[${JSON.stringify(id)}];Object.assign(player,{x:p.x,z:p.z,y:1.62});return nearUseInteractable()===p})()`),'actual E target '+id);await run('interact()');};
 const walk=async(x,z,gx,gz)=>{const v=await run(`(()=>{Object.assign(player,{x:${x},z:${z},y:1.62,pitch:0});const path=findNavPath(${x},${z},${gx},${gz});if(!path.length)return {error:'no path'};let error=null;keys.KeyW=true;for(const p of path){let n=0;while(Math.hypot(p[0]-player.x,p[1]-player.z)>.16&&n++<150){player.yaw=Math.atan2(p[0]-player.x,player.z-p[1]);update(.015);if(missionDone){error='failed '+f8.phase;break;}}if(n>=150)error='stuck';if(error)break;}keys.KeyW=false;return {error,x:player.x,z:player.z,phase:f8.phase,remaining:f8.remaining};})()`);assert.equal(v.error,null,JSON.stringify({x,z,gx,gz,...v}));return v;};




 await step(2.5);await clear();
 assert(await run('Object.values(f6.gates).filter(d=>d.defaultClosed298).every(d=>d.open===0&&d.target===0)'));
 assert(await run('Object.values(f6.gates).filter(d=>d.blast298).every(d=>doorBox(d).t===f8EntranceArt298().leaf&&d.sy>=10)'));
 assert(await run('[[178,55],[204,65],[182,50],[184,73]].every(([x,z])=>!objects.some(o=>o.sy<.1&&o.y>-.1&&o.y<.1&&x>o.x-o.sx/2+.01&&x<o.x+o.sx/2-.01&&z>o.z-o.sz/2+.01&&z<o.z+o.sz/2-.01))'));
 console.log('PASS moat has no legacy floor decal covering its openings');
 console.log('PASS actual Level 7 crest leaves and default-closed ordinary steel doors');
 await run('Object.assign(player,{x:173,z:60,y:1.62});f8.phase="boss";f8.bridgeDue298=0;f8BridgesTick298(.01);');
 assert.equal(await run('f8.bridges298[0].mode'),'warn');
 await run('Object.assign(player,{x:178,z:60});for(let i=0;i<200;i++)f8BridgesTick298(.025)');
 assert(await run('f8.bridges298[0].mode==="warn"&&f8.bridges298[0].u===0'));
 await run('Object.assign(player,{x:173,z:60});const e=enemies[0];Object.assign(e,{alive:true,x:178,z:60});for(let i=0;i<200;i++)f8BridgesTick298(.025)');
 assert(await run('f8.bridges298[0].mode==="warn"&&f8.bridges298[0].u===0'));await clear();
 console.log('PASS player and live enemy delay the lift safely');
 await run('for(let i=0;i<60;i++)f8BridgesTick298(.025)');
 assert(await run('f8.bridges298[0].u===1&&groundHeight(178,60)===-6&&f8Lava296(178,60)'));
 assert(await run('f8.bridges298[0].o.mesh.bounds[4]>3.99&&f8.bridges298.filter(b=>b.u>0).length===1'));
 assert(await run('(()=>{const b=f8.bridges298[0];return !!rayBox(175,1.6,60,1,0,0,b.proxy)&&!rayBox(179,1.6,60,1,0,0,b.proxy)&&segmentCollision(175,1.6,60,177,1.6,60).includes(b.proxy)&&!lineClear3D(175,1.6,60,177,1.6,60)})()'));
 assert(await run('!navWalkable(178,60)&&findNavPath(173,60,191,60).length>0'));
 console.log('PASS raised deck removed from floor/nav; exact hinged ray slab blocks shared shots/LOS; permanent north route remains');
 await run('const u=f8.bridges298[0].u;globalThis.pauseU298=u;uiPaused=true;for(let i=0;i<120;i++)update(.025)');assert(await run('f8.bridges298[0].u===pauseU298'));await run('uiPaused=false');
 await run('for(let i=0;i<260;i++)f8BridgesTick298(.025)');assert(await run('f8.bridges298[0].u===0&&groundHeight(178,60)===0&&navWalkable(178,60)'));
 console.log('PASS pause and full lift/hold/lower cycle restore traversable bridge');
 await run('f8.bridgeDue298=0;f8BridgesTick298(.01);for(let i=0;i<175;i++)f8BridgesTick298(.025)');assert(await run('f8.bridges298[1].u>.9'));
 await run('f8.phase="victory";for(let i=0;i<100;i++)f8BridgesTick298(.025)');assert(await run('f8.bridges298.every(b=>b.u===0)'));console.log('PASS only one bridge lifts; next bridge alternates; victory lowers all decks');
 for(const [label,x,z,yaw]of [['court',15,-2.5,0],['boss',175.4,55,Math.PI/2]]){
 await reset();await run(`Object.assign(player,{x:${x},z:${z},y:1.62,yaw:${yaw}});f8Checkpoint296("Hazard / ${label}",player.x,player.z);keys.KeyW=true`);await step(2);assert(await run('missionDone&&hp===0&&f8.failKind==="lava"'),label);await run('f8Retry294()');assert(await run('hp>0&&!missionDone&&!f8Lava296(player.x,player.z)'),label+' retry');console.log('PASS native walking fall and safe checkpoint retry: '+label);
 }
 await run('render();drawWeapon();gl.finish()');assert.equal(await run('gl.getError()'),0);assert.deepEqual(errors,[]);
 }finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
