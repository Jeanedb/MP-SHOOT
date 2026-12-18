// Alpha starting equipment is separate from the historical developer/save-suppression flag.
let alphaAllWeaponsChoice310=uiStoreGet('mpshoot_alpha_all_weapons','0')==='1';
let alphaNewCampaignKit310=null,alphaPracticeKit310=false;
const alphaChoices310=[];

function alphaKit310(base){
 return {...base,weapons:[...DETACHMENT_WEAPONS],ammo:{
  sidearm:12,sidearmReserve:240,smg:30,smgReserve:180,shotgun:6,shotgunReserve:48,
  c6:100,c6Reserve:400,launcher:1,launcherReserve:8,lidar:100,lidarReserve:400,cew:3,cewReserve:24
 }};
}
function alphaChoice310(id,explanation){
 const label=document.createElement('label');label.className='alphaLoadout310';
 const checkbox=document.createElement('input');checkbox.type='checkbox';checkbox.id=id;checkbox.checked=alphaAllWeaponsChoice310;
 const words=document.createElement('span'),title=document.createElement('strong'),detail=document.createElement('small');
 title.textContent='START WITH ALL WEAPONS';detail.textContent=explanation;
 words.append(title,detail);label.append(checkbox,words);alphaChoices310.push(checkbox);
 checkbox.onchange=()=>{
  alphaAllWeaponsChoice310=checkbox.checked;
  uiStoreSet('mpshoot_alpha_all_weapons',checkbox.checked?'1':'0');
  for(const choice of alphaChoices310)choice.checked=checkbox.checked;
 };
 return label;
}
deployBtnEl.after(alphaChoice310('alphaCampaignWeapons310','Alpha testers · all nine weapons and finite ammo. Applies to a new campaign.'));
document.querySelector('#missionSelectScreen .alphaPanel308 .alphaFloorGrid308').before(
 alphaChoice310('alphaFloorWeapons310','Alpha testers · all nine weapons and finite ammo for the selected practice floor.'));
document.getElementById('newGameDescription191').after(
 alphaChoice310('alphaConfirmWeapons310','All nine weapons and finite ammo. Campaign progress still saves.'));
document.querySelector('#missionSelectScreen .alphaPanel308 > p').textContent=
 'Jump into any floor for a practice run. Choose issued equipment or enable all weapons below. Your campaign save stays where you left it.';

const alphaReadBefore310=readCampaign;
readCampaign=(raw=null)=>{
 const clean=alphaReadBefore310(raw);
 try{
  const value=JSON.parse(raw??localStorage.getItem(CAMPAIGN_SAVE_KEY)??'null');
  if(value?.version===1&&value.levels&&typeof value.levels==='object'&&value.alphaAllWeapons310===true)clean.alphaAllWeapons310=true;
 }catch(_){/* optional alpha setting */}
 return clean;
};
// The campaign was initially read before this integration was installed.
if(readCampaign().alphaAllWeapons310)campaign.alphaAllWeapons310=true;

const alphaNewBefore310=requestNewGame191;
requestNewGame191=()=>{alphaNewCampaignKit310=alphaAllWeaponsChoice310;return alphaNewBefore310();};
const alphaConfirmBefore310=document.getElementById('confirmNewGame191').onclick;
document.getElementById('confirmNewGame191').onclick=()=>{
 alphaNewCampaignKit310=alphaAllWeaponsChoice310;return alphaConfirmBefore310();
};
const alphaCancelBefore310=document.getElementById('cancelNewGame191').onclick;
document.getElementById('cancelNewGame191').onclick=()=>{
 alphaNewCampaignKit310=null;return alphaCancelBefore310();
};
document.getElementById('newGameDialog191').addEventListener('cancel',()=>{alphaNewCampaignKit310=null;});

const alphaStartBefore310=startCampaignFloor191;
startCampaignFloor191=floor=>{
 if(alphaNewCampaignKit310!==null){
  campaign.alphaAllWeapons310=alphaNewCampaignKit310;alphaNewCampaignKit310=null;
 }
 return alphaStartBefore310(floor);
};
const alphaPracticeBefore310=alphaPracticeFloor308;
alphaPracticeFloor308=floor=>{
 alphaPracticeKit310=alphaAllWeaponsChoice310;return alphaPracticeBefore310(floor);
};
const alphaIssuedBefore310=alphaLoadout308;
alphaLoadout308=floor=>{
 const issued=alphaIssuedBefore310(floor);
 return alphaPracticeKit310?alphaKit310(issued):issued;
};
const alphaFloor1Before310=startV14GreyboxMission;
startV14GreyboxMission=(...args)=>{
 const result=alphaFloor1Before310(...args);
 if(alphaPractice308?alphaPracticeKit310:campaign.alphaAllWeapons310){
  applyB1Inventory(alphaKit310({equipped:'sidearm',health:hp,armour:armor}),true);
  updatePresentationHud();
 }
 return result;
};

// Backups retain the campaign's choice independently of the menu preference.
const alphaImportBefore310=mergeCampaignProgress;
mergeCampaignProgress=raw=>{
 const incoming=readCampaign(raw);alphaImportBefore310(raw);
 if(incoming.alphaAllWeapons310){
  const practice=alphaPractice308,session=campaign;
  if(practice){campaign=alphaSavedCampaign308;alphaPractice308=false;}
  try{campaign.alphaAllWeapons310=true;writeCampaign();}
  finally{if(practice){alphaSavedCampaign308=campaign;campaign=session;alphaPractice308=true;}}
 }
};
const alphaRefreshBefore310=alphaRefresh308;
alphaRefresh308=()=>{
 alphaRefreshBefore310();
 if(uiGameStarted&&(alphaPractice308?alphaPracticeKit310:campaign.alphaAllWeapons310)){
  document.getElementById('alphaMode308').textContent+=' · ALL WEAPONS START';
 }
};
const alphaDetailsBefore310=alphaDiagnostics308;
alphaDiagnostics308=()=>({...alphaDetailsBefore310(),allWeaponsStart:uiGameStarted?!!(alphaPractice308?alphaPracticeKit310:campaign.alphaAllWeapons310):alphaAllWeaponsChoice310});
refreshMenu191();
