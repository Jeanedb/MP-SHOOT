function f8TransferUse305(p){
 if(!f8.bossDead)return f8Line296('TRANSFER CONTROL','Release retained by Sergeant Major authority.',4);
 if(f8.reassignment305.released)return f8Line296('TRANSFER CONTROL','This is a one-way development opportunity. Step into the open chute.',5);
 f8.reassignment305.released=true;f8.talk=[];p.used=true;f8TransferPose305();sEnvSwitch();
 f8Line296('MANUAL RELEASE','Retaining bolts withdrawn. Stand clear while the hatch opens.',4);
 f8Checkpoint296('Downward reassignment / manual release',219.0,59.3);
}
function f8TransferMouth305(x,z){const c=F8_CHUTE305;return x>c.entryX&&x<c.x1-.3&&z>c.z0+.3&&z<c.z1-.3;}
function f8TransferBegin305(){
 if(!f8.bossDead||f8.departing||!f8.reassignment305.released||f8.reassignment305.open<1||!f8TransferMouth305(player.x,player.z))return;
 f8.departing=true;f8.phase='departing';f8.exitTime=0;f8.map=false;f8FullMap294();f8.talk=[];f8.warning=null;
 const q=f8.transfer305;q.start={x:player.x,y:player.y,z:player.z,yaw:player.yaw,pitch:player.pitch};q.sounds=0;
 for(const k in keys)keys[k]=false;cancelC8Burst();smgHeld=false;adsHeld=false;enemyProjectiles.length=playerProjectiles.length=0;
 f8Hook295('exit');f8Line296('DOWNWARD REASSIGNMENT','Personnel transfer accepted. Return route: not provided.',5);f8Alarm296('impact');
}
function f8TransferDescent305(dt){
 const q=f8.transfer305;if(!q?.start)return;
 f8.exitTime+=dt;const t=f8.exitTime,ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);},u=ease(t/.7),v=Math.max(0,(t-.65)/3.1),a=q.start;
 for(const k in keys)keys[k]=false;
 player.x=a.x+(224-a.x)*u;player.z=a.z+(60-a.z)*u;
 player.y=a.y-(1.7*u)-28*Math.min(1,v*v);
 const turn=Math.atan2(Math.sin(Math.PI/2-a.yaw),Math.cos(Math.PI/2-a.yaw));player.yaw=a.yaw+turn*u;player.pitch=a.pitch+(-1.22-a.pitch)*u;
 for(const [i,at]of [.65,1.55,2.45].entries())if(t>=at&&q.sounds<=i){q.sounds=i+1;if(uiVolume>0){tone(56-i*7,.18,'sawtooth',.018,-14);noiseBurst(.14,.012,340);}}
 b1Fade(Math.max(0,Math.min(1,(t-3.1)/.8)));updatePresentationHud();
 if(t>=4.25){q.arrived=true;f8Finish294();}
}
function f8TransferSeal305(){const d=f6.gates.rear296;d.open=d.target=0;d.scriptLocked=true;d.lockReason='MOVEMENT RESTRICTION REMAINS IN FORCE';}
function f8TransferTick305(dt){
 const q=f8.transfer305,s=f8.reassignment305;if(!q||!s||f8.departing)return;
 if(f8.bossDead&&!q.victorySeen){
  q.victorySeen=true;f8TransferSeal305();
  f8Checkpoint296('Movement restriction retained',208.8,60);
 }
 if(s.released&&s.open<1){s.open=Math.min(1,s.open+dt/2.0);if(s.open>1-1e-7){s.open=1;f8Alarm296('impact');f8Line296('TRANSFER CONTROL','Chute open. Step past the inspection line to descend.',5);}f8TransferPose305();}
 f8TransferBegin305();
}
const transferUpdateBefore305=update;
update=dt=>{transferUpdateBefore305(dt);if(activeLevel===8&&f8&&!uiPaused&&!missionDone&&!f8.map&&!f8.fall296)f8TransferTick305(Math.min(.05,dt));};
const transferObjectiveBefore305=f8Objective294;
f8Objective294=()=>{if(!f8?.bossDead)return transferObjectiveBefore305();if(f8.departing)return 'DOWNWARD REASSIGNMENT / UNAUTHORIZED DESCENT';const s=f8.reassignment305;return !s?.released?'MAIN ELEVATOR LOCKED / RELEASE THE TRANSFER CHUTE':s.open<1?'MANUAL RELEASE / HATCH OPENING':'TRANSFER CHUTE OPEN / STEP INTO THE SHAFT';};
const transferTargetBefore305=f8Target294;
f8Target294=()=>f8?.bossDead?(f8.reassignment305?.open>=1?[222.3,60]:[F8_CHUTE305.leverX,F8_CHUTE305.leverZ]):transferTargetBefore305();
const transferHudBefore305=f8Hud294;
f8Hud294=()=>{transferHudBefore305();if(activeLevel!==8||!f8?.bossDead||missionDone)return;const el=document.getElementById('f8Status294');if(el)el.querySelector('b').textContent=f8.departing?'DOWNWARD REASSIGNMENT':'MOVEMENT RESTRICTION REMAINS IN FORCE';};
const transferPresentationBefore305=updatePresentationHud;
updatePresentationHud=()=>{transferPresentationBefore305();if(activeLevel===8&&f8?.bossDead&&!missionDone)keysEl.textContent=f8.departing?'TRANSFER / ONE WAY':f8.reassignment305?.open>=1?'TRANSFER / OPEN':f8.reassignment305?.released?'TRANSFER / OPENING':'TRANSFER / MANUAL RELEASE';};
function f8TransferRestore305(){
 if(activeLevel!==8||!f8?.transfer305)return;
 f8.reassignment305??={released:false,open:0};const s=f8.reassignment305;
 if(!f8.bossDead){s.released=false;s.open=0;}else{f8.transfer305.victorySeen=true;f8TransferSeal305();}
 s.open=Math.max(0,Math.min(1,Number(s.open)||0));
 if(s.released&&s.open>=1&&f8TransferMouth305(player.x,player.z))Object.assign(player,{x:219,z:60,y:1.62});
 f8TransferPose305();updatePresentationHud();drawMap();
}
const transferStartBefore305=startLevel8;startLevel8=(...args)=>{const out=transferStartBefore305(...args);f8TransferRestore305();return out;};
const transferRetryBefore305=f8Retry294;f8Retry294=()=>{const out=transferRetryBefore305();f8TransferRestore305();return out;};
// Preserve native validation for ordinary milestones. The ending adds only a
// bounded victory snapshot, with exactly one defeated boss and up to four reserves.
const transferValidBefore305=f8ValidCheckpoint297;
f8ValidCheckpoint297=q=>{
 const s=q?.state,r=s?.flags?.reassignment305;
 if(r!==undefined&&(!r||typeof r.released!=='boolean'||!Number.isFinite(r.open)||r.open<0||r.open>1||!r.released&&r.open!==0||r.released&&!s.flags.bossDead))return false;
 if(s?.flags?.phase!=='victory')return transferValidBefore305(q);
 if(q.build!==298||s.flags.bossDead!==true||s.flags.breached!==true||s.flags.departing||!Array.isArray(s.actors)||s.actors.length<F8_GUARDS294.length+1||s.actors.length>F8_GUARDS294.length+5||JSON.stringify(q).length>=120000)return false;
 const extra=s.actors.slice(F8_GUARDS294.length),chief=extra.filter(e=>e.kind==='boss'&&e.sgtMajor296===true&&e.alive===false&&e.hp<=0);
 if(chief.length!==1||!extra.every(e=>Number.isFinite(e.x)&&Number.isFinite(e.z)&&Number.isFinite(e.hp)&&Math.abs(e.x)<300&&Math.abs(e.z)<150&&e.hp> -2000&&e.hp<2000&&(e===chief[0]||e.f8Role296==='reserve'&&['shooter','charger'].includes(e.kind))))return false;
 const projected={...q,state:{...s,flags:{...s.flags,phase:'recovery'},actors:s.actors.slice(0,F8_GUARDS294.length)}};
 return transferValidBefore305(projected);
};
// The original startup read predates this extension; retain a valid ending save.
campaign=readCampaign();refreshMenu191();
