const{harness}=require('./harness.cjs');harness(async({page,run,assert,fs,path,output})=>{
 console.log('CONTENT',await run('JSON.stringify(f8.contentStats301)'));
 await run('for(const e of enemies)e.alive=false;enemyProjectiles.length=0;f8.captionTime=0;f8.talk=[]');
 const shot=async(name,px,pz,py,tx,tz,ty=2)=>{await run(`(()=>{const [x,z,y,tx,tz,ty]=${JSON.stringify([px,pz,py,tx,tz,ty])};Object.assign(player,{x,z,y,yaw:Math.atan2(tx-x,z-tz),pitch:Math.atan2(ty-y,Math.hypot(tx-x,tz-z))});updatePresentationHud();render();gl.finish()})()`);await page.screenshot({path:path.join(output,name+'.png')});console.log('CAPTURE',name)};
 await shot('statue-front',8,1.6,1.62,21.6,1.6,5.0);
 await shot('statue-three-quarter',10,10,1.62,21.6,1.6,4.6);
 await shot('statue-gallery',21.6,-24.8,4.62,21.6,1.6,5.4);
 await shot('statue-inscription',12,1.6,1.62,17.48,1.6,.83);
 await shot('holding-corridor',-6,-43.5,1.62,4,-46.4,1.8);
 await shot('cell-bars',-2.8,-43.4,1.62,-2.8,-50.4,1.65);
 await shot('cell-interior',-2.8,-47.3,1.62,-2.8,-52.2,1.7);
 await shot('holding-performance',-6,-44.5,1.62,-8.62,-51.2,2.17);
 await shot('standards-cabinet',-23.2,-8.8,1.62,-23.2,-12.52,2.0);
 await shot('court-speakers',5,-6,1.62,2.96,-16,6.0);
 await shot('thermal-speakers',8.8,39,1.62,8.8,38.82,7.0);
 await shot('office-commendations',150,74,1.62,150,79.78,2.6);
 assert(await run('f6.meshes.every(m=>m.data.every(Number.isFinite))'));
 console.log('PASS finite native geometry and visual fixtures');
}).catch(e=>{console.error(e);process.exitCode=1});
