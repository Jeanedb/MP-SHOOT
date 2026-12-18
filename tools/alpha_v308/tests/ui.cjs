const fs=require('fs'),path=require('path'),assert=require('assert/strict'),{chromium}=require('playwright');
const repo=path.resolve(__dirname,'../../..'),out=path.join(repo,'docs/alpha-v308');
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(out,'ui.log'),'');
const log=console.log;
console.log=(...args)=>{fs.appendFileSync(path.join(out,'ui.log'),args.join(' ')+'\n');log(...args)};
const file=path.join(repo,'MP_SHOOT_V14_6B_308_HOLIDAY_ALPHA.html');
const original=fs.readFileSync(file,'utf8');
let source=original;const end=source.lastIndexOf('})();');
source=source.slice(0,end)+'window.__test={run:s=>eval(s)};'+source.slice(end);
const url='https://alpha.mp-shoot.test/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1366,height:768},acceptDownloads:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const run=s=>page.evaluate(s=>__test.run(s),s);
 const until=fn=>page.waitForFunction(fn,undefined,{polling:50,timeout:120000});
 const step=s=>run('for(let i=0;i<'+Math.ceil(s/.02)+';i++)update(.02)');
 const screenshot=async name=>page.screenshot({path:path.join(out,name+'.png')});
 try{
  await page.addInitScript(()=>requestAnimationFrame=()=>1);
  await page.route('**/*',r=>r.request().url()===url?r.fulfill({status:200,contentType:'text/html',body:source}):r.abort());
  await page.goto(url,{timeout:120000});
  await until(()=>window.__test&&mpsAlpha308.ready);
  if(!process.env.ALPHA_SAVE_ONLY){
  await screenshot('main-menu');
  assert.equal(await page.locator('#continueBtn191').isVisible(),false);
  assert.equal(await page.textContent('#deployBtn'),'START CAMPAIGN');
  await page.click('#missionSelectBtn');
  assert.equal(await page.locator('.alphaFloor308').count(),8);
  assert.equal(await page.locator('#missionSelectScreen button:visible').count(),9);
  assert(!(await page.locator('#missionSelectScreen').innerText()).includes('DEVELOPER'));
  await screenshot('choose-floor');
  for(const [width,height]of [[1920,1080],[1280,720],[1024,768],[800,600]]){
   await page.setViewportSize({width,height});
   const audit=await page.evaluate(()=>{
    const p=document.querySelector('#missionSelectScreen .alphaPanel308'),b=p.getBoundingClientRect();
    return {left:b.left,right:b.right,top:b.top,bottom:b.bottom,scroll:p.scrollHeight>p.clientHeight};
   });
   assert(audit.left>=0&&audit.right<=width&&audit.top>=0&&audit.bottom<=height,JSON.stringify(audit));
  }
  await page.setViewportSize({width:1366,height:768});
  await page.locator('#missionSelectScreen .alphaPanel308 .backMain').click();
  await page.click('#alphaHelpBtn308');await screenshot('how-to-play');await page.keyboard.press('Escape');
  assert(await page.locator('#mainMenu').isVisible());
  await page.click('#settingsBtn');await page.click('#settingsScreen [data-diff="recruit"]');
  assert.equal(await run('uiDifficulty'),'recruit');
  await page.click('#settingsScreen [data-diff="standard"]');await screenshot('settings');await page.click('#settingsBack');
  await page.click('#alphaFeedbackBtn308');
  await page.fill('#alphaFeedbackNotes308','First line.\nSecond line with <angle brackets> and a quote.');
  await page.press('#alphaFeedbackNotes308','Home');await page.press('#alphaFeedbackNotes308','ArrowDown');
  assert.equal(await page.locator('#alphaFeedbackNotes308').evaluate(e=>e===document.activeElement),true);
  const download=page.waitForEvent('download');await page.click('#alphaDownload308');
  const report=await download;await report.saveAs(path.join(out,'sample-feedback.txt'));
  assert.match(fs.readFileSync(path.join(out,'sample-feedback.txt'),'utf8'),/Second line with <angle brackets>/);
  await screenshot('feedback');await page.keyboard.press('Escape');
  await page.click('#deployBtn');await step(2);
  assert.equal(await run('activeLevel'),1);assert.equal(await run('alphaPractice308'),false);
  assert.equal(await run('detachmentDeveloperLoadout'),false);
  const campaign=await run('localStorage.getItem(CAMPAIGN_SAVE_KEY)');assert(campaign);
  await run('document.exitPointerLock();uiPaused=true;showPause()');
  await until(()=>!document.pointerLockElement);
  await page.click('#alphaPauseFeedback308');
  assert(await page.locator('#alphaFeedbackScreen308').isVisible());await page.keyboard.press('Escape');
  assert(await page.locator('#pauseScreen').isVisible());assert(await run('uiPaused'));
  console.log('PASS fresh menus, eight clear entries, viewport fit, help, text editing, feedback download, campaign and pause return');

  for(let floor=1;floor<=8;floor++){
   await page.reload();await until(()=>window.__test&&mpsAlpha308.ready);
   const before=await run('localStorage.getItem(CAMPAIGN_SAVE_KEY)');
   await page.click('#missionSelectBtn');await page.click('[data-alpha-floor="'+floor+'"]');await step(2.6);
   assert.equal(await run('activeLevel'),floor);assert(await run('alphaPractice308'));
   assert.equal(await run('document.getElementById("devLoadoutToggle").checked'),false);
   assert.equal(await run('hp'),100);assert((await run('ownedWeapons.size'))<9);
   await run('completeCampaignLevel();writeCampaign()');
   assert.equal(await run('localStorage.getItem(CAMPAIGN_SAVE_KEY)'),before,'practice floor '+floor+' changed saved campaign');
   if(floor===1||floor===8){
    await run('missionDone=false;restartCurrentMission()');await step(2.6);
    assert.equal(await run('localStorage.getItem(CAMPAIGN_SAVE_KEY)'),before,'practice restart');
   }
   await run('render();gl.finish()');assert.equal(await run('gl.getError()'),0);
   if(floor===8)await screenshot('floor8-practice');
   console.log('PASS practice floor '+floor+', fixed equipment and preserved campaign save');
  }
  }else{
   await run('campaign.resumeFloor=1;writeCampaign();alphaPracticeFloor308(8)');await step(2.6);
  }
  await run('uiPaused=true;document.exitPointerLock();showPause()');
  await until(()=>!document.pointerLockElement);await page.click('#pauseSettingsBtn');
  const extraSave=JSON.stringify({version:1,resumeFloor:1,levels:{floor1:{ndi20Ids:['floor1_ndi_01']}}});
  await page.locator('#campaignImportFile').setInputFiles({name:'import-during-practice.json',mimeType:'application/json',buffer:Buffer.from(extraSave)});
  await until(()=>document.querySelector('#saveFeedback191').textContent.length>0);
  const importedText=await page.textContent('#saveFeedback191');
  if(!importedText.includes('imported')){
   const error=await run('(()=>{try{mergeCampaignProgress('+JSON.stringify(extraSave)+');return "direct success"}catch(e){return e.stack}})()');
   throw Error(importedText+'\n'+error);
  }
  assert(await run('alphaPractice308&&JSON.parse(localStorage.getItem(CAMPAIGN_SAVE_KEY)).levels.floor1.ndi20Ids.includes("floor1_ndi_01")'));
  const backup=page.waitForEvent('download');await page.click('#exportCampaignBtn');
  const backedUp=await backup;await backedUp.saveAs(path.join(out,'backup-test.json'));
  assert(JSON.parse(fs.readFileSync(path.join(out,'backup-test.json'),'utf8')).levels.floor1.ndi20Ids.includes('floor1_ndi_01'));
  console.log('PASS backup and restore during practice operate on the saved campaign');
  // Restore a validated Floor 8 checkpoint using the actual Settings file input.
  await page.reload();await until(()=>window.__test&&mpsAlpha308.ready);
  await run('startLevel8(null,false)');await step(2.6);
  await run('hp=63;armor=21;Object.assign(f8.macro297,{warrant:true,pressure:true});Object.assign(player,{x:99,z:0,y:1.62});f8Checkpoint296("Alpha test",99,0)');
  const save=await run('JSON.stringify(campaign)');
  assert(JSON.parse(save).levels.floor8.checkpoint297);
  await page.reload();await until(()=>window.__test&&mpsAlpha308.ready);
  await run('campaign=emptyCampaign();writeCampaign()');await page.click('#settingsBtn');
  await page.locator('#campaignImportFile').setInputFiles({name:'alpha-save.json',mimeType:'application/json',buffer:Buffer.from(save)});
  await until(()=>document.querySelector('#saveFeedback191').textContent.includes('imported'));
  await page.click('#settingsBack');await page.click('#continueBtn191');
  assert(await run('activeLevel===8&&hp===63&&armor===21&&f8.macro297.warrant&&f8.macro297.pressure'));
  const continued=await run('({x:player.x,z:player.z})');assert.deepEqual(continued,{x:99,z:0});
  console.log('PASS real file import restores Floor 8 checkpoint and Continue inventory/position');
  assert.deepEqual(errors,[]);
 }catch(e){await screenshot('ui-failure');fs.appendFileSync(path.join(out,'ui.log'),String(e)+'\n');throw e}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
