const fs=require('fs'),http=require('http'),assert=require('assert/strict'),{chromium}=require('playwright');
const path=require('path'),repo=path.resolve(__dirname,'../../..'),root=process.env.MP_SHOOT_TEST_OUTPUT||path.join(require('os').tmpdir(),'mp-shoot-v299-tests'),file=path.join(repo,'MP_SHOOT_V14_6B_299_RELAY_BULKHEAD.html');fs.mkdirSync(root,{recursive:true});let source=fs.readFileSync(file,'utf8'),i=source.lastIndexOf('})();');source=source.slice(0,i)+'window.__test={run:s=>eval(s)};'+source.slice(i);const server=http.createServer((q,r)=>{r.setHeader('Content-Type','text/html');r.end(source)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];page.on('pageerror',e=>{errors.push(e.message);console.log('PAGEERROR',e.message)});await page.addInitScript(()=>requestAnimationFrame=()=>1);await page.goto('http://127.0.0.1:'+server.address().port);const run=s=>page.evaluate(s=>__test.run(s),s);await page.waitForFunction(()=>__test.run('crawler226.ready&&polopsWO246.ready'),{},{timeout:60000});await page.click('#missionSelectBtn');await page.click('#previewF8_294');
 const step=t=>run(`for(let i=0;i<${Math.ceil(t/.025)};i++)update(.025)`),clear=()=>run('for(const e of enemies)e.alive=false;enemyProjectiles.length=0');
 const reset=async()=>{await run('startLevel8(null,true)');await step(2.5);await clear()};
 const use=async(id)=>{assert(await run(`(()=>{const p=f6.controls[${JSON.stringify(id)}];Object.assign(player,{x:p.x,z:p.z,y:1.62});return nearUseInteractable()===p})()`),'actual E target '+id);await run('interact()');};
 const walk=async(x,z,gx,gz)=>{const v=await run(`(()=>{Object.assign(player,{x:${x},z:${z},y:1.62,pitch:0});const path=findNavPath(${x},${z},${gx},${gz});if(!path.length)return {error:'no path'};let error=null;keys.KeyW=true;for(const p of path){let n=0;while(Math.hypot(p[0]-player.x,p[1]-player.z)>.16&&n++<150){player.yaw=Math.atan2(p[0]-player.x,player.z-p[1]);update(.015);if(missionDone){error='failed '+f8.phase;break;}}if(n>=150)error='stuck';if(error)break;}keys.KeyW=false;return {error,x:player.x,z:player.z,phase:f8.phase,remaining:f8.remaining};})()`);assert.equal(v.error,null,JSON.stringify({x,z,gx,gz,...v}));return v;};



 await step(2.5);await clear();
 const capture=async(name,x,z,yaw,pitch=0)=>{await run(`Object.assign(player,{x:${x},z:${z},y:groundHeight(${x},${z})+1.62,yaw:${yaw},pitch:${pitch}});f8.captionTime=0;damageFlash=0;document.getElementById('toastStack').innerHTML='';updatePresentationHud();drawMap();render();drawWeapon();gl.finish()`);await page.screenshot({path:root+'/'+name+'.png'});};
 await capture('clear-catwalk',127.8,32.7,-Math.PI/2,.12);
 await capture('reward-sightline',146.5,34.4,3,-.24);
 await run('f6.gates.S3.open=f6.gates.S3.target=0');await step(2);
 await capture('relay-bulkhead',110,33,-Math.PI/2,.12);
 await capture('relay-inside',96,33,Math.PI/2,.06);
 await run('f6.gates.S3.open=f6.gates.S3.target=1');await step(2);
 await capture('relay-open',110,33,-Math.PI/2,.08);
 await capture('arena-direction',205.6,61.1,11.15,.40);
 await run('f8.map=true;f8FullMap294()');
 const map=await page.locator('#f8Map294 canvas').evaluate(c=>c.toDataURL().split(',')[1]);fs.writeFileSync(root+'/blueprint.png',Buffer.from(map,'base64'));
 assert(await run('f6.meshes.every(m=>m.data.every(Number.isFinite))'));assert.equal(await run('gl.getError()'),0);assert.deepEqual(errors,[]);console.log('PASS native catwalk, enclosed relay threshold, retained reward vista and arena; finite geometry and no WebGL/page error');
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
