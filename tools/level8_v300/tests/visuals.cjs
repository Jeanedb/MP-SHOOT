const {harness}=require('./harness.cjs');harness(async({page,run,spawn,assert,path,output,fs})=>{
 await spawn();await run('Object.assign(boss,{x:191,z:60,y:1.7,facing:Math.PI});Object.assign(player,{x:191,z:68,y:1.62,yaw:0,pitch:.04});f8.captionTime=0');
 const capture=async(name,code)=>{await run('sgtClearFx300();f8.warning=null;'+code+';updatePresentationHud();render();gl.finish()');await page.screenshot({path:path.join(output,name+'.png')});console.log('CAPTURE',name)};
 await capture('01-idle','boss.sgt.phase=1;sgtState300(boss,"idle",99)');
 await capture('02-march','sgtState300(boss,"march");boss.sgt.marchTime=.3');
 await capture('03-pace-tell','sgtState300(boss,"pace_windup")');
 await capture('04-pace-impact','sgtState300(boss,"pace_impact")');
 await capture('05-stomp-wave','sgtState300(boss,"stomp_windup");sgtState300(boss,"stomp_impact");f8.sgtFx300.waves[0].radius=4.3');
 await capture('06-molten-pools','sgtState300(boss,"lava_windup");sgtState300(boss,"lava_emit");sgtPool300(188,64);sgtPool300(194,64)');
 await capture('07-transformation','boss.hp=48;boss.sgt.phase=2;boss.sgt.phase2=true;sgtState300(boss,"transition")');
 await capture('08-tentacle-tell','sgtState300(boss,"tentacle_windup")');
 await capture('09-tentacle-strike','sgtState300(boss,"tentacle_strike")');
 await capture('10-corpse','boss.alive=false;boss.deathTime=performance.now();boss.sgt.deathStarted=true;sgtState300(boss,"death_3")');
 assert(await run('f6.meshes.every(m=>m.data.every(Number.isFinite))'));
 console.log('PASS native arena/states/effects screenshot fixtures');
},{width:1280,height:800}).catch(e=>{console.error(e);process.exitCode=1});
