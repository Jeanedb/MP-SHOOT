const {harness}=require('./harness.cjs');
harness(async({page,run,step,spawn,assert,fs,path,output})=>{
 await run(fs.readFileSync(path.join(__dirname,'driver.js'),'utf8'));
 const results=[];
 for(const difficulty of ['recruit','standard','hard']){
  await spawn(difficulty);
  assert(await run('hp===100&&armor===50&&boss.hp===96'));
  const points=[[183,56],[199,68],[183,68],[199,56],[192,53],[192,47],[191,63]];
  for(let i=0;i<55&&!await run('f8.bossDead');i++){
   const r=await run(`testGo298(${points[i%7][0]},${points[i%7][1]},3.2,true,true)`);
   assert(r.hp>0&&!await run('missionDone'),JSON.stringify({difficulty,...r}));
  }
  assert(await run('f8.bossDead&&!bossShield&&f8.sgt.sgt.phaseChanges===1'));
  const result=await run('({hp,armor,ammo:smgAmmo+smgReserve,reserves:boss.sgt.reserves,phaseChanges:boss.sgt.phaseChanges,stats:f8.sgtFx300.stats,events:boss.sgt.events})');
  results.push({difficulty,...result});console.log('PASS actual native C8 combat / normal 100 health, 50 armour / '+difficulty,JSON.stringify(result));
 }
 fs.writeFileSync(path.join(output,'boss-live-results.json'),JSON.stringify(results,null,2));
}).catch(e=>{console.error(e);process.exitCode=1});
