// A genuine offline launch using Chromium's file handler. No game script injection.
const {chromium}=require('playwright');
const {pathToFileURL}=require('url');
const path=require('path'), assert=require('assert/strict');
(async()=>{
 const browser=await chromium.launch({
  executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',
  args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
 });
 try {
  const page=await browser.newPage({viewport:{width:1366,height:768},offline:true});
  const external=[], errors=[];
  page.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url())});
  page.on('pageerror',e=>errors.push(e.message));
  const file=path.resolve('MP_SHOOT_V14_6B_307_FINAL_INSPECTION.html');
  await page.goto(pathToFileURL(file).href,{timeout:120000});
  assert.equal(await page.title(),'MP SHOOT — V14.6B.307 Final Inspection');
  await page.click('#missionSelectBtn');
  await page.click('#previewF8_294');
  await page.locator('#gl').click({force:true});
  await page.waitForFunction(()=>document.pointerLockElement===document.querySelector('#gl')&&Number(document.querySelector('#threats').textContent)>0,{},{timeout:30000});
  await page.keyboard.down('KeyW');await page.waitForTimeout(2600);await page.keyboard.up('KeyW');
  await page.screenshot({path:path.join(process.env.MP_SHOOT_TEST_OUTPUT,'local-start.png')});
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  console.log('PASS file URL, offline menu, Floor 8, pointer lock, no external requests or JS errors');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
