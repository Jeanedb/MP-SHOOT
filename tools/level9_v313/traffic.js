// Players can step over any unguarded exterior drop. The archive and
// the rest of the building still use their own walls, rails and doors.
function step313(ax,az,x,z){
 const here=room9(ax,az),next=room9(x,z);
 if(!here)return false; // the first axis has already carried us off the edge
 if(!next)return !here.roof;
 if(here.zone==='end'&&next.zone==='end'&&next.height(x,z)<here.height(ax,az))return true;
 return terrainStepOK(ax,az,x,z);
}
// A defence balcony shares its inner edge with the lower parade square.
// Step off onto that square under gravity, never through it into the lava.
function settle313(r,y,dt){
 const floor=player.y;
 if(r.zone!=='end'||y-floor<=.24&&!f9.drop){f9.drop=0;return;}
 f9.drop=(f9.drop||0)+28*dt;
 player.y=Math.max(floor,y-f9.drop*dt);
 if(player.y<=floor)f9.drop=0;
}
function routeFloor313(x,z){
 const r=room9(x,z);
 if(!r)return false;
 if(r.roof)return true;
 // Keep the map's route a comfortable step away from a drop.
 return [[.8,0],[-.8,0],[0,.8],[0,-.8]].every(([a,b])=>room9(x+a,z+b));
}
function beginFall313(x,z,y){
 const dx=player.x-x,dz=player.z-z,s=Math.hypot(dx,dz)||1;
 f9.fall={time:0,y,dx:dx/s,dz:dz/s,pitch:player.pitch};
 player.y=y;
 if(uiVolume>0)noiseBurst(.37,.028,220);
}
function fall313(dt){
 const f=f9.fall;
 f.time+=dt;
 // Carry momentum past the fascia and tilt toward the lava on the way down.
 const ds=dt*1.6*Math.max(0,1-f.time);
 const x=player.x+ds*f.dx,z=player.z+ds*f.dz;
 if(!room9(x,z)){player.x=x;player.z=z;}
 player.y=f.y-15*f.time*f.time;
 const t=Math.min(1,f.time/.98);
 player.pitch=f.pitch+(-1.12-f.pitch)*t*t*(3-2*t);
 if(player.y> -28.6)return;
 if(uiVolume>0)noiseBurst(.39,.065,580);
 hp=armor=0;missionDone=true;showFailure();
 failureScreen.querySelector('h2').textContent='LAVA CONTACT';
 failureScreen.querySelector('p').textContent='Guardrails are pending budget approval. Stay on the planks.';
}
