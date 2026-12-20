// Check actual landscape triangles against the sloped headroom of every deck.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(path.resolve(__dirname,'..',p),'utf8');
const src=[read('../level9_v311/layout.js'),read('../level9_v311/shell.js').match(/function rand9.*$/m)[0],
 read('stone.js'),read('bones.js'),read('inferno.js')].join('\n');
const capture=[];
const plan=new Function('capture', src+`
 const C9={white:[1,1,1,1]},art9=()=>({}),mesh9=a=>a,horizon9=()=>({}),box9=()=>{
  const o={};capture.push(o);return o;
 };
 atlas312=()=>({});f9={};
 function f5Quad207(d,a,b,c,e){for(const p of [a,b,c,a,c,e])d.push(...p,0,0,0,0,0);}
 landscape9();relics312();return plan311;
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
for(const {mesh:a,inferno312:id} of capture){
 if(!id)continue;
 console.log(id,a.length/24,'triangles');
 assert.equal(a.length%24,0);assert(a.every(Number.isFinite));
 if(id==='inside')continue; // table ornaments and lamps
 const decks=plan.cells.filter(r=>r.zone!=='vault').map(r=>({
  r,planes:[x=>x-r.x,x=>r.X-x,(x,y,z)=>z-r.z,(x,y,z)=>r.Z-z,
   (x,y,z)=>y-r.height(x,z),(x,y,z)=>r.height(x,z)+2.35-y]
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
    const issue=clashes[id+' '+r.id]??={count:0,point:poly[0]};
    issue.count++;
   }
  }
 }
}
assert.deepEqual(clashes,{});
console.log('Clear of all open-world deck volumes');
