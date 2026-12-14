const updateBefore8294=update;update=dt=>{
 if(f8Building)return;if(activeLevel!==8)return updateBefore8294(dt);if(!f8||uiPaused||missionDone||f8.map)return;dt=Math.min(.05,dt);
 if(f6.lift.mode==='arriving'){const a=f6.lift;a.time+=dt;const u=Math.max(0,Math.min(1,a.time-1.3)),v=u*u*(3-2*u);for(const o of a.doors)o.z=a.originZ+o.arrivalSide*(a.closed+(a.opened-a.closed)*v);player.y=1.62;if(a.time>=2.3){a.mode='idle';f8.phase='explore';f8Checkpoint296('Arrival');f8Queue296('SGT MAJOR','Corporal Magnum. Your movement authority is revoked. Remain where you are.',5);f8Queue296('BROCK','My operational judgement remains in force.',3);}updatePresentationHud();drawMap();return;}
 if(f8.fall296){const f=f8.fall296;f.time+=dt;player.x=f.x;player.z=f.z;player.y=f.y-6*f.time*f.time;if(f.time>.85){hp=armor=0;f8.failKind='lava';f8Fail294('Lava contact. Retry returns to the last safe checkpoint.');}updatePresentationHud();drawMap();return;}
 if(f8.containment296){const f=f8.containment296,d=f6.gates[f.id];f.age+=dt;d.open=d.target=Math.max(0,f.start*(1-f.age/.65));for(const q of f8.doorHardware||[]){q.o.y=q.y+q.d.open*(q.d.sy+.35);q.o.fpInvisiblePortal=q.d.open>.995;}if(f.age>=.65){d.open=d.target=0;f8Alarm296('impact');f8Fail294(f.reason);}updatePresentationHud();drawMap();return;}
 if(f8.departing){f8.exitTime+=dt;for(const p of f8.exitDoors||[])p.o.z=60+p.side*(1.4+(4.1-1.4)*Math.max(0,1-f8.exitTime/.8));b1Fade(Math.max(0,Math.min(1,(f8.exitTime-.8)/.8)));if(f8.exitTime>=3.2)f8Finish294();return;}
 const oldY=player.y,poses=Object.values(f6.gates).filter(d=>d.containment295).map(d=>[d,d.open]);updateBefore8294(dt);for(const [d,v]of poses)d.open=v;
 if(missionDone||hp<=0)return;f8.clock+=dt;f8.captionTime=Math.max(0,f8.captionTime-dt);if(f8.warning)f8.warning.remaining=Math.max(0,f8.warning.remaining-dt);
 if(f8Lava296(player.x,player.z)){f8.fall296={time:0,x:player.x,z:player.z,y:oldY};player.y=oldY;cancelC8Burst();for(const k in keys)keys[k]=false;f8Line296('LAVA CONTACT','Maintain your footing. Safe checkpoint available.',2);return;}
 const room=f8Room294(player.x,player.z)?.[0],index=F8_REVIEW295.findIndex(r=>r[0]===room);if(index>f8.reviewStep)f8.reviewStep=index;
 if(!f8.restriction296&&player.x>38&&player.z<12){f8.restriction296=true;f6.gates.intake.target=0;f8Queue296('SGT MAJOR','All personnel. Apprehend Corporal Magnum. Restore proper formation.',4);}
 if(f8.phase==='explore'&&player.x>111.5&&player.z>-4&&player.z<4)f8StartLock296('A');
 if(f8.phase==='relayTransit'&&room==='Emergency Relay'){f8.phase='relay';enemyProjectiles.length=0;f8Checkpoint296('Emergency relay');f8Queue296('SYSTEM','Reserve pressure conflict. Reload and take supplies. Containment resumes at the far exit.',6);}
 if(f8.phase==='relay'&&player.z>40&&player.x>91&&player.x<101)f8StartLock296('B');
 f8TickDoors296(dt);if(missionDone)return;
 if(f8.phase==='recovery'&&room==='Recovery'&&!f8.recoverySeen296){f8.recoverySeen296=true;f8Checkpoint296('Recovery');}
 if(f8.breached&&!f8.bossDead&&room==='Final approach'&&!f8.preBoss296){f8.preBoss296=true;f8Checkpoint296('Final Inspection',164,60);}
 if(f8.breached&&!f8.bossDead&&!f8.sgt&&(room==='The Final Inspection'||room==='Arena cross axis')&&player.x>174.8)f8SpawnBoss296();
 if(f8.sgt&&!f8.sgt.alive&&!f8.bossDead)f8BossDefeat296();
 if(f8.captionTime<=0&&f8.talk.length){const t=f8.talk.shift();f8Line296(t.name,t.text,t.time);}
 f8.musicClock-=dt;if(f8.musicClock<=0){const intense=['lockA','lockB','boss'].includes(f8.phase);f8.musicClock=intense?.42:1.2;if(uiVolume>0){tone(intense?f8.phase==='boss'?65:82:49,.13,'triangle',intense?.012:.004,0);if(intense&&Math.floor(f8.clock*2)%2===0)noiseBurst(.05,.007,650);}}
 updatePresentationHud();drawMap();
};
