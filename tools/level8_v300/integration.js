// Arena-only vertical dodge. Native horizontal movement, walls and lethal map lava remain authoritative.
function sgtArena300(){return activeLevel===8&&f8?.sgt&&player.x>170&&player.x<212&&player.z>42&&player.z<80&&!f8.fall296&&!f8Lava296(player.x,player.z);}
function sgtJump300(dt){const j=f8?.jump300;if(!j)return;if(!sgtArena300()){j.active=false;j.height=0;j.held=!!keys.Space;return;}const down=!!keys.Space;if(down&&!j.held&&!j.active){j.active=true;j.time=0;}j.held=down;if(j.active){j.time+=dt;j.height=Math.max(0,5.8*j.time-7.5*j.time*j.time);if(j.time>=11.6/15){j.active=false;j.height=0;}}}
window.addEventListener('keydown',e=>{if(e.code==='Space'&&sgtArena300()&&!uiPaused&&!missionDone)e.preventDefault();},true);
// This existing hook runs immediately after native grounded movement, before combat/projectile updates.
const sgtPickupsBefore300=updateGameplayPickups;updateGameplayPickups=dt=>{if(sgtArena300()&&f8.jump300)player.y=groundHeight(player.x,player.z)+1.62+f8.jump300.height;return sgtPickupsBefore300(dt);};
const sgtUpdateBefore300=update;update=dt=>{if(activeLevel!==8||!f8?.sgt)return sgtUpdateBefore300(dt);if(uiPaused||missionDone||f8.map)return sgtUpdateBefore300(dt);dt=Math.min(.05,dt);sgtJump300(dt);sgtUpdateBefore300(dt);if(activeLevel===8&&!uiPaused&&!missionDone&&!f8.fall296)sgtTickFx300(dt);};
const sgtStartBefore300=startLevel8;startLevel8=(...args)=>{sgtDisposeFx300();return sgtStartBefore300(...args);};
const sgtBridgesBefore300=f8BridgesTick298;f8BridgesTick298=dt=>{if(activeLevel===8&&f8?.sgt?.sgt?.deathStarted&&!f8.bossDead){const phase=f8.phase;f8.phase='victory';try{return sgtBridgesBefore300(dt);}finally{f8.phase=phase;}}return sgtBridgesBefore300(dt);};
const sgtObjectiveBefore300=f8Objective294;f8Objective294=()=>f8?.sgt?.sgt?.deathStarted&&!f8.bossDead?'SERGEANT MAJOR / AUTHORITY COLLAPSING':sgtObjectiveBefore300();
const sgtHudBefore300=f8Hud294;f8Hud294=()=>{sgtHudBefore300();if(activeLevel!==8||!f8?.sgt||missionDone)return;if(f8.sgt.sgt.deathStarted&&!f8.bossDead){const el=document.querySelector('#f8Status294 span');if(el)el.textContent='COMMAND AUTHORITY COLLAPSING';}};

const sgtPresentationBefore300=updatePresentationHud;updatePresentationHud=()=>{sgtPresentationBefore300();if(activeLevel===8&&f8?.sgt?.alive&&f8.phase==='boss')hintEl.textContent+=' · SPACE JUMP';};
