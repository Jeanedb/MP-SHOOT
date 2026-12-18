// Alpha presentation uses the existing campaign and floor controllers.
const ALPHA_FLOORS308=[
 ['The Detachment','Recover access and restore the command lift.'],
 ['Shift IC Control','Recover clearance and confront the Shift IC.'],
 ['Records and Review','Process the files and survive the review.'],
 ['Crime Reader Division','Present your case to the Crime Reader.'],
 ['Police Operations','Break through the operations division.'],
 ['Lower Operations','Restore power and relieve the Warrant Officer.'],
 ['Garrison','Clear the garrison and authorize your departure.'],
 ['Disciplinary Complex','Face the Sergeant Major and his standards.']
];
let alphaPractice308=false,alphaSavedCampaign308=null,alphaBack308='main',alphaSessionStarted308=0;
const alphaStartup308=window.mpsAlpha308;
const alphaEscape308=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const alphaWriteBefore308=writeCampaign;
writeCampaign=()=>{if(!alphaPractice308)alphaWriteBefore308();};

function alphaRefresh308(){
 const count=Object.values(campaign.levels).filter(l=>l.completed).length;
 deployBtnEl.textContent=hasProgress191()?'NEW CAMPAIGN':'START CAMPAIGN';
 document.getElementById('missionSelectBtn').textContent='CHOOSE A FLOOR';
 document.getElementById('campaignProgress').textContent=count+' / 8 FLOORS COMPLETED · '+
  Object.values(campaign.levels).reduce((n,l)=>n+l.ndi20Ids.length,0)+' / 80 IDs';
 document.getElementById('campaignSaveStatus').textContent=campaignSaveAvailable?
  'Campaign saves in this browser. Back up your save in Settings before changing browsers or game files.':
  'This browser cannot save progress. Use Settings → Back up save before closing the game.';
 document.getElementById('lostIdsBtn191').textContent='LOST IDs';
 const hint=document.getElementById('continueHint191');
 if(!hint.hidden){
  const floor=Math.max(1,Math.min(8,campaign.resumeFloor||inferredFloor191()));
  hint.textContent=ALPHA_FLOORS308[floor-1][0]+(floor===8&&!campaign.levels.floor8?.completed&&campaign.levels.floor8?.checkpoint297?
   ' · saved checkpoint':' · floor entrance');
 }
 const mode=document.getElementById('alphaMode308');
 if(mode){mode.hidden=!uiGameStarted;mode.textContent=alphaPractice308?'ALPHA V308 · PRACTICE · CAMPAIGN SAVE UNCHANGED':'ALPHA V308 · CAMPAIGN';}
}
const alphaMenuBefore308=refreshMenu191;
refreshMenu191=()=>{alphaMenuBefore308();alphaRefresh308();};

function alphaShow308(id,origin='main'){
 alphaBack308=origin;
 mainMenu.style.display='none';pauseScreen.style.display='none';
 showScreen(id);
 const root=document.getElementById(id);
 root.querySelector('button,textarea,select')?.focus({preventScroll:true});
}
function alphaReturn308(){
 document.querySelectorAll('.subScreen').forEach(s=>s.style.display='none');
 if(alphaBack308==='pause'){
  pauseScreen.style.display='flex';document.getElementById('resumeBtn').focus();
 }else returnMain();
}

// Fixed issued equipment makes every practice floor independent of the campaign save.
function alphaLoadout308(floor){
 const load={weapons:['sidearm','shotgun','smg','baton'],equipped:'smg',
  ammo:{sidearm:12,sidearmReserve:96,shotgun:6,shotgunReserve:30,smg:30,smgReserve:180},health:100,armour:50};
 if(floor===2)return {weapons:['sidearm','smg'],equipped:'sidearm',ammo:{sidearm:12,sidearmReserve:48,smg:30,smgReserve:60},health:100,armour:0};
 if(floor===3){load.armour=35;load.ammo.sidearmReserve=100;load.ammo.shotgunReserve=24;load.ammo.smgReserve=120;}
 if(floor===4){load.ammo.sidearmReserve=100;load.ammo.smgReserve=210;}
 if(floor===5){load.ammo.sidearmReserve=100;load.ammo.shotgunReserve=36;load.ammo.smgReserve=240;}
 return load;
}
function alphaPracticeFloor308(floor){
 if(!Number.isInteger(floor)||floor<1||floor>8)return;
 if(!alphaPractice308)alphaSavedCampaign308=campaign;
 alphaPractice308=true;campaign=emptyCampaign();
 document.getElementById('devLoadoutToggle').checked=false;
 alphaSessionStarted308=Date.now();
 if(floor===1)startV14GreyboxMission();
 else [null,null,startLevel2,startLevel3,startLevel4,startLevel5,startLevel6,startLevel7,startLevel8][floor](alphaLoadout308(floor),true);
 alphaRefresh308();
}
const alphaCampaignBefore308=startCampaignFloor191;
startCampaignFloor191=floor=>{
 if(alphaSavedCampaign308){campaign=alphaSavedCampaign308;alphaSavedCampaign308=null;}
 alphaPractice308=false;alphaSessionStarted308=Date.now();
 const result=alphaCampaignBefore308(floor);alphaRefresh308();return result;
};

function alphaDiagnostics308(){
 const report={build:'MP SHOOT Alpha V308 / V14.6B.308',time:new Date().toISOString(),
  browser:navigator.userAgent,viewport:[innerWidth,innerHeight],
  graphics:{vendor:gl.getParameter(gl.VENDOR),renderer:gl.getParameter(gl.RENDERER),contextLost:gl.isContextLost()},
  errors:alphaStartup308.errors.slice(),mode:uiGameStarted?(alphaPractice308?'practice':'campaign'):'menu',
  difficulty:uiDifficulty,minutes:alphaSessionStarted308?Math.round((Date.now()-alphaSessionStarted308)/6000)/10:0,
  saveAvailable:campaignSaveAvailable};
 if(uiGameStarted){
  report.floor=activeLevel;report.floorName=ALPHA_FLOORS308[activeLevel-1]?.[0];
  report.position={x:+player.x.toFixed(2),y:+player.y.toFixed(2),z:+player.z.toFixed(2)};
  report.health=hp;report.armour=armor;report.weapon=currentWeapon;
  try{report.objective=currentObjective();report.room=fp115Room(player.x,player.z)?.[0]||'';}catch(_){/* optional location */}
 }
 return report;
}
function alphaFeedback308(){
 const type=document.getElementById('alphaFeedbackType308').value,notes=document.getElementById('alphaFeedbackNotes308').value.trim();
 const text=['MP SHOOT · ALPHA PLAYTEST V308',type,'',notes||'(No written notes supplied.)','',
  'GAME DETAILS',JSON.stringify(alphaDiagnostics308(),null,2),'',
  'Send this file and any screenshots to the person running the playtest.'].join('\n');
 alphaStartup308.download('MP_SHOOT_Alpha_V308_Feedback.txt',text);
 document.getElementById('alphaFeedbackStatus308').textContent='Report prepared for download. Send the file to the person running the playtest. Nothing is sent automatically.';
}

// Keep historical DOM anchors available for the older floor menu integrations.
const legacyPanel308=document.querySelector('#missionSelectScreen .retroPanel');
legacyPanel308.hidden=true;legacyPanel308.inert=true;
const floorPanel308=document.createElement('section');floorPanel308.className='retroPanel alphaPanel308';
floorPanel308.setAttribute('aria-labelledby','alphaFloorsTitle308');
floorPanel308.innerHTML='<span class="alphaTag308">ALPHA PLAYTEST · 8 FLOORS AVAILABLE</span><h1 id="alphaFloorsTitle308">CHOOSE A FLOOR</h1>'+
 '<p>Jump into any floor for a practice run with issued equipment. Your campaign save stays where you left it.</p>'+
 '<div class="alphaFloorGrid308">'+ALPHA_FLOORS308.map(([name,desc],i)=>
  '<button type="button" class="alphaFloor308" data-alpha-floor="'+(i+1)+'"><span class="floorNumber308">0'+(i+1)+
  '</span><span><strong>'+alphaEscape308(name)+'</strong><small>'+alphaEscape308(desc)+'</small></span></button>').join('')+
 '</div><div class="alphaFooter308"><button type="button" class="retroButton backMain">BACK</button>'+
 '<p class="alphaNote308">For campaign progress and carried equipment, use Start Campaign or Continue.</p></div>';
document.getElementById('missionSelectScreen').append(floorPanel308);
floorPanel308.querySelector('.backMain').onclick=returnMain;
for(const button of floorPanel308.querySelectorAll('[data-alpha-floor]'))button.onclick=()=>alphaPracticeFloor308(Number(button.dataset.alphaFloor));

const help308=document.createElement('div');help308.id='alphaHelpScreen308';help308.className='presentationScreen subScreen scanlineLayer';help308.style.display='none';
help308.innerHTML='<section class="retroPanel alphaPanel308" style="max-width:780px"><span class="alphaTag308">FIELD GUIDE</span><h1>HOW TO PLAY</h1>'+
 '<p>Start Campaign begins on Floor 1. Follow the objective at the top of the screen. Use the gold marker on your map to find the next task. Each floor has optional IDs and secrets.</p>'+
 '<dl class="alphaControls308"><dt>W A S D</dt><dd>Move</dd><dt>Mouse</dt><dd>Look and aim</dd><dt>Left mouse</dt><dd>Fire</dd><dt>Right mouse</dt><dd>Aim with the C8</dd><dt>E</dt><dd>Use doors, terminals and switches</dd>'+
 '<dt>R</dt><dd>Reload</dd><dt>Shift</dt><dd>Sprint</dd><dt>1–9 / wheel</dt><dd>Switch carried weapons</dd><dt>M</dt><dd>Open or close the floor plan</dd><dt>O</dt><dd>Recall your objective</dd><dt>Esc</dt><dd>Pause and release the mouse</dd><dt>Space</dt><dd>Jump Floor 8 shockwaves</dd></dl>'+
 '<p>Click the game window to capture your mouse. Press Esc to release it. Change difficulty, volume or mouse sensitivity in Settings. Campaign progress resumes from the floor entrance, with additional checkpoints on Floor 8.</p>'+
 '<div class="alphaFooter308"><button type="button" class="retroButton backMain">BACK</button><p class="alphaNote308">Eight floors are playable. Floors 9 and 10 are still in development.</p></div></section>';
document.body.append(help308);help308.querySelector('.backMain').onclick=alphaReturn308;

const feedback308=document.createElement('div');feedback308.id='alphaFeedbackScreen308';feedback308.className='presentationScreen subScreen scanlineLayer';feedback308.style.display='none';
feedback308.innerHTML='<section class="retroPanel alphaPanel308" style="max-width:780px"><span class="alphaTag308">HOLIDAY ALPHA PLAYTEST</span><h1>PLAYTEST FEEDBACK</h1>'+
 '<p>What worked, what broke, or where did you get stuck? A downloaded report includes your floor, position, objective, browser and game version.</p>'+
 '<label for="alphaFeedbackType308">TYPE OF FEEDBACK</label><select id="alphaFeedbackType308"><option>Bug or crash</option><option>Stuck or unclear objective</option><option>Difficulty or controls</option><option>General feedback</option></select>'+
 '<label for="alphaFeedbackNotes308">WHAT HAPPENED?</label><textarea id="alphaFeedbackNotes308" placeholder="What were you trying to do? What happened? What did you expect? Can you repeat it?"></textarea>'+
 '<p class="alphaNote308">Nothing is sent automatically. Send the downloaded file and screenshots to the person running this playtest.</p>'+
 '<p id="alphaFeedbackStatus308" class="alphaFeedbackStatus308" role="status" aria-live="polite"></p><div class="alphaFooter308"><button type="button" class="retroButton backMain">BACK</button><button type="button" class="retroButton primary" id="alphaDownload308">DOWNLOAD REPORT</button></div></section>';
document.body.append(feedback308);feedback308.querySelector('.backMain').onclick=alphaReturn308;
document.getElementById('alphaDownload308').onclick=alphaFeedback308;

const mainPanel308=document.querySelector('.mainMenuPanel');
mainPanel308.querySelector('.opsKicker').textContent='MP SHOOT · HOLIDAY ALPHA';
mainPanel308.querySelector('.opsTitle').textContent='READY FOR DUTY?';
const mainHint308=document.createElement('p');mainHint308.className='alphaMainHint308';mainHint308.textContent='Eight playable floors. Start a campaign or try any floor.';
document.getElementById('missionSelectBtn').after(mainHint308);
function alphaMenuButton308(id,text,action,where,before=null){
 const button=document.createElement('button');button.type='button';button.id=id;button.className='menuBtn';button.textContent=text;button.onclick=action;
 where.insertBefore(button,before);return button;
}
alphaMenuButton308('alphaHelpBtn308','HOW TO PLAY',()=>alphaShow308(help308.id),mainPanel308,document.getElementById('settingsBtn'));
alphaMenuButton308('alphaFeedbackBtn308','PLAYTEST FEEDBACK',()=>alphaShow308(feedback308.id),mainPanel308,document.getElementById('creditsBtn'));
const extras308=document.createElement('div');extras308.className='alphaExtras308';
document.getElementById('campaignProgress').before(extras308);
for(const id of ['armouryBtn','lostIdsBtn191','creditsBtn'])extras308.append(document.getElementById(id));
document.querySelector('.menuVersion').textContent='MP SHOOT · ALPHA V308 · WORK IN PROGRESS';
document.querySelector('.menuStatus').innerHTML='<span>ALPHA PLAYTEST</span><span>8 OF 10 FLOORS</span>';
const pausePanel308=document.querySelector('#pauseScreen .pausePanel');
alphaMenuButton308('alphaPauseHelp308','HOW TO PLAY',()=>alphaShow308(help308.id,'pause'),pausePanel308,document.getElementById('restartBtn'));
alphaMenuButton308('alphaPauseFeedback308','PLAYTEST FEEDBACK',()=>alphaShow308(feedback308.id,'pause'),pausePanel308,document.getElementById('mainMenuBtn'));
document.getElementById('mainMenuBtn').textContent='MAIN MENU';
document.getElementById('failureMenuBtn').textContent='MAIN MENU';
document.querySelector('label[for="debugToggle"]').textContent='DIAGNOSTIC HUD';
const difficulty308=document.createElement('section');difficulty308.className='menuSettings191';
difficulty308.innerHTML='<h3>DIFFICULTY</h3><p class="menuSection191">Recruit is more forgiving. Standard is the default. Hard increases incoming damage. You can change this during a run.</p>';
difficulty308.append(document.querySelector('.difficultyButtons'));
document.querySelector('#settingsScreen .retroSub').after(difficulty308);
const hard308=difficulty308.querySelector('[data-diff="hard"]');
hard308.innerHTML='HARD<br><small>135% incoming damage</small>';
document.getElementById('exportCampaignBtn').textContent='BACK UP SAVE';
document.getElementById('importCampaignBtn').textContent='RESTORE SAVE';
document.getElementById('exportCampaignBtn').closest('.menuSettings191').querySelector('.menuSection191').textContent=
 'Back up before moving or renaming the game, changing browsers, or installing a new build. Restore merges IDs and completed floors and restores a compatible Floor 8 checkpoint.';
exportCampaignProgress=()=>alphaStartup308.download('MP_SHOOT_Alpha_V308_Save.json',JSON.stringify(alphaSavedCampaign308||campaign,null,2),'application/json');
document.getElementById('exportCampaignBtn').onclick=exportCampaignProgress;
document.getElementById('backupNewGame191').onclick=exportCampaignProgress;
const alphaMergeBefore308=mergeCampaignProgress;
mergeCampaignProgress=raw=>{
 const imported=readCampaign(raw),practice=alphaPractice308,session=campaign;
 if(practice){campaign=alphaSavedCampaign308;alphaPractice308=false;}
 try{
  alphaMergeBefore308(raw);
  if(imported.resumeFloor===8&&imported.levels.floor8?.checkpoint297&&!campaign.levels.floor8?.completed){
   campaignLevel('floor8').checkpoint297=JSON.parse(JSON.stringify(imported.levels.floor8.checkpoint297));writeCampaign();
  }
 }finally{
  if(practice){alphaSavedCampaign308=campaign;campaign=session;alphaPractice308=true;alphaRefresh308();}
 }
};
const alphaFinishBefore308=f8Finish294;
f8Finish294=()=>{
 const wasDone=missionDone;alphaFinishBefore308();
 if(!wasDone&&missionDone){
  const quip=document.querySelector('#complete .debriefQuip');
  if(quip)quip.textContent='You have reached the end of this alpha. Floors 9 and 10 are still in development. Thank you for testing.';
 }
};
const mode308=document.createElement('div');mode308.id='alphaMode308';mode308.hidden=true;document.body.append(mode308);
canvas.addEventListener('webglcontextlost',e=>{
 e.preventDefault();uiPaused=true;document.exitPointerLock?.();
 alphaStartup308.fail('3D graphics were interrupted','Restart the browser and open the game again. Your last campaign save remains in this browser. Save an error report if this repeats.');
});
try{const key='mpshoot_alpha_storage_probe';localStorage.setItem(key,'ok');localStorage.removeItem(key);}catch(_){campaignSaveAvailable=false;}
refreshMenu191();alphaStartup308.ready=true;document.getElementById('alphaBoot308').hidden=true;
