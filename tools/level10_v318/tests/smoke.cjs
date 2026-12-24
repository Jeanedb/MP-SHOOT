// Production bytes, normal animation loop and keyboard events. No test hooks.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const file=process.env.PLAY_FILE||path.resolve(__dirname,'../../../MP_SHOOT_V14_6B_318_THE_CHAIN_OF_COMMAND.html');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',
  args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:960,height:540}}),errors=[],external=[];
  page.on('pageerror',e=>errors.push(e.message));
  const url='https://hq.mp-shoot.test/';
  await page.route('**/*',r=>{
   if(r.request().url()===url)return r.fulfill({contentType:'text/html',body:fs.readFileSync(file)});
   external.push(r.request().url());return r.abort();
  });
  await page.goto(url,{timeout:120000});
  await page.click('#missionSelectBtn',{timeout:60000});
  await page.click('[data-alpha-floor="10"]',{timeout:90000});
  await page.waitForFunction(()=>document.pointerLockElement===document.querySelector('#gl')&&
   document.querySelector('#objective').textContent.includes('CENTRAL COMMAND'),null,{timeout:60000});
  await page.keyboard.down('w');
  const perf=await page.evaluate(()=>new Promise(resolve=>{
   let frames=0,stamp=performance.now();
   function sample(){
    if(++frames<31)return requestAnimationFrame(sample);
    const gl=document.querySelector('#gl').getContext('webgl');
    resolve({frames,ms:Math.round(performance.now()-stamp),gl:gl.getError(),
      heap:performance.memory?.usedJSHeapSize,hint:document.getElementById('hint').textContent});
   }
   requestAnimationFrame(sample);
  }));
  await page.keyboard.up('w');
  console.log('SwiftShader / 960x540 / arrival',perf);
  assert.equal(perf.gl,0);
  await page.keyboard.press('m');await page.waitForSelector('#plan9:visible');
  await page.keyboard.press('m');await page.waitForSelector('#plan9',{state:'hidden'});
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  console.log('Offline startup, frame loop, input, map and WebGL passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
