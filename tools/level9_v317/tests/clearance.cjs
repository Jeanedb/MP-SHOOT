// Check actual landscape triangles against the sloped headroom of every deck.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const assertSource=fs.readFileSync(path.resolve(__dirname,'../../../MP_SHOOT_V14_6B_317_PROOF_OF_LIFE.html'),'utf8');
const slice=(from,to)=>assertSource.slice(assertSource.indexOf(from),assertSource.indexOf(to,assertSource.indexOf(from)));
const src=slice('let f9=null','function horizon9()')+slice('const TAU312','function lamp9(')+slice('function step313','function beginFall313');
const capture=[];
const plan=new Function('capture', src+`
 f9={};
 basalt314=()=>null;art9=()=>({});label9=()=>null;mesh9=a=>a;horizon9=()=>({});box9=(...args)=>{
  const o={args};capture.push(o);return o;
 };
 atlas312=()=>({});timbers313=()=>({});
 function f5Quad207(d,a,b,c,e){for(const p of [a,b,c,a,c,e])d.push(...p,0,0,0,0,0);}
 landscape9();relics312();
 const wall=capture.find(o=>o.petitions313);
 const delta=clenched313(wall.mesh,wall.petitions313);
 if(wall.petitions313.length!==73)throw Error('Petitioner count');
 for(const mix of [.5,1])capture.push({mesh:wall.mesh.map((x,i)=>x+mix*delta[i]),inferno312:'hands '+mix});
 for(const r of plan311.cells)if(r.span){
  const start=capture.length;
  deck313(r);
  for(const o of capture.slice(start))o.span=r.id;
 }
 const n=capture.length;
 abyss314(false);abyss314(true);
 for(const o of capture.slice(n)){
  const mid=o.inferno312==='gorge'?0:-5;
  const h=mid?3:0;
  const delta=o.petitions313?clenched313(o.mesh,o.petitions313):null;
  const data=o.mesh;
  if(!data.every(Number.isFinite))throw Error('Non-finite vertex');
  for(let i=0;i<data.length;i+=8){
   for(const t of delta?[0,.5,1]:[0]){
    const y=data[i+1]+(delta?delta[i+1]*t:0),z=data[i+2]+(delta?delta[i+2]*t:0);
    if(data[i]>=-98&&y>h+.1&&y<h+2.2&&Math.abs(z-mid)<.62)
     throw Error('Central path intrusion '+[o.inferno312,t,data[i],y,z]);
   }
  }
  o.probed=true;
 }
 for(let i=0;i<=4600;i++){
  const x=-98+i/100;
  if(room9(x,0)?.id!=='transfer')throw Error('Missing crossing at '+x);
  for(const side of [-1,1]){
   const lip=edge314(x,side);
   if(x< -52&&(room9(x,lip+.001*side)||!room9(x,lip-.001*side)))throw Error('Bad edge '+x);
  }
 }
 return plan311;
`)(capture);
function clip(poly,dist){
 const result=[];
 let a=poly.at(-1),d=dist(...a);
 for(const b of poly){
  const h=dist(...b);
  if((d<0)!==(h<0))result.push(a.map((x,k)=>x+(b[k]-x)*d/(d-h)));
  if(h>=0)result.push(b);
  a=b;d=h;
 }
 return result;
}
const clashes={};
for(const {mesh:a,inferno312:id,span,probed} of capture){
 if(probed)continue;
 if(!id)continue;
 console.log(id,span||'',a.length/24,'triangles');
 assert.equal(a.length%24,0);assert(a.every(Number.isFinite));
 if(id==='inside')continue; // table ornaments and lamps
 const decks=plan.cells.filter(r=>r.zone!=='vault').map(r=>({
  r,planes:[x=>x-r.x,x=>r.X-x,(x,y,z)=>z-r.z,(x,y,z)=>r.Z-z,
   (x,y,z)=>y-r.height(x,z)-.02,(x,y,z)=>r.roof?r.roof-.03-y:r.height(x,z)+2.35-y]
 }));
 for(let i=0;i<a.length;i+=24){
  const t=[0,8,16].map(k=>a.slice(i+k,i+k+3));
  const x=t.map(p=>p[0]),z=t.map(p=>p[2]);
  const minx=Math.min(...x),maxx=Math.max(...x),minz=Math.min(...z),maxz=Math.max(...z);
  for(const {r,planes} of decks){
   if(minx>r.X||maxx<r.x||minz>r.Z||maxz<r.z)continue;
   let poly=t;
   for(const d of planes){poly=clip(poly,d);if(!poly.length)break;}
   if(poly.length){
    const issue=clashes[id+' '+(span||'')+' '+r.id]??={count:0,point:poly[0]};
    issue.count++;
   }
  }
 }
}
console.log(clashes);assert.equal(Object.keys(clashes).length,0);
console.log('Clear of all open-world deck volumes');
