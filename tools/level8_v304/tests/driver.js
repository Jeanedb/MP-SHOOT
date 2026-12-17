// Test-only native input driver. Never included in the standalone game.
globalThis.testPlan298=(gx,gz)=>{
 let path=findNavPath(player.x,player.z,gx,gz);if(path.length)return {path,door:null};
 const ds=Object.entries(f6.gates).filter(([id,d])=>d.f8Gate&&!d.scriptLocked&&d.open<.78&&d.target===0).sort((a,b)=>Math.hypot(a[1].x-player.x,a[1].z-player.z)+Math.hypot(a[1].x-gx,a[1].z-gz)-Math.hypot(b[1].x-player.x,b[1].z-player.z)-Math.hypot(b[1].x-gx,b[1].z-gz));
 for(const [id,d]of ds){for(const side of [-1,1]){const x=d.x+(d.rot?side*1.35:0),z=d.z+(d.rot?0:side*1.35);path=findNavPath(player.x,player.z,x,z);if(path.length)return {path,door:id};}}
 return {path:[],door:null};
};
globalThis.testGo298=(gx,gz,seconds,combat=false,bossOnly=false)=>{let path=[],index=0,door=null,shots=0,opens=[],minHp=hp,stuck=0;
 for(let frame=0;frame<seconds/.025&&!missionDone;frame++){
 if(Math.hypot(gx-player.x,gz-player.z)<.65&&!bossOnly)break;
 if(frame%40===0){const p=testPlan298(gx,gz);path=p.path;door=p.door;index=0;}
 while(index<path.length&&Math.hypot(path[index][0]-player.x,path[index][1]-player.z)<.18)index++;
 if(door){const d=f6.gates[door];if(Math.hypot(d.x-player.x,d.z-player.z)<1.75&&nearDoor()===d){interact();opens.push(door);path=[];door=null;}}
 keys.Space=false;if(f8?.sgt?.alive&&f8.sgtFx300){for(const w of f8.sgtFx300.waves){if(!w.active||w.hit)continue;const t=(Math.hypot(player.x-w.x,player.z-w.z)-w.radius)/8.5;if(t>=.12&&t<.35)keys.Space=true;}}
 let shot=false;adsHeld=false;keys.ShiftLeft=true;
 if(combat&&frame%10===0&&fireCooldown<=0&&smgReload<=0){for(const e of enemies.filter(e=>e.alive&&(!bossOnly||e.sgtMajor296)).sort((a,b)=>Math.hypot(a.x-player.x,a.z-player.z)-Math.hypot(b.x-player.x,b.z-player.z))){if(e.kind==='shield'&&shieldFrontFacingPlayer(e))continue;if(Math.hypot(e.x-player.x,e.z-player.z)>24||!lineClear3D(player.x,player.y,player.z,e.x,enemyEyeY(e),e.z))continue;player.yaw=Math.atan2(e.x-player.x,player.z-e.z);player.pitch=Math.atan2(enemyEyeY(e)-player.y,Math.hypot(e.x-player.x,e.z-player.z));if(shootRay()?.enemy!==e)continue;keys.KeyW=false;adsAmount=1;smgHeld=false;triggerC8();smgHeld=false;shots++;shot=true;break;}}
 if(!shot&&index<path.length){const p=path[index];player.yaw=Math.atan2(p[0]-player.x,player.z-p[1]);player.pitch=0;keys.KeyW=true;}else keys.KeyW=false;
 if(combat&&smgAmmo===0)startSMGReload();update(.025);minHp=Math.min(minHp,hp);if(f8.bossDead&&bossOnly)break;
 }
 keys.KeyW=keys.ShiftLeft=keys.Space=adsHeld=false;return {phase:f8.phase,hp,armor,minHp,shots,opens,ammo:smgAmmo+smgReserve,kills,x:player.x,z:player.z,y:player.y,t:f8.lockClock,bhp:f8.sgt?.hp};};
