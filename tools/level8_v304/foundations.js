function f8RampProfile304(r){
 const k=r[7],x0=r[1],x1=r[3],z0=r[2],z1=r[4];let a=0,b=0,c=0;
 if(k==='galNorth297'){b=3/(z1-z0);c=-b*z0;}
 else if(k==='galSouth297'){b=-3/(z1-z0);c=-b*z1;}
 else if(k==='thermalRamp297'){b=3/(z1-z0);c=-b*z0;}
 else if(k==='commandRamp297'){b=-2/(z1-z0);c=-b*z1;}
 else if(k==='catwalkUp'){b=4/(z1-z0);c=-b*z0;}
 else if(k==='catwalkDown'){a=4/(x1-x0);c=-a*x0;}
 else if(k==='bossRamp'){b=-1.8/(z1-z0);c=-b*z1;}
 else if(k==='commandDeck297')c=2;
 else if(k==='bossDeck')c=1.8;
 // Ramp approaches that cross the cistern/cavern or arena moat reach its bed;
 // the genuine level bridge spans are separate features and remain open below.
 const base=['thermalRamp297','catwalkUp','catwalkDown'].includes(k)?-8.28:k==='bossRamp'?-6.28:-.28;
 return {name:r[0],kind:k,x0,x1,z0,z1,a,b,c,base};
}
function f8FoundationTop304(p,x,z){return p.a*Math.max(p.x0,Math.min(p.x1,x))+p.b*Math.max(p.z0,Math.min(p.z1,z))+p.c;}
function f8Foundations304(){
 f8.foundations304=[];
 for(const r of F8_ROOMS294.filter(r=>F8_RAMPS304.has(r[7])||['commandDeck297','bossDeck'].includes(r[7]))){
  const p=f8RampProfile304(r),{x0,x1,z0,z1,base}=p,data=[],corners=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],top=corners.map(([x,z])=>[x,f8FoundationTop304(p,x,z)-.24,z]),bottom=corners.map(([x,z])=>[x,base,z]);
  for(let i=0;i<4;i++){const j=(i+1)%4,n=i===0?[0,0,-1]:i===1?[1,0,0]:i===2?[0,0,1]:[-1,0,0];f5Quad207(data,bottom[i],bottom[j],top[j],top[i],n);}
  f5Quad207(data,...top,[-p.a,1,-p.b]);f5Quad207(data,...bottom,[0,-1,0]);
  const industrial=['thermalRamp297','catwalkUp','catwalkDown'].includes(p.kind),t=industrial?detachmentUpgradeAssets().steel:fp115Assets().concrete;
  const o=f6Mesh257(data,t,industrial?[.37,.41,.38,1]:[.51,.48,.40,1]);o.foundationMesh304=p;o.fp112Material=3;o.impactMaterial154=industrial?'metal':'concrete';
  const max=Math.max(...corners.map(([x,z])=>f8FoundationTop304(p,x,z))),proxy={x:(x0+x1)/2,y:(base+max)/2,z:(z0+z1)/2,sx:x1-x0,sy:max-base,sz:z1-z0,solid:true,foundation304:p,t,impactMaterial154:o.impactMaterial154};
  authoredFurnitureColliders.push(proxy);f6Ray261({...proxy});
  // The old ramp ray envelope was an AABB through air above the low end. Give
  // those floor proxies the same exact sloping top as the visible assembly.
  if(F8_RAMPS304.has(p.kind))for(const q of f6.rayOnly261){
   if(q.foundation304||q.x-q.sx/2<x0-1e-4||q.x+q.sx/2>x1+1e-4||q.z-q.sz/2<z0-1e-4||q.z+q.sz/2>z1+1e-4)continue;
   if(q.y-q.sy/2<-.3||q.y+q.sy/2>max+.05)continue;
   q.foundation304={...p,x0:q.x-q.sx/2,x1:q.x+q.sx/2,z0:q.z-q.sz/2,z1:q.z+q.sz/2};
  }
  // Replace the old suspended command-dais skirt, avoiding coplanar side faces.
  if(p.kind==='commandDeck297')for(let i=objects.length-1;i>=0;i--){const q=objects[i];if(q!==o&&Math.abs(q.x-proxy.x)<.001&&Math.abs(q.z-proxy.z)<.001&&Math.abs(q.sx-proxy.sx)<.001&&Math.abs(q.sz-proxy.sz)<.001&&Math.abs(q.y-1.7)<.001&&Math.abs(q.sy-.5)<.001)objects.splice(i,1);}
  f8.foundations304.push(p);
 }
}
const bodyBefore304=bodyOverlap279;
bodyOverlap279=(o,x,z)=>{
 if((activeLevel===8||f8Building)&&o.foundation304){const p=o.foundation304,g=groundHeight(x,z);return p.base<g+1.85&&f8FoundationTop304(p,x,z)>g+.24+1e-6;}
 return bodyBefore304(o,x,z);
};
const nearbyBefore304=nearbyCollision;
nearbyCollision=(x,z,r=.3)=>{const a=nearbyBefore304(x,z,r);return activeLevel===8||f8Building?a.filter(o=>!o.foundation304||bodyOverlap279(o,x,z)):a;};
function f8FoundationRay304(ox,oy,oz,dx,dy,dz,o){
 const p=o.foundation304,planes=[[[-1,0,0],-p.x0],[[1,0,0],p.x1],[[0,0,-1],-p.z0],[[0,0,1],p.z1],[[0,-1,0],-p.base],[[-p.a,1,-p.b],p.c]];
 let enter=-Infinity,leave=Infinity,normal=null,exitNormal=null;
 for(const [n,d]of planes){const denom=n[0]*dx+n[1]*dy+n[2]*dz,dist=d-n[0]*ox-n[1]*oy-n[2]*oz;
  if(Math.abs(denom)<1e-9){if(dist<0)return null;continue;}
  const t=dist/denom;if(denom<0){if(t>enter){enter=t;normal=n;}}else if(t<leave){leave=t;exitNormal=n;}
  if(enter>leave+1e-8)return null;
 }
 if(leave<0||!normal)return null;const t=enter>=0?enter:leave;if(enter<0)normal=exitNormal;const L=Math.hypot(...normal)||1;
 return {t,x:ox+dx*t,y:oy+dy*t,z:oz+dz*t,nx:normal[0]/L,ny:normal[1]/L,nz:normal[2]/L,obj:o};
}
const rayBefore304=rayBox;
rayBox=(ox,oy,oz,dx,dy,dz,o)=>activeLevel===8&&o.foundation304?f8FoundationRay304(ox,oy,oz,dx,dy,dz,o):rayBefore304(ox,oy,oz,dx,dy,dz,o);
