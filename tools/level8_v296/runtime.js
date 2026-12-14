// V296 local encounter controller. Uses the existing gates, weapon hits, AI and saves.
const F8_TIMES296={A:[12,24,42],B:[10,19,29]},F8_PHASES296=['AUTHORITY','ENFORCEMENT','LOSS OF CONTROL'];
function f8Lava296(x,z){return f8Room294(x,z)?.[7]==='void';}
function f8Queue296(name,text,time=4){f8.talk.push({name,text,time});}
function f8Line296(name,text,time=4){f8.speaker=name;f8.caption=text;f8.captionTime=time;tone(name==='SGT MAJOR'?230:420,.09,'triangle',.022,30);}
function f8Alarm296(kind='warning'){if(kind==='impact'){tone(43,.32,'sawtooth',.05,-18);noiseBurst(.18,.035,380);}else{tone(560,.10,'square',.018,-60);tone(230,.16,'triangle',.024,40);}}
function f8Checkpoint296(tag,x=null,z=null){f8.checkpointTag=tag;f8Capture294();if(checkpoint8294&&x!==null)Object.assign(checkpoint8294.player,{x,z,y:groundHeight(x,z)+1.62});}
function f8StartLock296(part){
 if(part==='A'){f8Checkpoint296('Before containment',108.3,0);f8.phase='lockA';f8Queue296('SGT MAJOR','Corporal Magnum. Full security lockdown. Your advancement ends here.',4);f8Queue296('BROCK','My performance continues to exceed local expectations.',3);}
 else{f8Checkpoint296('Emergency relay',96,37);f8.phase='lockB';f8Queue296('SGT MAJOR','Resume containment! Every available member to the final line!',4);}
 f8.part=part;f8.lockClock=0;f8.remaining=F8_TIMES296[part].at(-1)*f8.timing;
 f8.plans=F8_TIMES296[part].map((t,i)=>({id:'S'+(i+(part==='A'?1:4)),deadline:t*f8.timing,passed:false,impact:false,began:i===0?0:null}));
 if(part==='B'){const d=f6.gates.S4;d.open=0;d.target=1;}
 f8.captionTime=0;f8Alarm296();for(const e of enemies)if(e.f8Role296===(part==='A'?'lockA':'lockB')){e.f8Held296=false;e.aware=true;e.last={x:player.x,z:player.z};e.shot=Math.max(e.shot||0,1.0);}
 f6.gates.rear296.target=0;f8Hook295(part==='A'?'control':'relay');
}
function f8Passed296(id){return id==='S1'?player.x>128.85:id==='S2'?player.z>14.85&&player.x>143:id==='S3'?player.x<115.15&&player.z>30:id==='S4'?player.z>42.85:id==='S5'?player.x>104.85&&player.z>55:player.x>128.85&&player.z>55;}
function f8TickDoors296(dt){
 const controlled=new Set();if(['lockA','lockB'].includes(f8.phase))f8.lockClock+=dt;
 for(const p of f8.plans||[]){const d=f6.gates[p.id];controlled.add(d);const before=d.open;
  if(!p.passed&&f8Passed296(p.id)){p.passed=true;f8Alarm296('impact');if(p.id==='S1')f8Queue296('SGT MAJOR','That was not permission to advance.',3);}
  if(p.passed)d.open=Math.max(0,before-dt*.48);
  else{const travel=d.sy+.35,threshold=1.85/travel,remaining=p.deadline-f8.lockClock,index=f8.plans.indexOf(p);if(p.began===null&&f8.plans[index-1]?.passed)p.began=f8.lockClock;d.open=p.began===null?1:Math.max(0,Math.min(1,threshold+(1-threshold)*remaining/Math.max(.1,p.deadline-p.began)));if(f8.part==='B'&&p.id==='S4'&&f8.lockClock<1.2)d.open=Math.min(d.open,f8.lockClock/1.2);if(f8.plans.find(p=>!p.passed)===p)f8.remaining=Math.max(0,remaining);
   if(remaining<=0){f8.failKind='contained';f8.containment296={id:p.id,age:0,start:d.open,reason:'Security barrier '+p.id.slice(1)+' sealed before you cleared it. Retry restores this section.'};for(const k in keys)keys[k]=false;cancelC8Burst();return;}}
  d.target=d.open;
  if(d.open===0&&!p.impact){p.impact=true;f8Alarm296('impact');}
  if(d.open*(d.sy+.35)<1.8)for(const e of enemies){if(!e.alive||e.sgtMajor296)continue;const plane=d.rot?Math.abs(e.x-d.x):Math.abs(e.z-d.z),along=d.rot?Math.abs(e.z-d.z):Math.abs(e.x-d.x);if(plane<.35&&along<d.openingWidth/2-.2)killEnemyFromWorldDamage(e,500);}
 }
 if(f8.phase==='lockA'&&f8.plans.every(p=>p.passed)){f8.phase='relayTransit';f8.remaining=0;f8Queue296('SYSTEM','Reserve hydraulic pressure exhausted. Emergency relay ahead.',4);}
 if(f8.phase==='lockB'&&f8.plans.every(p=>p.passed)){f8.phase='recovery';f8.breached=true;f8.remaining=0;f6.gates.arenaEntry.target=1;enemyProjectiles.length=0;f8Queue296('SGT MAJOR','Override the safety interlocks!',2.8);f8Queue296('SYSTEM','Equipment damage detected. Please submit a maintenance request.',3.2);f8Queue296('BROCK','I will include that in my inspection findings.',3);f8Hook295('failure');}
 // Preserve the first half's sealed state while the second half is active.
 if(f8.part==='B'||['recovery','boss','victory','departing'].includes(f8.phase))for(const id of ['S1','S2','S3']){f6.gates[id].open=f6.gates[id].target=0;}
 if(['lockA','lockB'].includes(f8.phase)){f8.alarmClock-=dt;if(f8.alarmClock<=0){f8.alarmClock=f8.remaining<8?.8:2.8;f8Alarm296();}}
 for(const q of f8.doorHardware||[]){const d=q.d;q.o.y=q.y+d.open*(d.sy+.35);q.o.fpInvisiblePortal=d.open>.995;}
 for(const l of f6.lamps){if(!l.base296)l.base296=l.o.tint.slice();const active=['lockA','lockB'].includes(f8.phase)&&l.x>=108&&l.x<=152;l.o.tint=active?[1,.34,.12,1]:l.base296;l.o.em=active?.72+.12*Math.sin(f8.clock*3):.85;}
 for(const b of f8.beacons||[]){const moving=b.d.open>.01&&b.d.open<.99;b.o.tint=moving?[1,.22,.04,1]:b.d.open>.98?[.36,.77,.5,1]:[.7,.12,.05,1];b.o.em=moving?(f8.clock%1<.5?.9:.5):.5;}
}
function f8SpawnBoss296(){
 if(f8.sgt||f8.bossDead||!f8.breached)return;f8.phase='boss';f8.arenaEntered=true;f8.talk=[];f8Line296('SGT MAJOR','Final inspection, Magnum. I will correct your conduct personally.',5);
 const e=spawn('boss',192,47);e.sgtMajor296=true;e.hp=e.maxHp=96;e.y=groundHeight(e.x,e.z)+1.26;e.aware=true;e.speed=2.8;e.sgt={phase:1,mode:'recover',timer:1.5,attacks:0,reserves:0,nextReserve:0,gate:null,gateTime:0};f8.sgt=e;boss=e;bossStarted=true;bossShield=false;f6.gates.arenaEntry.target=0;f8Hook295('arena');
}
function f8Reserve296(e){const q=e.sgt;if(q.reserves>=4||q.nextReserve<=0)return;const candidates=[[186,39,'northReinforcement'],[198,83,'southReinforcement']].filter(p=>Math.hypot(p[0]-player.x,p[1]-player.z)>7);if(!candidates.length)return;const p=candidates[q.reserves%2%candidates.length];const d=f6.gates[p[2]];d.target=1;const v=spawn(q.reserves%2?'shooter':'charger',p[0],p[1]);v.f8Role296='reserve';v.aware=true;v.last={x:player.x,z:player.z};v.shot=1.5;q.reserves++;q.nextReserve--;}
function f8TickBoss296(e,dt){
 const q=e.sgt;if(!e.alive)return;if((e.cewFreeze||0)>0){e.cewFreeze=Math.max(0,Math.min(.6,e.cewFreeze)-dt);e.state='idle';return;}e.anim+=dt;e.pain=Math.max(0,(e.pain||0)-dt);e.fire=Math.max(0,(e.fire||0)-dt);e.stun=Math.max(0,(e.stun||0)-dt);e.y=groundHeight(e.x,e.z)+1.26;e.facing=Math.atan2(player.x-e.x,-(player.z-e.z));
 const phase=e.hp/e.maxHp<.32?3:e.hp/e.maxHp<.68?2:1;if(phase>q.phase){q.phase=phase;q.nextReserve+=2;f8Queue296('SGT MAJOR',phase===2?'Inspection detail. Restore the prescribed formation!':'Enough procedure. Stand and face me!',3);}
 if(q.nextReserve>0&&f8.clock-(q.lastReserve||-99)>1.8){q.lastReserve=f8.clock;f8Reserve296(e);}
 if(q.gate){q.gateTime-=dt;const d=f6.gates[q.gate],under=Math.abs(player.z-d.z)<.7&&Math.abs(player.x-d.x)<d.openingWidth/2+.3;if(q.gateTime>4){d.target=1;}else if(q.gateTime>0&&!under){d.target=0;}else d.target=1;if(q.gateTime<=0)q.gate=null;}
 q.timer-=dt;
 if(q.mode==='tell'){
  e.state='fire';if(q.timer<=0){if(q.attack==='zone'){if(Math.abs(player.x-q.x)<3.1&&Math.abs(player.z-q.z)<3.6)damagePlayer(16,.5);spawnBlastEffect(q.x,.06,q.z,1.8);f8Alarm296('impact');}
   else if(q.attack==='volley'){for(const k of [-1,0,1])spawnEnemyProjectile(e,{targetX:q.x+k*.9,targetZ:q.z,targetY:groundHeight(q.x,q.z)+1.0,speed:7.5,damage:10,life:5,size:.27});e.fire=.35;combatShot221(e,'heavy');}
   else{q.mode='charge';q.timer=.9;q.fromX=e.x;q.fromZ=e.z;q.hit=false;return;}
   q.mode='recover';q.timer=phase===3?.65:1.05;f8.warning=null;
  }return;
 }
 if(q.mode==='charge'){e.state='walk';const dx=q.x-e.x,dz=q.z-e.z,l=Math.hypot(dx,dz)||1,step=Math.min(l,dt*8);const nx=e.x+dx/l*step,nz=e.z+dz/l*step;if(!enemyBlocked(nx,nz,.42,e)&&terrainStepOK(e.x,e.z,nx,nz)){e.x=nx;e.z=nz;}else q.timer=0;if(!q.hit&&Math.hypot(player.x-e.x,player.z-e.z)<1.35){damagePlayer(20,.6);q.hit=true;}if(q.timer<=0||l<.5){q.mode='recover';q.timer=1.0;f8.warning=null;}return;}
 e.state='walk';const side=q.attacks%2?1:-1,tx=Math.max(176,Math.min(206,player.x+side*4)),tz=Math.max(48,Math.min(76,player.z-3));e.speed=phase===3?3.6:2.7;enemyNavigate(e,tx,tz,dt);e.walk=Math.floor(e.anim*7)&1;
 if(q.timer<=0){q.attacks++;q.attack=phase===3&&q.attacks%3===0?'charge':q.attacks%2?'zone':'volley';q.x=Math.max(170.5,Math.min(211.5,player.x));q.z=Math.max(42.5,Math.min(79.5,player.z));q.mode='tell';q.timer=q.attack==='zone'?1.7:q.attack==='charge'?1.05:1.2;
  f8.warning={x:q.x,z:q.z,kind:q.attack,remaining:q.timer};f8Alarm296();if(q.attacks%3===0&&!q.gate){q.gate=player.z<61?'sectorNorth296':'sectorSouth296';q.gateTime=5.8;f8Queue296('SYSTEM',(player.z<61?'North':'South')+' inspection lane closure. Side aisles remain open.',2.8);}
 }
}
function f8BossDefeat296(){if(f8.bossDead)return;f8.bossDead=true;f8.phase='victory';bossStarted=false;bossShield=false;f8.warning=null;enemyProjectiles.length=0;for(const e of enemies)if(e.f8Role296==='reserve'){e.aware=false;e.last=null;e.combatState='return';e.f8Held296=true;e.state='idle';e.fire=0;}
 for(const id of ['arenaEntry','arenaExit','sectorNorth296','sectorSouth296','northReinforcement','southReinforcement']){f6.gates[id].target=1;f6.gates[id].scriptLocked=false;}f8.talk=[];f8Line296('SYSTEM','Command authority not detected. Disciplinary control offline.',4);f8Queue296('OTTAWA','Sergeant Major authority is offline. The command descent is clear. Proceed to the Commanding Officer.',5);f8Queue296('BROCK','I will brief him on the standard I have established.',4);f8Hook295('victory');f8Alarm296('impact');}
const enemyBefore296=updateEnemy;updateEnemy=(e,dt)=>{if(activeLevel!==8)return enemyBefore296(e,dt);if(e.f8Held296)return;if(e.sgtMajor296)return f8TickBoss296(e,dt);enemyBefore296(e,dt);e.y=groundHeight(e.x,e.z)+1.08;if(f8Lava296(e.x,e.z)&&e.alive)killEnemyFromWorldDamage(e,500);};
const deathBefore296=finishShiftICFight;finishShiftICFight=()=>activeLevel===8&&boss?.sgtMajor296?f8BossDefeat296():deathBefore296();
const texBefore296=eTex;eTex=e=>e.sgtMajor296?f8ChiefTexture296(e):texBefore296(e);
const stepBefore296=playerStep277;playerStep277=(...a)=>activeLevel===8&&f8Lava296(a[2],a[3])?true:stepBefore296(...a);
const blockedBefore296=blocked;blocked=(x,z,...a)=>{if(activeLevel===8&&f8Lava296(x,z)&&!f8Lava296(player.x,player.z)){const g=groundHeight(player.x,player.z);if(colliders().some(o=>o.solid!==false&&o.y-o.sy/2<g+1.85&&o.y+o.sy/2>g+.12&&colliderContains(o,x,z,.28)))return true;}return blockedBefore296(x,z,...a);};
// The shared original impact routine uses an empty relay list to summon Shift IC relays.
// Keep its weapon/death path intact, while excluding that legacy encounter trigger locally.
const impactBefore296=impact;impact=(hit,...args)=>{if(activeLevel!==8||!hit?.enemy?.sgtMajor296)return impactBefore296(hit,...args);const relays=bossRelays;try{if(!bossRelays.length)bossRelays=[{off:true,sgtCompatibility296:true}];return impactBefore296(hit,...args);}finally{bossRelays=relays;}};
const rayBefore296=shootRay;shootRay=(yaw=0,pitch=0)=>{const h=rayBefore296(yaw,pitch);if(activeLevel!==8||!f8?.sgt?.alive)return h;const e=f8.sgt,q=player.yaw+yaw,p=player.pitch+pitch,c=Math.cos(p),b={x:e.x,y:groundHeight(e.x,e.z)+1.27,z:e.z,sx:1.15,sy:2.45,sz:1.05},r=rayBox(player.x,player.y,player.z,Math.sin(q)*c,Math.sin(p),-Math.cos(q)*c,b);return r&&r.t>0&&r.t<playerRange263()&&(!h||r.t<h.t||h.enemy===e)?{...r,enemy:e}:h;};
