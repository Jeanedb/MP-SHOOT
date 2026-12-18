const fs=require('fs'),path=require('path'),assert=require('assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../../..'),out=path.join(root,'docs/alpha-v310');
fs.mkdirSync(out,{recursive:true});if(!process.env.ALPHA_CAPTURE_ONLY)fs.writeFileSync(path.join(out,'loadout.log'),'');
const log=s=>{console.log(s);fs.appendFileSync(path.join(out,'loadout.log'),s+'\n')};
let html=fs.readFileSync(path.join(root,'MP_SHOOT_V14_6B_310_ALPHA_LOADOUT.html'),'utf8');
const i=html.lastIndexOf('})();');html=html.slice(0,i)+'window.__test=s=>eval(s);'+html.slice(i);
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1366,height:768},acceptDownloads:true}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));await page.addInitScript(()=>requestAnimationFrame=()=>1);
 await page.route('**/*',r=>r.request().url()==='https://alpha.mp-shoot.test/'?r.fulfill({contentType:'text/html',body:html}):r.abort());
 const run=s=>page.evaluate(s=>__test(s),s),step=s=>run('for(let i=0;i<'+Math.ceil(s/.02)+';i++)update(.02)');
 const until=fn=>page.waitForFunction(fn,undefined,{polling:50,timeout:120000});
 const reload=async()=>{await page.reload();await until(()=>window.__test&&mpsAlpha308.ready)};
 const pause=async()=>{await run('document.exitPointerLock();uiPaused=true;showPause()');await until(()=>!document.pointerLockElement)};
 const shot=async name=>{await run('if(uiGameStarted){render();gl.finish()}');return page.screenshot({path:path.join(out,name+'.png')})};
 const full=async()=>assert(await run('DETACHMENT_WEAPONS.every(w=>ownedWeapons.has(w))&&ownedWeapons.size===9'));
 try{
  await page.goto('https://alpha.mp-shoot.test/',{timeout:120000});await until(()=>window.__test&&mpsAlpha308.ready);
  if(process.env.ALPHA_CAPTURE_ONLY){
   await page.check('#alphaCampaignWeapons310');await page.click('#missionSelectBtn');await page.click('[data-alpha-floor="8"]');
   await step(2.6);await full();await shot('practice-hud');assert.equal(await run('gl.getError()'),0);assert.deepEqual(errors,[]);return;
  }
  assert(!await page.isChecked('#alphaCampaignWeapons310'));
  await page.click('#deployBtn');await step(.3);
  assert(await run('ownedWeapons.size===2&&!detachmentDeveloperLoadout&&!campaign.alphaAllWeapons310'));
  await reload();await page.check('#alphaCampaignWeapons310');await shot('main-option');
  await page.click('#deployBtn');assert(await page.isChecked('#alphaConfirmWeapons310'));
  await shot('new-campaign-option');await page.click('#confirmNewGame191');await step(.3);await full();
  assert(await run('campaign.alphaAllWeapons310&&!detachmentDeveloperLoadout&&JSON.parse(localStorage.getItem(CAMPAIGN_SAVE_KEY)).alphaAllWeapons310'));
  await run('smgAmmo=7;smgReserve=43;hp=79;armor=13;showFloor1Complete()');await page.click('#continueB1');
  await full();assert(await run('activeLevel===2&&!b1Developer&&smgAmmo===7&&smgReserve===43'));
  log('PASS default issued start; all-weapons campaign saves normally and actual Floor 2 handoff preserves spent ammo');
  await reload();await page.uncheck('#alphaCampaignWeapons310');await page.click('#continueBtn191');await full();
  assert(await run('activeLevel===2&&campaign.alphaAllWeapons310&&smgAmmo===7&&smgReserve===43'));
  log('PASS Continue preserves campaign equipment independently of the next-run checkbox');
  await reload();await page.click('#deployBtn');await page.check('#alphaConfirmWeapons310');await page.click('#cancelNewGame191');
  await page.click('#continueBtn191');assert(await run('activeLevel===2&&campaign.alphaAllWeapons310'));
  log('PASS cancelling a new campaign retains the existing campaign and equipment');
  await reload();await page.check('#alphaCampaignWeapons310');
  const saved=await run('localStorage.getItem(CAMPAIGN_SAVE_KEY)');
  for(let floor=1;floor<=8;floor++){
   if(floor>1)await reload();
   await page.click('#missionSelectBtn');assert(await page.isChecked('#alphaFloorWeapons310'));
   if(floor===1)await shot('floor-option');
   await page.click('[data-alpha-floor="'+floor+'"]');await step(2.6);await full();
   assert.equal(await run('localStorage.getItem(CAMPAIGN_SAVE_KEY)'),saved);
   assert(await run('DETACHMENT_WEAPONS.every(w=>{switchWeapon(w);return currentWeapon===w;})'));
   assert.match(await page.textContent('#alphaMode308'),/ALL WEAPONS START/);
   if(floor===1||floor===8){
    await run('restartCurrentMission()');await step(2.6);await full();
    assert.equal(await run('localStorage.getItem(CAMPAIGN_SAVE_KEY)'),saved);
   }
   if(floor===8){
    await run('switchWeapon("smg");fireCooldown=0;triggerC8()');await step(.35);
    assert(await run('smgAmmo<30&&smgAmmo>=27&&smgReserve===180'));
    await shot('practice-hud');
   }
   log('PASS Floor '+floor+' practice has nine selectable weapons and preserves the campaign save');
  }
  await reload();await page.click('#missionSelectBtn');await page.uncheck('#alphaFloorWeapons310');await page.click('[data-alpha-floor="8"]');await step(2.6);
  assert(await run('ownedWeapons.size===4&&!ownedWeapons.has("launcher")'));
  await reload();await page.click('#deployBtn');assert(!await page.isChecked('#alphaConfirmWeapons310'));
  await page.click('#confirmNewGame191');assert(await run('ownedWeapons.size===2&&!campaign.alphaAllWeapons310'));
  log('PASS disabling the option restores issued practice and new-campaign loadouts');
  await run('campaign.alphaAllWeapons310=true;writeCampaign()');const exported=await run('JSON.stringify(campaign)');
  await reload();await run('campaign=emptyCampaign();writeCampaign()');await page.click('#settingsBtn');
  await page.locator('#campaignImportFile').setInputFiles({name:'alpha-kit.json',mimeType:'application/json',buffer:Buffer.from(exported)});
  await until(()=>document.querySelector('#saveFeedback191').textContent.includes('imported'));
  await page.click('#settingsBack');await page.click('#continueBtn191');await full();
  assert(await run('!detachmentDeveloperLoadout&&alphaDiagnostics308().allWeaponsStart'));
  log('PASS the campaign option survives backup/restore and is included in feedback details');
  assert.deepEqual(errors,[]);
 }catch(e){await shot('failure');throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
