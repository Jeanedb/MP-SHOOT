// Circulation owns its overlap with flat private rooms. Raised features retain priority.
{
 const i=F8_ROOMS294.findIndex(r=>r[0]==='North circulation'),r=F8_ROOMS294.splice(i,1)[0];
 F8_ROOMS294.splice(F8_ROOMS294.findIndex(r=>r[0]==='Arrival elevator'),0,r);
}
const F8_RAMPS304=new Set(['galNorth297','galSouth297','thermalRamp297','commandRamp297','catwalkUp','catwalkDown','bossRamp']);
function f8Role304(r){
 const k=r[7],n=r[0];
 if(f8HoleKind298(k))return {group:'void',void:true};
 if(k?.startsWith('boss')||['The Final Inspection','Arena cross axis'].includes(n))return {group:'arena',public:true,feature:true,ramp:F8_RAMPS304.has(k)};
 if(['gallery297','galNorth297','galSouth297'].includes(k)||/court/i.test(n))return {group:'court',public:true,feature:true,ramp:F8_RAMPS304.has(k)};
 if(['plantWalk297','thermalDeck297','thermalRamp297'].includes(k))return {group:'thermal',public:true,feature:true,ramp:F8_RAMPS304.has(k)};
 if(k?.startsWith('catwalk'))return {group:'catwalk',public:true,feature:true,ramp:F8_RAMPS304.has(k)};
 if(['commandDeck297','commandRamp297'].includes(k)||n==='Command strategy hall')return {group:'strategy',public:false,feature:!!k,ramp:F8_RAMPS304.has(k)};
 const publicRoom=/circulation|arcade|concourse|cloister|service aisle|command link|service return|threshold/i.test(n);
 return {group:publicRoom?'circulation':n,public:publicRoom,feature:false,ramp:false};
}
function f8BoundaryRuns304(){
 const xs=[...new Set(F8_ROOMS294.flatMap(r=>[r[1],r[3]]))].sort((a,b)=>a-b),zs=[...new Set(F8_ROOMS294.flatMap(r=>[r[2],r[4]]))].sort((a,b)=>a-b);
 const at=(x,z)=>F8_ROOMS294.find(r=>x>r[1]&&x<r[3]&&z>r[2]&&z<r[4]),groups=new Map();
 const add=(axis,p,lo,hi,a,b)=>{
  if(!a||!b||a===b)return;const A=f8Role304(a),B=f8Role304(b);
  if(A.void||B.void||A.group===B.group&&a[5]===b[5]||A.public&&B.public&&a[5]===b[5])return;
  const pair=[A.group,B.group].sort().join('|'),key=[axis,p,pair,...[a[5],b[5]].sort((a,b)=>a-b)].join('|');
  if(!groups.has(key))groups.set(key,{axis,p,a,b,A,B,spans:[]});groups.get(key).spans.push([lo,hi]);
 };
 for(let i=1;i<xs.length;i++)for(let j=1;j<zs.length;j++){
  const x=(xs[i-1]+xs[i])/2,z=(zs[j-1]+zs[j])/2,a=at(x,z);if(!a)continue;
  add('v',xs[i],zs[j-1],zs[j],a,at(xs[i]+.001,z));
  add('h',zs[j],xs[i-1],xs[i],a,at(x,zs[j]+.001));
 }
 const out=[];for(const g of groups.values()){
  g.spans.sort((a,b)=>a[0]-b[0]);const runs=[];
  for(const s of g.spans){const prev=runs.at(-1);if(prev&&s[0]<=prev[1]+1e-5)prev[1]=Math.max(prev[1],s[1]);else runs.push([...s]);}
  for(const [lo,hi]of runs)out.push({...g,lo,hi,id:'boundary304-'+out.length});
 }
 return out;
}
function f8BoundaryPoint304(b,q,n=0){return b.axis==='v'?[b.p+n,q]:[q,b.p+n];}
function f8ProbeBlocked304(x,z,r=.30){
 const g=f8Floor295(x,z),seen=new Set(),cells=f8.structureSpatial304;
 for(let i=Math.floor((x-r)/4);i<=Math.floor((x+r)/4);i++)for(let j=Math.floor((z-r)/4);j<=Math.floor((z+r)/4);j++)for(const o of cells.get(i+','+j)||[]){
  if(seen.has(o))continue;seen.add(o);if(o.y-o.sy/2<g+1.85&&o.y+o.sy/2>g+.12&&colliderContains(o,x,z,r))return true;
 }
 return false;
}
function f8OpeningClear304(b,mid,w){
 for(let q=mid-w/2+.12;q<mid+w/2;q+=.32){
  const heights=[];
  for(const n of [-1.15,-.55,0,.55,1.15]){
   const [x,z]=f8BoundaryPoint304(b,q,n),r=f8Room294(x,z),h=f8Floor295(x,z);
   if(!r||f8HoleKind298(r[7])||f8ProbeBlocked304(x,z,.30))return false;heights.push(h);
  }
  if(heights.some((h,i)=>i&&Math.abs(h-heights[i-1])>.24))return false;
 }
 return true;
}
function f8AutoOpening304(b){
 const names=[b.a[0],b.b[0]],pair=names.join('|');
 if(names.includes('Corrective holding')&&(names.includes('North circulation')||names.includes('Personnel archive')))return null;
 // A ramp's sides meet a wall/foundation; only its level toe opens into a private room.
 if(b.A.ramp||b.B.ramp){
  const r=b.A.ramp?b.a:b.b,k=r[7],axis=k==='catwalkDown'?'v':'h',foot=k==='galSouth297'||k==='bossRamp'?r[4]:k==='catwalkDown'?r[1]:r[2];
  if(b.axis!==axis||Math.abs(b.p-foot)>.01)return null;
 }
 const len=b.hi-b.lo,maxW=Math.min(8,len-1.0);if(maxW<1.6)return null;
 const centre=(b.lo+b.hi)/2;
 for(let w=maxW;w>=1.59;w-=.4){
  const mids=[centre];for(let q=b.lo+w/2+.45;q<=b.hi-w/2-.45;q+=.4)mids.push(q);
  mids.sort((a,b)=>Math.abs(a-centre)-Math.abs(b-centre));
  for(const candidate of mids){
   // Put jamb edges between native .8 navigation lines. A grid point exactly
   // .30 from a jamb can pass rasterization yet touch it during actual walking.
   const snap=q=>(Math.round(q/NAV_STEP-.5)+.5)*NAV_STEP,lo=snap(candidate-w/2),hi=snap(candidate+w/2),mid=(lo+hi)/2,width=hi-lo;
   if(lo<b.lo+.24||hi>b.hi-.24||width<1.59||!f8OpeningClear304(b,mid,width))continue;
   const [x,z]=f8BoundaryPoint304(b,mid),base=f8Floor295(x,z),height=Math.min(8,Math.min(b.a[5],b.b[5])-base-.45);
   return {lo,hi,base,top:base+height,mid,w:width,kind:'arch'};
  }
 }
 return null;
}
function f8PartitionFinish304(b){
 if(b.A.public||b.B.public)return {t:f8Art294().wall,c:[.85,.90,.88,1],material:3};
 if(/Thermal|Maintenance|Hydraulic|Pump/.test(b.a[0]+b.b[0]))return {t:fp115Assets().concrete,c:[.61,.59,.53,1],material:3};
 return {t:f8Art294().safe,c:[.82,.86,.77,1],material:3};
}
function f8Structure304(){
 const runs=f8BoundaryRuns304();f8.boundaries304=[];f8.arches304=[];f8.structureSpatial304=new Map();
 for(const o of objects.filter(o=>o.solid)){const [w,d]=colliderExtent(o);for(let i=Math.floor((o.x-w/2)/4);i<=Math.floor((o.x+w/2)/4);i++)for(let j=Math.floor((o.z-d/2)/4);j<=Math.floor((o.z+d/2)/4);j++){const key=i+','+j;if(!f8.structureSpatial304.has(key))f8.structureSpatial304.set(key,[]);f8.structureSpatial304.get(key).push(o);}}

 for(const b of runs){
  const holes=[];
  // The arrival lift is native moving geometry, rather than an f6 gate. Keep
  // its existing mouth open even while its face blocks the clearance probe.
  if([b.a[0],b.b[0]].includes('Arrival elevator'))holes.push({lo:b.lo,hi:b.hi,base:0,top:5.4,kind:'native',id:'arrivalLift'});
  for(const [id,d]of [...Object.entries(f6.gates),...secretDoors.map((d,i)=>['secret'+i,d])]){
   const axis=d.rot?'v':'h',p=axis==='v'?d.x:d.z,mid=axis==='v'?d.z:d.x,w=d.openingWidth||(axis==='v'?d.sz:d.sx);
   if(axis!==b.axis||Math.abs(p-b.p)>.02||mid+w/2<=b.lo+.01||mid-w/2>=b.hi-.01)continue;
   holes.push({lo:mid-w/2,hi:mid+w/2,base:d.y-d.sy/2,top:d.y+d.sy/2,kind:'native',id});
  }
  if(!holes.length){const arch=f8AutoOpening304(b);if(arch){holes.push(arch);f8.arches304.push({...arch,axis:b.axis,p:b.p,boundary:b.id,rooms:[b.a[0],b.b[0]]});}}
  const finish=f8PartitionFinish304(b),top=Math.max(b.a[5],b.b[5]);
  let pieces=[{lo:b.lo,hi:b.hi,base:Math.min(0,...holes.map(h=>h.base)),top}];
  for(const h of holes)pieces=pieces.flatMap(p=>f8SubtractWall302(p,h));
  for(const r of pieces){const v=b.axis==='v',o=f8Box294(v?b.p:(r.lo+r.hi)/2,(r.base+r.top)/2,v?(r.lo+r.hi)/2:b.p,v?.28:r.hi-r.lo,r.top-r.base,v?r.hi-r.lo:.28,finish.t,finish.c,true);
   o.fp112Material=finish.material;o.wall302={...r,axis:b.axis,p:b.p,kind:'joined304',joined304:b.id};
  }
  // Existing thick headers remain physically intact but use the same finish as their wall.
  for(const o of objects){const r=o.wall302;if(r?.kind==='header'&&r.axis===b.axis&&Math.abs(r.p-b.p)<.02&&Math.min(r.hi,b.hi)>Math.max(r.lo,b.lo)){o.t=finish.t;o.tint=finish.c;o.fp112Material=finish.material;}}
  f8.boundaries304.push({id:b.id,axis:b.axis,p:b.p,lo:b.lo,hi:b.hi,top,rooms:[b.a[0],b.b[0]],holes});
 }
 // Real jambs/lintels make the retained open connections read as intentional openings.
 for(const p of f8.arches304){
  const v=p.axis==='v',a=f8Art301(),B=(q,y,w,h,d,t,c)=>f8Box303(v?p.p:q,y,v?q:p.p,v?d:w,h,v?w:d,t,c,false,'arch-frame304');
  for(const q of [p.lo,p.hi])B(q,(p.base+p.top)/2,.14,p.top-p.base,.37,a.plain,[.24,.29,.27,1]);
  B(p.mid,p.top+.04,p.w+.2,.18,.38,a.plain,[.24,.29,.27,1]);
  B(p.mid,p.top+.17,p.w+.28,.06,.40,a.brass,F8_FINISH301.bronze);
 }
}
function f8Finish304(){
 f8.structureSpatial304=null;
 f8.structureStats304={boundaries:f8.boundaries304.length,arches:f8.arches304.length,foundations:f8.foundations304.length,wallOverlaps:f8WallAudit302().overlaps.length};
}
