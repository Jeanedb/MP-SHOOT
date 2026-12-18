// Test the shipped HTML without a game test bridge and with outbound requests blocked.
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),{chromium}=require('playwright');
const repo=path.resolve(__dirname,'../../..'),out=path.join(repo,'docs/alpha-v308');
const html=fs.readFileSync(path.join(repo,'MP_SHOOT_V14_6B_308_HOLIDAY_ALPHA.html'),'utf8');
const url='https://alpha.mp-shoot.test/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const records=[];
 async function open(init){
  const page=await browser.newPage({viewport:{width:1280,height:720},acceptDownloads:true});
  const errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>{if(r.request().url()===url)return r.fulfill({contentType:'text/html',body:html});requests.push(r.request().url());return r.abort()});
  if(init)await page.addInitScript(init);
  await page.goto(url,{timeout:120000});return {page,errors,requests};
 }
 try{
  {
   const {page,errors,requests}=await open();
   await page.waitForFunction(()=>mpsAlpha308.ready,{},{timeout:120000});
   assert.equal(await page.title(),'MP SHOOT — Alpha V308 — Holiday Playtest');
   assert.equal(await page.evaluate(()=>window.__test),undefined);
   await page.click('#missionSelectBtn');await page.click('[data-alpha-floor="8"]');
   await page.waitForFunction(()=>Number(document.querySelector('#threats').textContent)>0,{},{timeout:60000});
   await page.locator('#gl').click({force:true});
   await page.waitForFunction(()=>document.pointerLockElement===document.querySelector('#gl'));
   await page.keyboard.down('KeyW');await page.waitForTimeout(1800);await page.keyboard.up('KeyW');
   await page.keyboard.press('Escape');
   // Some automated browsers do not synthesize the browser's native pointer release for Esc.
   await page.evaluate(()=>document.exitPointerLock());
   await page.waitForFunction(()=>getComputedStyle(document.getElementById('pauseScreen')).display==='flex');
   await page.click('#alphaPauseFeedback308');
   await page.fill('#alphaFeedbackNotes308','Offline smoke test.');
   const download=page.waitForEvent('download');await page.click('#alphaDownload308');
   await(await download).saveAs(path.join(out,'offline-feedback.txt'));
   assert.match(fs.readFileSync(path.join(out,'offline-feedback.txt'),'utf8'),/"floor": 8/);
   await page.keyboard.press('Escape');assert(await page.locator('#pauseScreen').isVisible());
   await page.screenshot({path:path.join(out,'pause.png')});
   assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
   records.push('PASS shipping HTML, eight-floor menu, Floor 8 frames, pointer lock, movement, pause and contextual report without outbound requests');
   await page.close();
  }
  {
   const {page,errors}=await open(()=>{
    const get=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(kind,...rest){return kind==='webgl'?null:get.call(this,kind,...rest)};
   });
   await page.waitForFunction(()=>document.querySelector('#alphaBootTitle308').textContent.includes('3D graphics'));
   assert(await page.locator('#alphaBootReport308').isVisible());
   const download=page.waitForEvent('download');await page.click('#alphaBootReport308');
   await(await download).saveAs(path.join(out,'graphics-error.txt'));
   await page.screenshot({path:path.join(out,'graphics-help.png')});
   assert.deepEqual(errors,[]);
   records.push('PASS unavailable WebGL gives recovery instructions and a working error-report download');
   await page.close();
  }
  {
   const {page,errors}=await open(()=>{
    Storage.prototype.setItem=function(){throw new DOMException('Test storage denial','SecurityError')};
   });
   await page.waitForFunction(()=>mpsAlpha308.ready,{},{timeout:120000});
   assert.match(await page.textContent('#campaignSaveStatus'),/cannot save/);
   await page.click('#deployBtn');
   await page.waitForFunction(()=>getComputedStyle(document.querySelector('#gameHud')).display!=='none');
   assert.deepEqual(errors,[]);
   records.push('PASS storage denial is reported and does not block a fresh campaign');
   await page.close();
  }
  console.log(records.join('\n'));fs.writeFileSync(path.join(out,'offline.log'),records.join('\n')+'\n');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
