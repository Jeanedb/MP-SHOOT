const fs=require('fs'),http=require('http'),assert=require('assert/strict'),{chromium}=require('playwright');
const path=require('path'),repo=path.resolve(__dirname,'../../..'),root=process.env.MP_SHOOT_TEST_OUTPUT||path.join(require('os').tmpdir(),'mp-shoot-v298-tests'),file=path.join(repo,'MP_SHOOT_V14_6B_298_CEREMONIAL_INFERNO.html');fs.mkdirSync(root,{recursive:true});let source=fs.readFileSync(file,'utf8'),i=source.lastIndexOf('})();');source=source.slice(0,i)+'window.__test={run:s=>eval(s)};'+source.slice(i);const server=http.createServer((q,r)=>{r.setHeader('Content-Type','text/html');r.end(source)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];page.on('pageerror',e=>{errors.push(e.message);console.log('PAGEERROR',e.message)});await page.addInitScript(()=>requestAnimationFrame=()=>1);await page.goto('http://127.0.0.1:'+server.address().port);const run=s=>page.evaluate(s=>__test.run(s),s);await page.waitForFunction(()=>__test.run('crawler226.ready&&polopsWO246.ready'),{},{timeout:60000});await page.click('#missionSelectBtn');await page.click('#previewF8_294');
 const step=t=>run(`for(let i=0;i<${Math.ceil(t/.025)};i++)update(.025)`),clear=()=>run('for(const e of enemies)e.alive=false;enemyProjectiles.length=0');
 const reset=async()=>{await run('startLevel8(null,true)');await step(2.5);await clear()};
 const use=async(id)=>{assert(await run(`(()=>{const p=f6.controls[${JSON.stringify(id)}];Object.assign(player,{x:p.x,z:p.z,y:1.62});return nearUseInteractable()===p})()`),'actual E target '+id);await run('interact()');};
 const walk=async(x,z,gx,gz)=>{const v=await run(`(()=>{Object.assign(player,{x:${x},z:${z},y:1.62,pitch:0});const path=findNavPath(${x},${z},${gx},${gz});if(!path.length)return {error:'no path'};let error=null;keys.KeyW=true;for(const p of path){let n=0;while(Math.hypot(p[0]-player.x,p[1]-player.z)>.16&&n++<150){player.yaw=Math.atan2(p[0]-player.x,player.z-p[1]);update(.015);if(missionDone){error='failed '+f8.phase;break;}}if(n>=150)error='stuck';if(error)break;}keys.KeyW=false;return {error,x:player.x,z:player.z,phase:f8.phase,remaining:f8.remaining};})()`);assert.equal(v.error,null,JSON.stringify({x,z,gx,gz,...v}));return v;};




 await step(2.5);await clear();
 await run('f8.developer=false;detachmentDeveloperLoadout=false;campaignLevel().completed=false;campaign.resumeFloor=8;hp=44;armor=21;smgAmmo=11;smgReserve=77;f8.macro297.warrant=true;f8Checkpoint296("Save compatibility")');
 assert(await run('(()=>{const raw=JSON.parse(JSON.stringify(campaign));return raw.levels.floor8.checkpoint297.build===298&&!!readCampaign(JSON.stringify(raw)).levels.floor8.checkpoint297})()'));
 assert(await run('(()=>{const raw=JSON.parse(JSON.stringify(campaign));raw.levels.floor8.checkpoint297.build=297;return !readCampaign(JSON.stringify(raw)).levels.floor8.checkpoint297})()'));
 console.log('PASS valid V298 checkpoint accepted; structurally valid V297 geometry checkpoint rejected');assert.deepEqual(errors,[]);
 }finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
