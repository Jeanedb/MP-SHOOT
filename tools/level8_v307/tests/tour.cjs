const {harness}=require('./harness.cjs');
const dir=process.env.MP_SHOOT_TEST_OUTPUT;
const views=[
['Entrance',-56,0,-39,0,.19],['Processing',-37,0,-22,-5,.11],['North Intake',-29,-14,-30,-30,.15],
['Barracks',-30,-33,-26,-49,.12],['Wash',-29,-56,-30,-65,.08],['Archive',-20,-61,-4,-61,.03],
['Casualty',-38,-41,-50,-41,.06],['Holding',-7,-44,7,-45,.12],['Registry',25,-44,28,-54,.05],
['Reading',37,-45,52,-45,.11],['Gallery',-3,-25,23,-24,.05],['Court',2,0,24,0,.18],
['Rostrum',24,-7,23,-22,.24],['South',22,7,22,20,.23],['Kit',-30,19,-39,20,.09],
['Property',-40,20,-49,20,.08],['Stores',-21,34,-33,34,.1],['Workshop',-26,43,-21,56,.04],
['Cistern',22,35,22,70,.01],['Pressure',29,68,29,74,.06],['Dispatch',46,0,66,0,.19],
['North link',55,-31,66,-31,.12],['Strategy',76,-11,83,-30,.12],['Orders',61,-38,57,-48,.08],
['Security',87,0,109,0,.13],['Last chance',99,0,120,0,.09],['Control',99,2,99,7,.06],
['Hydraulic',131,0,147,5,.12],['Catwalk',148,33,105,33,.07],['Relay',102,33,93,37,.16],
['Last line',97,60,130,60,.03],['Recovery',144,60,157,60,.07],['Office',150,69,150,78,.05],
['Arena',174,60,192,60,.14],['Dais',192,54,192,42,.14],['Chute',213,60,227,60,.08]];
harness(async({page,run,fs})=>{
 fs.mkdirSync(dir,{recursive:true});await run('for(const e of enemies)e.alive=false;enemyProjectiles.length=0;f8.captionTime=0;f8.talk=[];f8.phase="explore";');
 await run('f8.map=true;f8FullMap294()');fs.writeFileSync(dir+'/map.png',Buffer.from(await run('document.querySelector("#f8Map294 canvas").toDataURL().split(",")[1]'),'base64'));await run('f8.map=false;f8FullMap294()');
 const audit=await run(`(()=>{const data={};data.controls=Object.entries(f6.controls).map(([id,p])=>[id,p.x,p.z,p.screen?.x,p.screen?.z,blocked(p.x,p.z,.28)]);data.arches=f8.arches304;data.gates=Object.entries(f6.gates).map(([id,p])=>[id,p.x,p.z,p.sy,p.open]);data.poses=[];for(const [n,x,z] of ${JSON.stringify(views)}) if(blocked(x,z,.28))data.poses.push(n);return data})()`);fs.writeFileSync(dir+'/audit.json',JSON.stringify(audit));console.log(audit.controls,audit.poses);
 for(let start=0;start<views.length;start+=9){
 const b64=await run(`(()=>{const c=document.createElement('canvas');c.width=1440;c.height=900;const ctx=c.getContext('2d');for(const [i,[name,x,z,tx,tz,pitch]]of ${JSON.stringify(views.slice(start,start+9))}.entries()){Object.assign(player,{x,z,y:groundHeight(x,z)+1.62,yaw:Math.atan2(tx-x,z-tz),pitch});render();const u=i%3*480,v=Math.floor(i/3)*300;ctx.drawImage(gl.canvas,u,v,480,300);ctx.fillStyle='black';ctx.fillRect(u,v,125,19);ctx.fillStyle='white';ctx.font='14px monospace';ctx.fillText(name,u+3,v+15)}return c.toDataURL().split(',')[1]})()`);fs.writeFileSync(dir+'/tour'+start+'.png',Buffer.from(b64,'base64'));console.log(start);
 }
},{width:960,height:600}).catch(e=>{console.error(e);process.exitCode=1});
