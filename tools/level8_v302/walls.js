function f8MonumentPlatform302(){const channels=F8_ROOMS294.filter(r=>r[7]==='courtLava298'),xs=[...new Set(channels.flatMap(r=>[r[1],r[3]]))].sort((a,b)=>a-b),z0=Math.min(...channels.map(r=>r[2])),z1=Math.max(...channels.map(r=>r[4]));return {x:(xs[1]+xs[2])/2,z:(z0+z1)/2,x0:xs[1],x1:xs[2],z0,z1};}
function f8WallAudit302(){const walls=objects.filter(o=>o.wall302),overlaps=[];for(let i=0;i<walls.length;i++)for(let j=i+1;j<walls.length;j++){const a=walls[i].wall302,b=walls[j].wall302;if(a.axis!==b.axis||Math.abs(a.p-b.p)>.01)continue;const lo=Math.max(a.lo,b.lo),hi=Math.min(a.hi,b.hi),base=Math.max(a.base,b.base),top=Math.min(a.top,b.top);if(hi-lo>.015&&top-base>.015)overlaps.push({a:i,b:j,area:(hi-lo)*(top-base),axis:a.axis,p:a.p,lo,hi,base,top,kinds:[a.kind,b.kind]});}return {walls:walls.length,overlaps,area:overlaps.reduce((n,o)=>n+o.area,0),records:walls.map(o=>o.wall302)};}
function f8NormalizeRooms302(){
 // Authoring transforms produced -0.8 and -0.800000000000011 as distinct room edges.
 // Canonical boundaries prevent microscopic void cells from generating full walls.
 for(const r of F8_ROOMS294){for(let i=1;i<=5;i++)r[i]=Math.round(r[i]*1e6)/1e6;
  // One continuous court/gallery vault, rather than a lower corridor roof and a
  // six-metre fascia hanging across the view behind the monument.
  if(['North circulation','West court landing','West court ramp','East court ramp'].includes(r[0]))r[5]=26;
 }
}
function f8SubtractWall302(a,b){
 const lo=Math.max(a.lo,b.lo),hi=Math.min(a.hi,b.hi),base=Math.max(a.base,b.base),top=Math.min(a.top,b.top);
 if(hi-lo<1e-6||top-base<1e-6)return [a];
 return [{...a,hi:lo},{...a,lo:hi},{...a,lo,hi,top:base},{...a,lo,hi,base:top}].filter(r=>r.hi-r.lo>1e-6&&r.top-r.base>1e-6);
}
function f8RepairWalls302(){
 const before=f8WallAudit302(),walls=objects.filter(o=>o.wall302),planes=new Map();
 // Keep thick door headers first, then subtract only areas already covered by
 // an equal/thicker wall. The solid union and every intentional opening survive.
 for(const o of walls){const r=o.wall302,key=r.axis+'|'+r.p.toFixed(5);if(!planes.has(key))planes.set(key,[]);planes.get(key).push(o);}
 for(let i=objects.length-1;i>=0;i--)if(objects[i].wall302)objects.splice(i,1);
 for(const group of planes.values()){
  group.sort((a,b)=>(b.wall302.axis==='v'?b.sx:b.sz)-(a.wall302.axis==='v'?a.sx:a.sz)||b.sy*Math.max(b.sx,b.sz)-a.sy*Math.max(a.sx,a.sz));
  const accepted=[];
  for(const source of group){let pieces=[source.wall302];for(const r of accepted)pieces=pieces.flatMap(p=>f8SubtractWall302(p,r));
   for(const r of pieces){const v=r.axis==='v',depth=v?source.sx:source.sz,o=f8Box294(v?r.p:(r.lo+r.hi)/2,(r.base+r.top)/2,v?(r.lo+r.hi)/2:r.p,v?depth:r.hi-r.lo,r.top-r.base,v?r.hi-r.lo:depth,source.t,source.tint,true,source.em);
    o.fp112Material=source.fp112Material;o.wall302={...r};o.impactMaterial154=source.impactMaterial154;
    // A span centered on the registry used to give the public gallery an isolated
    // green upper panel. Keep the visible court/north-circulation fascia coherent.
    if(r.base>=11.9&&r.top>=20&&o.x>=-8.81&&o.x<=52.01&&o.z>=-35.21&&o.z<=19.21){o.t=f7Art277().wall;o.tint=[.85,.90,.88,1];o.fp112Material=3;}
    accepted.push(r);
   }
  }
 }
 // Gallery lip and end piers physically frame the retained walk-under opening.
 // These stand on existing gallery-end walls; the central gallery stays open.
 const a=f8Art301(),g=f7Art277(),beam=(x,y,z,w,h,d,t,c,solid=false)=>{const o=f8Box301(x,y,z,w,h,d,t,c,solid,.12,'structural-join302');o.join302=true;return o;};
 for(const x of [-.8,44]){beam(x,13,-22.4,.52,26,.56,g.steel,[.28,.29,.26,1],true);beam(x,13,-22.08,.12,26,.08,a.brass,F8_FINISH301.bronze);}
 beam(21.6,2.78,-22.29,44.8,.30,.26,g.steel,[.25,.26,.23,1]);
 beam(21.6,2.97,-22.12,44.8,.08,.10,a.brass,F8_FINISH301.gold);
 f8.wallAudit302={before,after:f8WallAudit302(),canonicalRoomCount:F8_ROOMS294.length,continuousCourtVault:26};
}
// Normalize before startLevel8 copies the room metadata for shared lighting/AI.
// The build-time call is idempotent, including checkpoint reconstruction.
f8NormalizeRooms302();
