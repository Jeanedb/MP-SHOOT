const fs=require('fs'),path=require('path'),assert=require('assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../../..'),out=path.join(root,'docs/alpha-v309');
let html=fs.readFileSync(path.join(root,'MP_SHOOT_V14_6B_309_EMAIL_ALPHA.html'),'utf8');
const i=html.lastIndexOf('})();');html=html.slice(0,i)+'window.__test=s=>eval(s);'+html.slice(i);
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1280,height:800}}),errors=[],requests=[];
 let mode='success',release;
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>requestAnimationFrame=()=>1);
 await page.route('**/*',async route=>{
  const request=route.request();
  if(request.url()==='https://alpha.mp-shoot.test/')return route.fulfill({contentType:'text/html',body:html});
  if(request.url()==='https://formsubmit.co/ajax/jeanedbourque@gmail.com'){
   requests.push(JSON.parse(request.postData()));
   if(mode==='hold')await new Promise(r=>release=r);
   if(mode==='network')return route.abort('failed');
   return route.fulfill({status:mode==='http'?503:200,contentType:'application/json',body:JSON.stringify(mode==='activation'?{success:false,message:'Please activate your form first.'}:{success:'true',message:'Accepted'})});
  }
  return route.abort();
 });
 const run=s=>page.evaluate(s=>__test(s),s);
 const until=fn=>page.waitForFunction(fn,undefined,{polling:50,timeout:60000});
 const log=[];
 try{
  await page.goto('https://alpha.mp-shoot.test/',{timeout:120000});await until(()=>mpsAlpha308.ready);
  await page.click('#alphaFeedbackBtn308');await page.click('#alphaSend309');
  assert.match(await page.textContent('#alphaFeedbackStatus308'),/describe/);assert.equal(requests.length,0);
  await page.fill('#alphaFeedbackNotes308','I got stuck at the cell door.');
  await page.click('#alphaSend309');await until(()=>!document.querySelector('#alphaSend309').disabled);
  assert.match(await page.textContent('#alphaFeedbackStatus308'),/accepted for email forwarding/);
  assert.equal(requests.length,1);assert.equal(requests[0].message,'I got stuck at the cell door.');
  assert.match(requests[0]._subject,/V309/);assert.match(requests[0].game_details,/Alpha V309/);
  assert.equal(await page.inputValue('#alphaFeedbackNotes308'),'I got stuck at the cell door.');
  await page.screenshot({path:path.join(out,'email-feedback.png')});
  log.push('PASS configured destination, explicit sending, report contents and truthful acceptance message');
  for(const state of ['activation','http','network']){
   mode=state;await page.click('#alphaSend309');await until(()=>!document.querySelector('#alphaSend309').disabled);
   assert.match(await page.textContent('#alphaFeedbackStatus308'),state==='activation'?/activation email/:/Could not confirm/);
   assert.equal(await page.inputValue('#alphaFeedbackNotes308'),'I got stuck at the cell door.');
  }
  mode='hold';await page.click('#alphaSend309');await until(()=>document.querySelector('#alphaSend309').disabled);
  const count=requests.length;await run('alphaSendReport309()');assert.equal(requests.length,count);
  assert(await page.locator('#alphaDownload308').isEnabled());
  const pendingDownload=page.waitForEvent('download');await page.click('#alphaDownload308');
  const downloaded=await pendingDownload;assert.equal(downloaded.suggestedFilename(),'MP_SHOOT_Alpha_V309_Feedback.txt');
  release();await until(()=>!document.querySelector('#alphaSend309').disabled);
  const current=requests.length;await page.context().setOffline(true);await page.click('#alphaSend309');
  assert.match(await page.textContent('#alphaFeedbackStatus308'),/offline/);assert.equal(requests.length,current);
  log.push('PASS activation, service/network failure, duplicate suppression, download during sending and offline fallback');
  assert.deepEqual(errors,[]);console.log(log.join('\n'));
  fs.writeFileSync(path.join(out,'feedback.log'),log.join('\n')+'\n');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
