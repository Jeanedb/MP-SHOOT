// Bounded world effects. Three wave buffers and three cooling pools; no per-frame image work.
const SGT_RING_SEGMENTS300=64,sgtSin300=Float32Array.from({length:65},(_,i)=>Math.sin(i*Math.PI/32)),sgtCos300=Float32Array.from({length:65},(_,i)=>Math.cos(i*Math.PI/32));
function sgtFxMesh300(count){const m=mesh(new Float32Array(count*8));f6.meshes.push(m);return m;}
function sgtCreateFx300(){const waves=Array.from({length:3},()=>{const m=sgtFxMesh300(64*6);return {active:false,hit:false,radius:0,previous:0,mesh:m,o:{x:0,y:0,z:0,sx:1,sy:1,sz:1,mesh:m,t:f8Art294().plain,tint:[1,.55,.11,.82],em:1}};});
 const data=[];for(let i=0;i<32;i++){const a=i*Math.PI/16,b=(i+1)*Math.PI/16;data.push(0,0,0,.5,.5,0,1,0,Math.cos(a),0,Math.sin(a),0,0,0,1,0,Math.cos(b),0,Math.sin(b),1,1,0,1,0);}const circle=mesh(data);f6.meshes.push(circle);const tell=sgtFxMesh300(24*6);
 return {waves,pools:Array.from({length:3},()=>({active:false,age:0,tick:0})),circle,tell,shots:[],stats:{waves:0,waveHits:0,waveJumps:0,pools:0,poolTicks:0},objects:[]};}
function sgtClearFx300(){const fx=f8?.sgtFx300;if(!fx)return;for(const w of fx.waves)w.active=false;for(const p of fx.pools)p.active=false;for(let i=enemyProjectiles.length-1;i>=0;i--)if(enemyProjectiles[i].sgtLava300)enemyProjectiles.splice(i,1);fx.shots.length=0;}
function sgtDisposeFx300(){const fx=f8?.sgtFx300;if(!fx)return;const ms=fx.waves.map(w=>w.mesh).concat(fx.circle,fx.tell);for(const m of ms){gl.deleteBuffer(m.buf);const i=f6.meshes.indexOf(m);if(i>=0)f6.meshes.splice(i,1);}}
function sgtWave300(e){const fx=f8.sgtFx300,w=fx.waves.find(w=>!w.active);if(!w)return;Object.assign(w,{active:true,hit:false,x:e.x,z:e.z,y:groundHeight(e.x,e.z),radius:.12,previous:0,age:0,lastDistance:Math.hypot(player.x-e.x,player.z-e.z),fresh:true});fx.stats.waves++;}
function sgtPool300(x,z){const fx=f8?.sgtFx300;if(!fx||!f8.sgt?.alive||f8.sgt.sgt.phase===0)return;const r=1.1,y=groundHeight(x,z);if(x<171.3||x>210.7||z<43.3||z>78.7||f8Lava296(x,z)||!navWalkable(x,z))return;
 for(const [dx,dz]of [[r,0],[-r,0],[0,r],[0,-r]])if(f8Lava296(x+dx,z+dz)||Math.abs(groundHeight(x+dx,z+dz)-y)>.18)return;
 const overlap=fx.pools.find(p=>p.active&&Math.hypot(p.x-x,p.z-z)<r*2);if(overlap){overlap.age=0;return;}const p=fx.pools.find(p=>!p.active)||fx.pools.reduce((a,b)=>a.age>b.age?a:b);Object.assign(p,{active:true,x,z,y,r,age:0,tick:.55});fx.stats.pools++;}
function sgtTickFx300(dt){const fx=f8?.sgtFx300;if(!fx)return;const alive=f8.sgt?.alive&&!missionDone&&!f8.fall296;if(!alive)return sgtClearFx300();const jump=f8.jump300?.height||0;
 for(const w of fx.waves){if(!w.active)continue;if(w.fresh){w.fresh=false;continue;}w.previous=w.radius;w.radius+=8.5*dt;w.age+=dt;const d=Math.hypot(player.x-w.x,player.z-w.z),before=w.lastDistance-w.previous,after=d-w.radius;w.lastDistance=d;
  if(!w.hit&&Math.min(before,after)<=.46&&Math.max(before,after)>=-.46&&!f8Lava296(player.x,player.z)){w.hit=true;const clear=lineClear3D(w.x,w.y+.24,w.z,player.x,groundHeight(player.x,player.z)+.24,player.z);if(clear){if(jump>=.58)fx.stats.waveJumps++;else{damagePlayer(14,.45);fx.stats.waveHits++;}}}
  if(w.radius>34)w.active=false;
 }
 for(const p of fx.pools){if(!p.active)continue;p.age+=dt;p.tick-=dt;if(p.age>=4.2||f8Lava296(p.x,p.z)||Math.abs(groundHeight(p.x,p.z)-p.y)>.2){p.active=false;continue;}
  if(p.age>.5&&p.tick<=0&&jump<.55&&Math.abs(groundHeight(player.x,player.z)-p.y)<.3&&Math.hypot(player.x-p.x,player.z-p.z)<p.r+.12){damagePlayer(5,.30);p.tick=.65;fx.stats.poolTicks++;}
 }
}
// Observe native projectile removal; reconstruct the same swept segment to place its cooling pool.
const sgtProjectilesBefore300=updateEnemyProjectiles;updateEnemyProjectiles=dt=>{const fx=activeLevel===8&&f8?.sgtFx300;if(!fx)return sgtProjectilesBefore300(dt);fx.shots.length=0;for(const p of enemyProjectiles)if(p.sgtLava300){p.previousX300=p.x;p.previousY300=p.y;p.previousZ300=p.z;fx.shots.push(p);}sgtProjectilesBefore300(dt);
 for(const p of fx.shots){if(enemyProjectiles.includes(p)||p.life<=0)continue;const ox=p.previousX300,oy=p.previousY300,oz=p.previousZ300,nx=ox+p.vx*dt,ny=oy+p.vy*dt,nz=oz+p.vz*dt,speed=Math.hypot(p.vx,p.vy,p.vz)||1,dist=speed*dt;let nearest=null;
  for(const o of segmentCollision(ox,oz,nx,nz)){const h=rayBox(ox,oy,oz,p.vx/speed,p.vy/speed,p.vz/speed,o);if(h&&h.t>=0&&h.t<=dist+.03&&(!nearest||h.t<nearest.t))nearest=h;}
  if(nearest)sgtPool300(nearest.x-p.vx/speed*.25,nearest.z-p.vz/speed*.25);else if(ny<groundHeight(nx,nz)+.2||segmentPointDistance(ox,oy,oz,nx,ny,nz,player.x,playerChestY(),player.z)<p.r+.3)sgtPool300(nx,nz);
 }
 fx.shots.length=0;
};
function sgtVertex300(d,i,x,y,z,u=0,v=0){d[i]=x;d[i+1]=y;d[i+2]=z;d[i+3]=u;d[i+4]=v;d[i+5]=0;d[i+6]=1;d[i+7]=0;return i+8;}
function sgtRingDraw300(w,vp){const d=w.mesh.data,lo=Math.max(0,w.radius-.19),hi=w.radius+.19;let at=0;
 for(let i=0;i<64;i++){const ax=w.x+sgtCos300[i]*lo,az=w.z+sgtSin300[i]*lo,bx=w.x+sgtCos300[i]*hi,bz=w.z+sgtSin300[i]*hi,cx=w.x+sgtCos300[i+1]*hi,cz=w.z+sgtSin300[i+1]*hi,dx=w.x+sgtCos300[i+1]*lo,dz=w.z+sgtSin300[i+1]*lo;
  const hidden=f8Lava296((ax+cx)/2,(az+cz)/2)||ax<170||cx>212||az<42||cz>80;const ya=hidden?-100:groundHeight(ax,az)+.065,yb=hidden?-100:groundHeight(bx,bz)+.065,yc=hidden?-100:groundHeight(cx,cz)+.065,yd=hidden?-100:groundHeight(dx,dz)+.065;
  at=sgtVertex300(d,at,ax,ya,az);at=sgtVertex300(d,at,bx,yb,bz);at=sgtVertex300(d,at,cx,yc,cz);at=sgtVertex300(d,at,ax,ya,az);at=sgtVertex300(d,at,cx,yc,cz);at=sgtVertex300(d,at,dx,yd,dz);
 }gl.bindBuffer(gl.ARRAY_BUFFER,w.mesh.buf);gl.bufferSubData(gl.ARRAY_BUFFER,0,d);gl.disable(gl.CULL_FACE);renderObj(w.o,vp);gl.enable(gl.CULL_FACE);}
function sgtTellDraw300(e,vp){const q=e.sgt,fx=f8.sgtFx300,w=f8.warning;if(!w||!['pace','tentacle'].includes(w.kind))return;const r=w.kind==='pace'?3.6:6.0,half=w.kind==='pace'?Math.PI/3:Math.PI*.4,d=fx.tell.data;let at=0;
 for(let i=0;i<24;i++){const a=e.facing-half+i*half/12,b=a+half/12,ax=e.x+Math.sin(a)*r,az=e.z-Math.cos(a)*r,bx=e.x+Math.sin(b)*r,bz=e.z-Math.cos(b)*r,ay=f8Lava296(ax,az)?-100:groundHeight(ax,az)+.045,by=f8Lava296(bx,bz)?-100:groundHeight(bx,bz)+.045;at=sgtVertex300(d,at,e.x,groundHeight(e.x,e.z)+.045,e.z);at=sgtVertex300(d,at,ax,ay,az);at=sgtVertex300(d,at,bx,by,bz);at=sgtVertex300(d,at,e.x,-100,e.z);at=sgtVertex300(d,at,e.x,-100,e.z);at=sgtVertex300(d,at,e.x,-100,e.z);}
 gl.bindBuffer(gl.ARRAY_BUFFER,fx.tell.buf);gl.bufferSubData(gl.ARRAY_BUFFER,0,d);gl.disable(gl.CULL_FACE);renderObj({x:0,y:0,z:0,sx:1,sy:1,sz:1,mesh:fx.tell,t:f8Art294().plain,tint:[1,.54,.10,.20+.08*Math.sin(f8.clock*12)],em:1},vp);gl.enable(gl.CULL_FACE);
}
const sgtEffectsBefore300=renderBlastEffects;renderBlastEffects=vp=>{sgtEffectsBefore300(vp);if(activeLevel!==8||!f8?.sgtFx300)return;const fx=f8.sgtFx300;
 for(const w of fx.waves)if(w.active)sgtRingDraw300(w,vp);
 for(const p of fx.pools)if(p.active){const alpha=Math.min(.78,(4.2-p.age)*.75);gl.disable(gl.CULL_FACE);renderObj({x:p.x,y:p.y+.035,z:p.z,sx:p.r,sy:1,sz:p.r,mesh:fx.circle,t:f6Art265().lava,fp112Material:10,tint:[1,.72,.31,alpha],em:1},vp);gl.enable(gl.CULL_FACE);}
 if(f8.sgt?.alive){sgtTellDraw300(f8.sgt,vp);const q=f8.sgt.sgt;if(q.mode==='lava_windup'){renderObj({x:q.targetX,y:groundHeight(q.targetX,q.targetZ)+.05,z:q.targetZ,sx:2.3,sy:.025,sz:2.3,t:f8Art294().plain,tint:[1,.39,.05,.27],em:1},vp);}}
};
